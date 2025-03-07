import ServiceManager from "@/src/services/ServiceManager";
import { handleMessageEvent } from "@/src/services/webview/webviewMessageHandler";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";
import { SupportedMimeTypes } from "@/src/types/mimeTypes";
import { TDocumentViewerProps, TMainPlayerRef, TWebViewOnScrollNativeEvent } from "@/src/types/props";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import WebView, { WebViewMessageEvent } from "react-native-webview";
import { BATCH_SIZE, INITIAL_BATCH_SIZE } from "../others/constants";
import Colors from "../ui/colors";
import { eventEmitter } from "../utils/EventEmitter";
import { txtViewerHtml } from "../utils/htmlStrings";
import { txtViewerScript } from "../utils/webviewScripts";
import CustomWebView from "../views/DefaultWebview";
import MainPlayerView from "../views/MainPlayerView";


function sanitizeHTML(input: string) {
  if (!input){
    return "";
  }
  if (!input.trim()){
    return input.replaceAll(" ", "<br><br>")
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

export default function TxtViewerScreen({ uri, bookId, pageCount }: TDocumentViewerProps): React.JSX.Element {
  const chunkEndOffset = useRef(0);
  const chunkStartOffset = useRef(0);
  const webviewRef = useRef<WebView>(null);
  const currentlyDisplayedPagesCount = useRef<number>(0);
  const isLoadingRef = useRef<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const mainPlayerRef = useRef<TMainPlayerRef>(null);
  const pageLoadedRef = useRef(false);

  
  const [content, setContent] = useState<string>("Hello world");
  
  const documentProcessor = ServiceManager.getService("DocumentProcessor");
  const webviewService = ServiceManager.getService("WebViewService");

  async function loadFileAsync(){
    documentProcessor.setTotalPageCount(pageCount);
    documentProcessor.setWebViewService(webviewService);
    documentProcessor.setBookId(bookId);
    documentProcessor.setFileType(SupportedMimeTypes.TXT);
    documentProcessor.setDocumentUrl(uri);
    // console.log("ABOUT TO EMIT EVENT.....................")
    // console.log("ABOUT TO EMIT EVENT.....................", uri)
    chunkEndOffset.current = 0;
    chunkStartOffset.current = 0;
    // eventEmitter.emit(EventEmitterEvents.PAGE_COUNT_READY)
  }

  async function loadInitialData() {
    const batchSize = Math.min(INITIAL_BATCH_SIZE, pageCount);
    const initialPages = await Promise.all(
      Array.from({ length: batchSize }, (_, i) => 
        documentProcessor.getPageText(i).then(() => documentProcessor.getPageManager(i))
      )
    );
    // setPagesData(initialPages);
    chunkEndOffset.current = batchSize;
  }

  async function fetchPages() {
    for (let i = 0; i < pageCount || 0; i++) {
      if (!documentProcessor.isPageSavedInStorage(i)){
          // documentProcessor.getPageText(i);
          await documentProcessor.getPageText(i);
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
    webviewService.setWebViewRef(webviewRef);
        // webviewRef.current?.clearCache(true);
        // fetchBookData().then(()=>{});
        // fetchInitialBookData().then(()=>{});
    webviewRef.current?.clearCache?.(true);
    webviewRef.current?.reload();
    // documentProcessor.setTotalPageCount(pageCount);
    
    loadFileAsync();
    eventEmitter.on(EventEmitterEvents.MPF_SCRIPT_LOADED, onLoad);
    fetchPagesCaller();
    return () =>{
      eventEmitter.removeListener(EventEmitterEvents.MPF_SCRIPT_LOADED, onLoad);
    }
  }, []);

  async function updateContent() {
    try {
        const pages = await loadNextBatch();

        const newContent = pages
            .filter(page => page !== null) // Ignore null/undefined pages
            .map(page => {
                const pageNumber = page.getPageIndex();
                const sentences = page.getSentences();

                const sentenceHTML = sentences
                    .map((sentence, sentenceIndex) => {
                        const sanitizedSentence = sanitizeHTML(sentence + " ");

                        return `<span class="vcnsen${pageNumber}_${sentenceIndex} vcnsentence"  id="vcnsen${pageNumber}_${sentenceIndex}" onclick="MPF.handleSentenceClick(event)">${sanitizedSentence}</span>`;
                    })
                    .join("");
                // console.log(sentenceHTML)

                return `<div id="page${pageNumber}" class="page">${sentenceHTML}</div>`;
                return sentenceHTML;
            })
            .join("");

        // console.log(newContent);

        webviewService.appendHtmlContent(newContent);
        isLoadingRef.current = false;
        setIsLoading(false);
    } catch (error) {
        console.error("Error updating content:", error);
    }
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
              return documentProcessor.getPageText(chunkEndOffset.current + i).then(() =>  
                  documentProcessor.getPageManager(chunkEndOffset.current + i)
              )
            }
            )
        );
        // console.log("BATCH PAGES: ", batchPages)

        // Filter null values in case any pages failed to load
        const validPages = batchPages.filter(page => page);
        // let pagesHeightIndex = chunkStartOffset.current;

        if (validPages.length > 0) {
        //     setPagesData(prev => {
        //         const updatedPages = [...prev];

        //         // Insert new pages in the correct positions
        //         validPages.forEach((page, i) => {
        //             const index = chunkEndOffset.current + i;
        //             updatedPages[index] = page;

        //             // Update counters if new pages exceed current max
        //             if (currentlyDisplayedPagesCount.current >= MAX_PAGES) {
        //                 currentlyDisplayedPagesCount.current--;
        //             }
        //             currentlyDisplayedPagesCount.current++;
        //         });

                // Update offset for the next batch
                chunkEndOffset.current = batchEnd;

        //         // setIsLoading(false);
        //         // console.log("UPDATED PAGES: ", updatedPages)
            //     return updatedPages;
            // });
        }
        return validPages;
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
            Array.from({ length: chunkStartOffset.current - batchStart }, (_, i) => 
                documentProcessor.getPageText(batchStart + i).then(() => 
                    documentProcessor.getPageManager(batchStart + i)
                )
            )
        );

        // Filter out any null pages (failed to load)
        const validPages = batchPages.filter(page => page); //[1, 2]


        // console.log("validPages: ", batchPages)

        if (validPages.length > 0) {
            // setPagesData(prev => {
            //     const updatedPages = [...prev];

            //     // Insert new pages at the start position
            //     validPages.forEach((page, i) => {
            //         const index = batchStart + i;
            //         updatedPages[index] = page;

            //         // Remove pages from the end if we're over `MAX_PAGES`
            //         if (currentlyDisplayedPagesCount.current >= MAX_PAGES) {
            //             currentlyDisplayedPagesCount.current--;
            //         }
            //         currentlyDisplayedPagesCount.current++;
            //     });

                // Update start offset for the next batch
                chunkStartOffset.current = batchStart;
                

            //     return updatedPages;
            // });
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
    await updateContent();
    pageLoadedRef.current = true;
    eventEmitter.emit(EventEmitterEvents.PAGE_COUNT_READY)
  }

  const onScroll = async (event: TWebViewOnScrollNativeEvent) => {
    if (!pageLoadedRef.current) return;
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    if (
        contentOffset.y + layoutMeasurement.height >=
        contentSize.height - 50
    ) {
        // loadNextBatch();
        await updateContent();
    }
  }
  // const onScroll = useCallback(async (event: TWebViewOnScrollNativeEvent) => {
  //   const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
  //   if (
  //       contentOffset.y + layoutMeasurement.height >=
  //       contentSize.height - 50
  //   ) {
  //       // loadNextBatch();
  //       await updateContent();
  //   }
  // }, [])

  // Wrapping onMessage in useCallback
  const onMessage = useCallback((event: WebViewMessageEvent) => {
    // console.log("NEW MESSAGE")
    handleMessageEvent(event, documentProcessor, webviewService)
  }, [documentProcessor, webviewService]);
  
  
  const baseUrl = Platform.OS === "android" ? 'file:///android_asset/fonts/assets.bundle' : './external/assets.bundle';

  const script = txtViewerScript;

  return (
    <View style={styles.mainView}>
      <CustomWebView
            source={{html: txtViewerHtml, baseUrl: baseUrl}}
            uri={uri}
            script={script}
            ref={webviewRef}
            // onLoad={onLoad}
            onScroll={onScroll}
        />
      <View style={styles.playerView}>
        {/* {isLoading && (<ActivityIndicator size="large" color={Colors.light.primaryColor}/>)} */}
        <MainPlayerView ref={mainPlayerRef} setModalVisible={handleModalVisible} bookId={bookId}/>
      </View>


    </View>
  )
}

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: Colors.general.white,
    flex: 1,
    // paddingHorizontal: 10,
    height: "100%",
    width: "100%",
    borderTopColor: Colors.general.bottomTabHeaderBorderBottom,
    borderTopWidth: 0.7, 
    elevation: -8
  },
  text: {
    marginBottom: 10,
    width: "100%",
    flexDirection: "row",
    // flex: 1
  },
  playerView: {
    marginTop: 100
  }
})