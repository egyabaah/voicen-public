import { eventEmitter } from "@/src/components/utils/EventEmitter";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";
import { WebViewMessageEvent } from "react-native-webview";
import DocumentProcessor from "../processors/document/DocumentProcessor";
import { requestResponseManager } from "./RequestResponseManager";
import WebViewService from "./webviewService";
import { TProccessPageHtmlResults } from "@/src/types/props";


// utils/eventHandlers.js
export const handleMessageEvent = async (event: WebViewMessageEvent, documentProcessor: DocumentProcessor, webViewService: WebViewService) => {
    if (event) {
        let message = event.nativeEvent.data;
        if (message) {
            const startRegex = /vcnact¬:\w+=/g;
            const startIndex = message.indexOf("vcnact¬:");

            if (startIndex === 0) {
                const actionMatch = message.match(startRegex);
                if (!actionMatch) return;

                const action = actionMatch[0];
                const actionName = action.split(":")[1].slice(0, -1);

                if (actionName) {
                    let current, total, state;
                    switch (actionName) {
                        case "viewerReady":
                            // props.setViewerReady(true);
                            break;

                        case "findState":
                        case "matchesCount": {
                            current = message.split("current=")[1]?.split("totalMatchesCount=")[0];
                            total = message.split("totalMatchesCount=")[1];
                            if (!current || !total || total === "undefined") return;

                            // setCurrentSearchResultIndex(current);
                            // setSearchResultCount(total);

                            if (actionName === "findState") {
                                state = message.split("state=")[1]?.split("previous")[0];
                                // setSearchPending(state === "3");
                            }
                            break;
                        }

                        case "currentPage": {
                            const currentPage = message.substring(action.length);
                            webViewService.setPageNumber(parseInt(currentPage));
                            // setCurrentPageNumber(currentPage);
                            break;
                        }

                        case "pagesCount": {
                            try {
                                
                                let pagesCount: number = parseInt(message.substring(action.length));
                                documentProcessor.setTotalPageCount(pagesCount, true);
                                // await delay(2000)
                                // const batchSize = 20
                                // // const batchSize = 20; // Define the size of each batch
                                // // const batches = [];

                                // // Create batches
                                // for (let i = 1; i < pagesCount+1; i += batchSize) {
                                //     const start = i; // PDFJS is 1 indexed
                                //     const end = Math.min(i + batchSize - 1, pagesCount); // Ensure the last batch doesn't exceed pagesCount PDFJS is 1 indexed
                                //     // Create a request and get its ID and promise
                                    
                                //     const { id, promise } = requestResponseManager.createRequest(`${start}_${end}`);
                                //     webViewService.injectJavaScript(`MPF.gbpt('${start}', '${end}')`);
                                //     // Wait for the promise to resolve or catch errors
                                //     try {
                                //         const batchResult = await promise;
                                //         const pagesTexts = batchResult.split(batchEndText);
                                //         pagesTexts.forEach((text, index) => {
                                //             documentProcessor.processPage(text);
                                //         });
                                //         // console.log(`Batch ${start}-${end} result:`, batchResult.split(batchEndText));
                                //         console.log(`Batch ${start}-${end} result:`, "DONE");

                                //         // Process the batch result
                                //         // documentProcessor.processBatch(batchResult);
                                //     } catch (error) {
                                //         console.error(`Batch ${start}-${end} failed:`, error);
                                //     }
                                // }
                                // for (let i = 0; i < pagesCount; i++) {
                                //     if (!documentProcessor.isPageSavedInStorage(i)){
                                //         documentProcessor.getPageText(i);
                                //     }
                                //     // console.log("PAGE: " + i)
                                // }
                                // Alert.alert("PAGES READY")
                                // setTotalPages(pagesCount);
                                break;
                            } catch (error) {
                                break;
                            }
                        }

                        case "scroll":
                            // if (!searchInputFocus && setShouldHideHeader) {
                            //     // props.onIsVisibleChange(0);
                            // }
                            // setShouldHideHeader(true);
                            break;

                        case "click":
                            // props.onIsVisibleChange(1);
                            break;

                        case "scriptLoaded":
                            // console.log("Script Loaded");
                            eventEmitter.emit(EventEmitterEvents.MPF_SCRIPT_LOADED);
                            // props.onScriptLoaded();
                            break;

                        case "pageText":
                            try {
                                // console.log(message.substring(0, action.length+6))
                                await documentProcessor.processPage(message.substring(action.length));
                                break;
                            } catch (error) {
                                // console.log("PT:" + error)
                                break;
                            }
                            // webViewService.createPageHighlights()

                        case "pageTextLayerRendered":
                            try {
                                let pn = parseInt(message.substring(action.length));
                                if (!documentProcessor.isInitialRenderingDone){
                                    if (pn === 1){
                                        const pagesCount = documentProcessor.totalPageCount;
                                        let i = 1;
    
                                        // for (i; i < Math.min(pagesCount+1, 11); i++) {
                                        if (!documentProcessor.isPageSavedInStorage(i)){
                                            // documentProcessor.getPageText(i);
                                            await webViewService.getBatchPages(i, 11, "hMEPTLR")
                                            i = 10;
                                        }
                                            // console.log("PAGE: " + i)
                                        // }
                                        // console.log("PAGE COUNT READY")
                                        // Schedule event emission after 30 seconds
                                        setTimeout(() => {
                                            if (!documentProcessor.isInitialRenderingDone){
                                                // console.warn("Processing time exceeded 30 seconds. Emitting event but continuing execution.");
                                                eventEmitter.emit(EventEmitterEvents.PAGE_COUNT_READY);
                                                documentProcessor.isInitialRenderingDone = true;
                                            }
                                        }, 45000);
                                        // eventEmitter.emit(EventEmitterEvents.PAGE_COUNT_READY);
                                        // documentProcessor.isInitialRenderingDone = true;
    
                                        for (i; i < pagesCount+1; i++){
                                            if (!documentProcessor.isPageSavedInStorage(i)){
                                                // documentProcessor.getPageText(i);
                                                // await getBatchPagesText(i, i)
                                                i--;
                                                break;
                                            }
                                        }
                                        let batchSize = 20;
                                        // const batchSize = 20; // Define the size of each batch
                                        // const batches = [];
    
                                        // Create batches
                                        for (i; i < pagesCount+1; i += batchSize) {
                                            const start = i; // PDFJS is 1 indexed
                                            const end = Math.min(i + batchSize - 1, pagesCount); // Ensure the last batch doesn't exceed pagesCount PDFJS is 1 indexed
                                            // Create a request and get its ID and promise
                                            
                                            await webViewService.getBatchPages(start, end, "hMEPTLR");
                                            // await delay(2000)
                                        }
                                        if (!documentProcessor.isInitialRenderingDone){
                                            // console.warn("Processing time exceeded 30 seconds. Emitting event but continuing execution.");
                                            eventEmitter.emit(EventEmitterEvents.PAGE_COUNT_READY);
                                            documentProcessor.isInitialRenderingDone = true;
                                        }
                                        // webViewService.injectJavaScript(`TonePicker.updateReaderColors(2);`)
                                    }
                                }
                                // console.log("Text Layer", pn);
                                webViewService.createPageHighlights(pn - 1);
                                break;
                            } catch (error) {
                                console.log("TLR:" + error)
                                break;
                            }
                        case "renderedPages":
                            const renderedPages : number[] = JSON.parse(message.substring(action.length));
                            documentProcessor.setRenderedPages(renderedPages);
                            // console.log("MP: ", renderedPages);
                            break;
                        case "selectedSentence":
                            try {
                                // let pn = parseInt(message.substring(action.length));
                                // console.log("SentenceSelected", message.substring(action.length));
                                // webViewService.createPageHighlights(pn - 1);

                                const messageParts = message.substring(action.length).split("_");
                                // console.log("Message Parts", messageParts)

                                const pageIndex = parseInt(messageParts[0]);
                                const sentenceIndex = parseInt(messageParts[1]);
                                if ( !isNaN(pageIndex) && !isNaN(sentenceIndex)) {
                                    // console.log("Page Index", pageIndex)
                                    // console.log("Sentence Index", sentenceIndex)
                                    eventEmitter.emit(`${EventEmitterEvents.TXT_SENTENCE_CLICKED}`, {pageIndex: pageIndex, sentenceIndex: sentenceIndex})
                                }
                                // webViewService.highlightCurrentSentence({pageIndex, sentenceIndex});
                                break;
                            } catch (error) {
                                console.log("TLR:" + error)
                                // console.log(message);
                                break;
                            }
                        case "batchMessage":
                            
                            const messageParts = message.substring(action.length).split("=vxmt$%!§§batchId");
                            // requestResponseManager.resolveRequest(requestId, pageText);
                            const batchId = messageParts[0];
                            const messageData = messageParts[1];
                            // console.log("BATCH ID: ", batchId);
                            // Resolve the request with the batch data
                            requestResponseManager.resolveRequest(batchId, messageData);
                            // console.log("Batch Message", "HERE", message.substring(0, action.length))
                            break;

                        case "fetchData":
                            const fetchBatchId = message.substring(action.length);
                            const parts = fetchBatchId.split("_");
                            // requestResponseManager.resolveRequest(requestId, pageText);
                            const start = parseInt(parts[0]);
                            const end = parseInt(parts[1]);
                            documentProcessor.fetchPdfChunk(start, end).then((chunk) => {
                                if (chunk) {
                                    // console.log("FETCH DATA CHUNK: ", chunk);
                                    // console.log("FETCH DATA CHUNK: ", fetchBatchId);
                                    // webViewService.injectJavaScript(`MPF.gbpt('${start}_${end}', '${chunk}')`);
                                    // webViewService.injectJavaScript(`
                                    //     MPF.rangeRequestResponseHandler('${fetchBatchId}',  new Uint8Array([${chunk}]),"resolve")
                                    // `);
                                    webViewService.injectRangeRequestResponse(fetchBatchId, chunk);
                                } else{
                                    // Reject promise
                                }
                            })
                            // console.log("FETCH DATA BATCH ID: ", parts);
                            // console.log("BATCH ID: ", batchId);
                            // Resolve the request with the batch data
                            // requestResponseManager.resolveRequest(batchId, messageData);
                            break;
                            case "autoScrollingDisabled":
                                // console.log("Scrolling")
                                eventEmitter.emit(EventEmitterEvents.AUTO_SCROLLING_DISABLED);
                                break;
                            case "autoScrollingEnabled":
                                // console.log("Enabled")
                                eventEmitter.emit(EventEmitterEvents.AUTO_SCROLLING_ENABLED);
                                break;



                        default:
                            // console.warn(`Unknown action: ${actionName}`);
                            break;
                    }
                }
            }
        }
    }
};


export const handleWebBrowserMessageEvent = async (event: WebViewMessageEvent) => {
    if (event) {
        let message = event.nativeEvent.data;
        const results: TProccessPageHtmlResults = {html: "", title: "", success: false};
        if (message) {
            // console.log("MESSAGE: ", message);
            const startRegex = /vaaw¬:\w+=/g;
            const startIndex = message.indexOf("vaaw¬:");

            if (startIndex === 0) {
                const actionMatch = message.match(startRegex);
                if (!actionMatch) return;

                const action = actionMatch[0];
                const actionName = action.split(":")[1].slice(0, -1);
                console.log("action", actionName);

                if (actionName) {
                    let current, total, state;
                    switch (actionName) {
                        case "res":
                            const messageContent = message.substring(action.length);
                            const startOfTitleIndex = messageContent.lastIndexOf("vaaw¬:title=");
                            const title = messageContent.substring(startOfTitleIndex + "vaaw¬:title=".length);
                            const html = messageContent.substring(0, startOfTitleIndex);
                            // console.log("HTML", html);
                            // console.log("TITLE", title);
                            // await webViewService.createPDF(html, title);
                            results.html = html;
                            results.title = title;
                            results.success = true;
                            break;
                        case "error":
                            console.log("error", message);
                            break;
                        default:
                            // console.warn(`Unknown action: ${actionName}`);
                            break;
                    }
                }
            }
        }
        return results;
    }
}