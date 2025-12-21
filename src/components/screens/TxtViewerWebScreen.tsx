import ServiceManager from "@/src/services/ServiceManager";
import { handleMessageEvent } from "@/src/services/webview/webviewMessageHandler";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";
import { SupportedMimeTypes } from "@/src/types/mimeTypes";
import { TDocumentViewerProps, TMainPlayerRef, TWebViewOnScrollNativeEvent } from "@/src/types/props";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ActivityIndicator, Platform, StyleSheet, View } from "react-native";
import WebView, { WebViewMessageEvent } from "react-native-webview";
import { BATCH_SIZE, INITIAL_BATCH_SIZE, MAX_PAGES } from "../others/constants";
import Colors, { TColorObject } from "../ui/colors";
import { eventEmitter } from "../utils/EventEmitter";
import { txtViewerHtml } from "../utils/htmlStrings";
import { txtViewerScript } from "../utils/webviewScripts";
import CustomWebView from "../views/DefaultWebview";
import AutoScrollToggle from "../buttons/AutoScrollToggle";
import { useNavigation } from "expo-router";
import { Margins } from "../ui/styles/styles";
import MainPlayerView from "../views/MainPlayerView";
import PageManager from "@/src/services/processors/document/commons/PageManager";
import { debounce } from "lodash";
import { generateRange } from "../utils/rangeGenerator";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";


function sanitizeHTML(input: string) {
  if (!input){
    return "";
  }
  if (!input.trim()){
    return input.replaceAll(" ", "<br>")
  }
  // console.log(input)
  return input
      .replaceAll("&", "&amp;")  // Must replace & first to avoid double-escaping
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&apos;")
      // .replaceAll(" ", "&nbsp;") // Replace spaces with non-breaking spaces
      // .replaceAll("\t", "&#9;")  // Replace tabs with HTML tab entity
      // .replaceAll("\n", "&#10;") // Replace newlines
      // .replaceAll("\r", "&#13;"); // Replace carriage returns
}

export default function TxtViewerScreen({ uri, bookId, pageCount, isPdf }: TDocumentViewerProps): React.JSX.Element {
  const styles = useThemedStyles(makeStyles);
  const { colors } = useTheme();
  const navigation = useNavigation();
  /** Data exclusive of current value */
  const chunkEndOffset = useRef(0);
  /** Data inclusive of current value */
  const chunkStartOffset = useRef(0);
  const webviewRef = useRef<WebView>(null);
  const currentlyDisplayedPagesCount = useRef<number>(0);
  const isLoadingRef = useRef<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const mainPlayerRef = useRef<TMainPlayerRef>(null);
  const pageLoadedRef = useRef(false);
  const [showTopIndicator, setShowTopIndicator] = useState(false);
  const [showBottomIndicator, setShowBottomIndicator] = useState(false);
  const [autoScrollEnabled, setAutoScrollEnabled] = useState(false);

  const documentProcessorRef = useRef(ServiceManager.getService("DocumentProcessor"));
  const webviewServiceRef = useRef(ServiceManager.getService("WebViewService"));
  const playbackServiceRef = useRef(ServiceManager.getService("PlaybackService"));

  async function loadFileAsync(){
    // const documentProcessor = documentProcessorRef.current;
    // const webviewService = webviewServiceRef.current;

    documentProcessorRef.current.setWebViewService(webviewServiceRef.current);
    documentProcessorRef.current.setTotalPageCount(pageCount);
    documentProcessorRef.current.setBookId(bookId);
    // For pdf pages that we want to render as text, don't change file type
    if (!isPdf){
      documentProcessorRef.current.setFileType(SupportedMimeTypes.TXT);
    }
    documentProcessorRef.current.setDocumentUrl(uri);
    // console.log("ABOUT TO EMIT EVENT.....................")
    // console.log("ABOUT TO EMIT EVENT.....................", uri)
    currentlyDisplayedPagesCount.current = 0;
    chunkEndOffset.current = 0;
    chunkStartOffset.current = 0;
    // eventEmitter.emit(EventEmitterEvents.PAGE_COUNT_READY)
  }

  async function loadInitialData() {
    const batchSize = Math.min(INITIAL_BATCH_SIZE, pageCount);
    const initialPages = await Promise.all(
      Array.from({ length: batchSize }, (_, i) => 
        documentProcessorRef.current.getPageText(i).then(() => documentProcessorRef.current.getPageManager(i))
      )
    );
    // setPagesData(initialPages);
    chunkEndOffset.current = batchSize;
  }

  async function fetchPages() {
    for (let i = 0; i < pageCount || 0; i++) {
      if (!documentProcessorRef.current.isPageSavedInStorage(i)){
          // documentProcessorRef.currentgetPageText(i);
          await documentProcessorRef.current.getPageText(i);
      }
      // console.log("PAGE: " + i)
    }
    
  }

  async function fetchPagesCaller(){
    try{
      await fetchPages();
    } catch (err){
      console.error("TVWSFP001: ", err);
    }
  }
  useEffect(() => {
    webviewServiceRef.current.setWebViewRef(webviewRef);
        // webviewRef.current?.clearCache(true);
        // fetchBookData().then(()=>{});
        // fetchInitialBookData().then(()=>{});
    webviewRef.current?.clearCache?.(true);
    webviewRef.current?.reload();
    // documentProcessorRef.currentsetTotalPageCount(pageCount);
    
    loadFileAsync();
    eventEmitter.on(EventEmitterEvents.MPF_SCRIPT_LOADED, onLoad);
    eventEmitter.on(EventEmitterEvents.GO_TO_PAGE, onGoToPage);
    fetchPagesCaller();
    return () =>{
      eventEmitter.removeListener(EventEmitterEvents.MPF_SCRIPT_LOADED, onLoad);
      eventEmitter.removeListener(EventEmitterEvents.GO_TO_PAGE, onGoToPage);

    }
  }, [uri, bookId]);

  // Sync auto-scroll state with WebView events
  useEffect(() => {
    const onEnabled = () => setAutoScrollEnabled(true);
    const onDisabled = () => setAutoScrollEnabled(false);

    eventEmitter.on(EventEmitterEvents.AUTO_SCROLLING_ENABLED, onEnabled);
    eventEmitter.on(EventEmitterEvents.AUTO_SCROLLING_DISABLED, onDisabled);

    return () => {
      eventEmitter.removeListener(EventEmitterEvents.AUTO_SCROLLING_ENABLED, onEnabled);
      eventEmitter.removeListener(EventEmitterEvents.AUTO_SCROLLING_DISABLED, onDisabled);
    };
  }, []);

  function handleEnableAutoScroll() {
    setAutoScrollEnabled(true);
    webviewServiceRef.current?.enableAutoScroll();
    playbackServiceRef.current?.highlightLastReadSentence();
  }

  // Add header control when used standalone
  useEffect(() => {
    if(!isPdf) {
      navigation.setOptions?.({
        headerRight: () => (
          <View style={{height: "100%", justifyContent: "center", flexDirection: "row", alignItems: "center"}}>
            <AutoScrollToggle
              onPress={handleEnableAutoScroll}
              iconColor={colors.normalIcon}
            />
          </View>
        )
      });
    }
  }, [navigation, autoScrollEnabled, colors]);

  async function updateContent(pages: PageManager[], insertAbove = false) {
    try {
        // const pages = await loadNextBatch();

        const newContent = pages
            .filter(page => page !== null) // Ignore null/undefined pages
            .map(page => {
                const pageNumber = page.getPageIndex();
                const pageDisplayNumber = pageNumber + 1; // Page numbers are 1-indexed for display
                const sentences = page.getSentences();

                const sentenceHTML = sentences
                    .map((sentence, sentenceIndex) => {
                        const sanitizedSentence = sanitizeHTML(sentence + " ");

                        return `<span class="vcnsen${pageNumber}_${sentenceIndex} vcnsentence"  id="vcnsen${pageNumber}_${sentenceIndex}" onclick="MPF.handleSentenceClick(event)">${sanitizedSentence}</span>`;
                    })
                    .join("");
                // console.log(sentenceHTML)

                return `<div id="page${pageNumber}" class="page"><div class="page-number">Page ${pageDisplayNumber}</div><div class="page-content">${sentenceHTML}</div></div>`;
                return sentenceHTML;
            })
            .join("");

        // console.log(newContent);

        webviewServiceRef.current.appendHtmlContent(newContent, insertAbove);
        isLoadingRef.current = false;
        const renderedPages = generateRange(chunkStartOffset.current, chunkEndOffset.current);
        documentProcessorRef.current.setRenderedPages(renderedPages);
        // console.log("TXT VIEWER: ", chunkStartOffset.current, chunkEndOffset.current, pageCount);
        // console.log(renderedPages);
        // console.log(currentlyDisplayedPagesCount.current);
        setIsLoading(false);
    } catch (error) {
        console.error("Error updating content:", error);
    }
}

async function onGoToPage(pageNumber: number) {
  // console.log(pageNumber);
  const pageIndex = pageNumber - 1;
  await goToPage(pageIndex);
}
async function goToPage(pageIndex: number) {
  try {
    if (pageIndex >= pageCount || pageIndex < 0) return;
    // console.log("PAGE INDEX: ", pageIndex)
    // console.log(pageIndex < chunkStartOffset.current, pageIndex >= chunkEndOffset.current)
    if (pageIndex < chunkStartOffset.current || pageIndex >= chunkEndOffset.current){
      // console.log("PAGE NOT LOADED: ", pageIndex)
      if (pageIndex < chunkStartOffset.current){
        if (chunkStartOffset.current - 5 > pageIndex) {
          // Load pages around index
          await loadPagesAroundIndex(pageIndex);
        }
        else {
          while (chunkStartOffset.current > pageIndex){
            // console.log("LOOPING FORWARD:", chunkStartOffset.current, pageIndex)
            await loadPreviousPage();
          }
        }
      } else {
        if (chunkEndOffset.current + 5 <= pageIndex) {
          // Load pages around index
          await loadPagesAroundIndex(pageIndex);
        }
        else {
          while (chunkEndOffset.current <= pageIndex){
            // console.log("LOOPING FORWARD:", chunkEndOffset.current, pageIndex)
            await loadNextPage();
          }
        }
      }
    } 
    webviewServiceRef.current.scrollPageIntoView(pageIndex);
    // else {
    //   console.log("PAGE NOT LOADED: ", pageIndex)
    //   // Navigate to the desired page since it is already in webview

    // }
    
  } catch (err) {

  }
}

async function loadPagesAroundIndex(pageIndex: number) {
  webviewServiceRef.current.resetHtmlContent();
  currentlyDisplayedPagesCount.current = 0;
  const startIndex = Math.max(pageIndex - 2, 0);
  const endIndex = Math.min(pageIndex + 2, pageCount - 1);
  chunkStartOffset.current = startIndex;
  chunkEndOffset.current = startIndex;
  for (let i = startIndex; i <= endIndex; i++) {
    await loadNextPage();
  }
  // console.log("LOADING PAGES AROUND INDEX: ", startIndex, endIndex, "CHUNK START: ", chunkStartOffset.current, "CHUNK END: ", chunkEndOffset.current)
}


async function loadPage(pageIndex: number) {
  try {
      const text = await documentProcessorRef.current.getPageText(pageIndex);
      const manager = documentProcessorRef.current.getPageManager(pageIndex);
      return manager;
  } catch (error) {
      console.error(`Error loading page ${pageIndex}:`, error);
      return null;
  }
}

async function loadNextPage(){
  if (chunkEndOffset.current < (pageCount || 0) && !isLoadingRef.current) {
      isLoadingRef.current = true;
      setIsLoading(true);
      // setShowBottomIndicator(true);

      const page = await loadPage(chunkEndOffset.current);
      // console.log("PAGE:", page);
      if (page) {
          chunkEndOffset.current += 1; // Move to next page
          const result = [page];
          await updateContent(result);
          if (currentlyDisplayedPagesCount.current >= MAX_PAGES){
            chunkStartOffset.current += 1;
            currentlyDisplayedPagesCount.current -= 1;
          }
          currentlyDisplayedPagesCount.current += 1;
          isLoadingRef.current = false;
          setIsLoading(false);
          return result; // Keep return format consistent
      }
  }
  return [];
}
async function loadPreviousPage() {
  if (chunkStartOffset.current > 0 && !isLoadingRef.current) {
      isLoadingRef.current = true;
      setIsLoading(true);

      const page = await loadPage(chunkStartOffset.current - 1);
      if (page) {
          chunkStartOffset.current -= 1; // Move to the previous page
          const result = [page];
          await updateContent(result, true);
          if (currentlyDisplayedPagesCount.current >= MAX_PAGES){
            chunkEndOffset.current -= 1;
            currentlyDisplayedPagesCount.current -= 1;
          }
          currentlyDisplayedPagesCount.current += 1;
          isLoadingRef.current = false;
          setIsLoading(false);
          return result; // Keep return format consistent
      }
  }
  return [];
}


async function loadNextBatch() {
    if (chunkEndOffset.current < (pageCount || 0) && !isLoadingRef.current) {
        isLoadingRef.current = true;
        setIsLoading(true); 

        // if  
        // console.log("LOADING NEXT BATCH");
        // console.log("CHUNK END: ", chunkEndOffset.current)

        // Calculate the batch range
        const batchEnd = Math.min(chunkEndOffset.current + BATCH_SIZE, pageCount);

        // Load all pages in the batch
        const batchPages = await Promise.all(
            Array.from({ length: batchEnd - chunkEndOffset.current }, (_, i) => {
              // console.log("LOADING PAGE: ", chunkEndOffset.current + i);
              return loadPage(chunkEndOffset.current + i);
            })
        );
        // console.log("BATCH PAGES: ", batchPages)

        // Filter null values in case any pages failed to load
        const validPages = batchPages.filter(page => page);
        // let pagesHeightIndex = chunkStartOffset.current;

        if (validPages.length > 0) {
          // Update offset for the next batch
          chunkEndOffset.current = batchEnd;
          return validPages;
        }
    }
    return [];
}



  async function loadPreviousBatch() {
    if (chunkStartOffset.current > 0 && !isLoadingRef.current) {
        isLoadingRef.current = true;
        setIsLoading(true);
        
        
        // Calculate the batch start position
        const batchStart = Math.max(chunkStartOffset.current - BATCH_SIZE, 0);
        console.log(batchStart)
        
        // Load all pages in the batch in reverse order
        const batchPages = await Promise.all(
            Array.from({ length: chunkStartOffset.current - batchStart }, (_, i) => {
              return loadPage(batchStart + i);
              
            })
        );

        // Filter out any null pages (failed to load)
        const validPages = batchPages.filter(page => page); //[1, 2]


        // console.log("validPages: ", batchPages)

        if (validPages.length > 0) {
          // Update start offset for the next batch
          chunkStartOffset.current = batchStart;
          return validPages;
        }
          return [];
    }
  }


  const [isModalVisible, setModalVisible] = useState(true);
  function handleModalVisible(value: boolean){
      setModalVisible(value);
  }

  // const onLoad = useCallback(async ()=>{
  //   await updateContent();
  // }, [])
  const onLoad = async ()=>{
    // await updateContent();
    await loadNextPage();
    pageLoadedRef.current = true;
    eventEmitter.emit(EventEmitterEvents.PAGE_COUNT_READY)
  }

  const debouncedOnScroll = debounce(async (event: TWebViewOnScrollNativeEvent) => {
    if (!pageLoadedRef.current) return;
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    // console.log(chunkStartOffset.current)
    if (contentOffset.y + layoutMeasurement.height >= contentSize.height - 50) {
      if (chunkEndOffset.current >= (pageCount || 0)) {
        return;
      }
      setShowBottomIndicator(true);
      await loadNextPage();
      setTimeout(() => setShowBottomIndicator(false), 400);
    } else if (contentOffset.y <= 50 && chunkStartOffset.current > 0) {
      setShowTopIndicator(true);
      await loadPreviousPage();
      setTimeout(() => setShowTopIndicator(false), 400);

    }
}, 200); // Adjust debounce delay as needed

const onScroll = (event: TWebViewOnScrollNativeEvent) => {
    debouncedOnScroll({ ...event});
};

  // const onScroll = async (event: TWebViewOnScrollNativeEvent) => {
  //   if (!pageLoadedRef.current) return;
  //   const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
  //   if ( contentOffset.y + layoutMeasurement.height >= contentSize.height - 50 ) {
  //       await loadNextPage();
  //       // await updateContent();
  //   } else if (contentOffset.y <= 50) {
  //     await loadPreviousPage();
  //     // await updateContent();
  //   }
  // }

  // Wrapping onMessage in useCallback
  const onMessage = useCallback((event: WebViewMessageEvent) => {
    // console.log("NEW MESSAGE")
    handleMessageEvent(event, documentProcessorRef.current, webviewServiceRef.current)
  }, []);
  
  
  const baseUrl = Platform.OS === "android" ? 'file:///android_asset/fonts/assets.bundle' : './external/assets.bundle';

  const script = txtViewerScript;

  return (
    <View style={styles.mainView}>
      {showTopIndicator && <ActivityIndicator size="large" color={colors.primaryColor}/>}
      <View style={{flex: 1}}>
        <CustomWebView
              source={{html: txtViewerHtml, baseUrl: baseUrl}}
              uri={uri}
              script={script}
              ref={webviewRef}
              // onLoad={onLoad}
              onScroll={onScroll}
          />
      </View>
      {showBottomIndicator && <ActivityIndicator 
        size="large" 
        color={colors.primaryColor} 
        style={{position: "absolute", bottom: 120, left: 0, right: 0}}
        />
      }
      {!isPdf && <View style={styles.playerView}>
        {/* {isLoading && (<ActivityIndicator size="large" color={Colors.light.primaryColor}/>)} */}
        <MainPlayerView ref={mainPlayerRef} setModalVisible={handleModalVisible} bookId={bookId}/>
      </View>}


    </View>
  )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
  mainView: {
    // backgroundColor: colors.white,
    flex: 1,
    // paddingHorizontal: 10,
    height: "100%",
    width: "100%",
    borderTopColor: colors.inactiveBorder,
    borderTopWidth: 1, 
    elevation: -8
  },
  text: {
    marginBottom: 10,
    width: "100%",
    flexDirection: "row",
    // flex: 1
  },
  playerView: {
    marginTop: 110,
    // backgroundColor: "transparent", 
    width: "100%" 
  }
})