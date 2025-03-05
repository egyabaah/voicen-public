import ServiceManager from "@/src/services/ServiceManager";
import { handleMessageEvent } from "@/src/services/webview/webviewMessageHandler";
import { SupportedMimeTypes } from "@/src/types/mimeTypes";
import { TDocumentViewerProps, TMainPlayerRef } from "@/src/types/props";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import WebView, { WebViewMessageEvent } from "react-native-webview";
import { BATCH_SIZE, INITIAL_BATCH_SIZE, MAX_PAGES } from "../others/constants";
import Colors from "../ui/colors";
import MainPlayerView from "../views/MainPlayerView";
import { eventEmitter } from "../utils/EventEmitter";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";

type WebViewOnScrollNativeEvent = {
  nativeEvent: {
    contentOffset: { y: number };
    contentSize: { height: number };
    layoutMeasurement: { height: number };
  };
};




const script = `
  window.MPF = {};
  MPF.replaceSpanWithInnerHTML = function replaceSpanWithInnerHTML(span) {
      const innerHTML = span.innerHTML;
      const textNode = document.createTextNode(innerHTML);
      // span.parentNode.replaceChild(textNode, span);
      // return innerHTML;
      const parent = span.parentNode;
      parent.replaceChild(textNode, span); // Replace span with the text node
      // Merge consecutive text nodes in the parent
      parent.normalize(); 
  }


  MPF.highlightWord = function highlightWord(ssi, sso, esi, eso, pi) {
      try {
          // alert("##HERE##")
          const startSpanIndex=parseInt(ssi),
          startSpanOffset=parseInt(sso),
          endSpanIndex=parseInt(esi),
          endSpanOffset=parseInt(eso),
          pageIndex=parseInt(pi);
          let id = 0;
          // Remove previous highlights
          document.querySelectorAll(".vcnword").forEach(span => {
            MPF.replaceSpanWithInnerHTML(span);
          });
          
          
          const currentSpan = document.querySelector(\`span.vcnsen\${pageIndex}_\${startSpanIndex}\`)
          if (!currentSpan){
            return;
          }
          const range = document.createRange();
          range.setStart(currentSpan.firstChild, startSpanOffset);
          range.setEnd(currentSpan.firstChild, endSpanOffset);
          // Of no use currently just, to prevent errors
          let i = 0;
          // Wrap the selected text in a span
          let highlight = document.createElement("span");
          highlight.className = "vcnword";
          highlight.id = \`vcnword-\${i}\`;
          range.surroundContents(highlight);
      } catch (_unused2) {
          console.log(_unused2);
      }
  }

  MPF.handleSentenceClick = function handleSentenceClick(event) {
    // console.log("CLICKED SENTENCE: ", event.target.classList[0].split("vcnsen")[1]);
    // Sentence click handler
    var _window$ReactNativeWe4;
    (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:selectedSentence=" + event.target.classList[0].split("vcnsen")[1]);
    MPF.selectSentence(event.target.classList[0]);
  }

  MPF.highlightSentence = function highlightSentence(rect, hLayer, sentenceId, pageIndex) {
      try {
          let span = document.createElement("span");
          span.style.left = rect.left;
          span.style.top = rect.top;
          span.style.width = rect.width;
          span.style.height = rect.height;
          span.className = \`vcnsen\${pageIndex}_\${sentenceId} vcnsentence\`;

          if (rect.angle !== 0) {
          span.style.transform = \`rotate(\${rect.angle}deg)\`;
          }
          span.addEventListener("click", function (event) {
          // Sentence click handler
          var _window$ReactNativeWe4;
          (_window$ReactNativeWe4 = window.ReactNativeWebView) === null || _window$ReactNativeWe4 === void 0 || _window$ReactNativeWe4.postMessage("vcnact¬:selectedSentence=" + event.target.classList[0].split("vcnsen")[1]);
          MPF.selectSentence(event.target.classList[0]);
          });
          hLayer.appendChild(span);
      } catch (_unused3) {
          ;
      }
  }
  
  MPF.selectSentence = function selectSentence(className) {
      let currentSelection = document.querySelectorAll(".vcnselectedsen");
      currentSelection.forEach(function (span) {
          return span.classList.remove("vcnselectedsen");
      });
      // console.log("SELECTING SENTENCE: ", className)
      let newSpans = document.querySelectorAll(\`.\${className}\`);
      newSpans.forEach(function (span) {
          return span.classList.add("vcnselectedsen");
      });
  }
  
  MPF.highlightPageSentences = function highlightPageSentences(sentencesRectList, pageIndex) {
      // let pageIndex = 0;
      try {
          const parsedSentencesRectList = JSON.parse(sentencesRectList);
          const pi = parseInt(pageIndex);
          // let textLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("textLayer")[0];
          let highlightLayer = document.querySelector(\`[data-page-number='\${pi + 1}']\`).getElementsByClassName("highlightLayer")[0];
          let count = 0;
          for (let sentenceRects of parsedSentencesRectList) {
              for (let rect of sentenceRects) {
                  MPF.highlightSentence(rect, highlightLayer, count, pageIndex);
              }
              count++;
          }
      } catch (_unused4) {
          ;
      }
  }

  MPF.toggleTextSelection = function toggleTextSelection(enable){
      function addStyle() {
          let style = document.getElementById('text-selection-style');
          // Create and append the <style> element with an ID
          if (!style){
          style = document.createElement('style');
          style.id = 'text-selection-style';
          document.head.appendChild(style);
          }

          // Add a CSS rule
          const sheet = style.sheet;
          sheet.insertRule('.vcnsentence { pointer-events: none; }', 0);
      }

      function removeStyle() {
          // Select the style element by ID
          const style = document.getElementById('text-selection-style');
          if (style) {
              const sheet = style.sheet;
              // Remove the rule
              sheet.deleteRule(0);
              const sel = window.getSelection ? window.getSelection() : document.selection;
              if (sel){
                  sel.empty();
              }
          }
      }

      // Example usage
      // Later in the code
      if (enable){
          addStyle();
      } else{
          removeStyle();
          // console.log("StyleRemoved")
      }
  }
  window.addContent = function addContent(content){
    // alert(content);
    // console.log(content);
    const container = document.getElementById("container");
    container.innerHTML += content;
  }
`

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
    eventEmitter.emit(EventEmitterEvents.PAGE_COUNT_READY)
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
    fetchPagesCaller();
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

        webviewRef.current?.injectJavaScript(`
            window.addContent(\`${newContent}\`);
        `);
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

  const onLoad = useCallback(async ()=>{
    await updateContent();
  }, [])

  const onScroll = useCallback(async (event: WebViewOnScrollNativeEvent) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    if (
        contentOffset.y + layoutMeasurement.height >=
        contentSize.height - 50
    ) {
        // loadNextBatch();
        await updateContent();
    }
  }, [])

   // Wrapping onMessage in useCallback
   const onMessage = useCallback((event: WebViewMessageEvent) => {
    // console.log("NEW MESSAGE")
    handleMessageEvent(event, documentProcessor, webviewService)
  }, [documentProcessor, webviewService]);
  
  const html = useMemo(() => {
    return (
    `
    <html>
        <head>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; padding: 0px 0px 50px; background-color: white; }
                /* Apply to the parent container or the <span> elements */
                .container {
                    width: 100%;
                }
                .container>div {
                  display: inline;
                }

                .vcnsentence1 {
                    display: inline;
                    
                    hyphens: auto;
                    white-space: normal;
                    overflow-wrap: normal; /* Breaks long, unbroken words */
                    word-wrap: break-word; /* Legacy support */
                    word-break: normal;
                    overflow-x: hidden;
                }
                .vcnsentence {
                  display: inline;
                  white-space: pre-wrap !important;      /* CSS3 */
                  white-space: -moz-pre-wrap !important; /* Firefox */
                  white-space: -pre-wrap !important;     /* Opera <7 */
                  white-space: -o-pre-wrap !important;   /* Opera 7 */
                  word-break: break-word;
                  
                }
                .vcnword{ 
                  /* background-color: #212529; */
                  background-color: #2d75b9;
                  /* background-color: #245F96; */
                } 
                .disabled{pointer-events: auto;}
                .vcnselectedsen{border-radius: 0;background-color: #d5e6f5;   border-radius: 2px}

            </style>
        </head>
        <body><div id="container"></div></body>
    </html>
    `
    )
  }, [])
  const baseUrl = Platform.OS === "android" ? 'file:///android_asset/fonts/assets.bundle' : './external/assets.bundle';


  return (
    <View style={styles.mainView}>
      <WebView
        source={{html: html, baseUrl: baseUrl}}
        style={{width: "100%", height: "100%", opacity: 0.99, overflow: "hidden"}}
        originWhitelist={['*']}
        javaScriptEnabled={true}
        injectedJavaScript={script}
        domStorageEnabled
        allowsInlineMediaPlayback
        allowFileAccess
        allowFileAccessFromFileURLs ={true}
        mediaPlaybackRequiresUserAction={false}
        webviewDebuggingEnabled={true}
        onError={(error)=>{console.log(error)}}
        onMessage={onMessage}
        ref={webviewRef}
        onLoad={onLoad}
        onScroll={onScroll}
        onContentSizeChange={({nativeEvent})=>{
          // console.log("CONTENT SIZE: ", nativeEvent)
        }}
        // onCustomMenuSelection={}
        // menuItems={}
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