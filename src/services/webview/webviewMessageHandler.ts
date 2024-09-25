import { WebViewMessageEvent } from "react-native-webview";
import ServiceManager from "../ServiceManager";
import DocumentProcessor from "../../components/pdf/DocumentProcessor";
import WebViewService from "./webviewService";

// utils/eventHandlers.js
export const handleMessageEvent = (event: WebViewMessageEvent, documentProcessor: DocumentProcessor, webViewService: WebViewService) => {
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
                            // setCurrentPageNumber(currentPage);
                            break;
                        }

                        case "pagesCount": {
                            try {
                                
                                let pagesCount: number = parseInt(message.substring(action.length));
                                documentProcessor.setTotalPageCount(pagesCount);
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
                            console.log("Script Loaded");
                            // props.onScriptLoaded();
                            break;

                        case "pageText":
                            try {
                                // console.log(message.substring(action.length))
                                documentProcessor.processPage(message.substring(action.length));
                                break;
                            } catch (error) {
                                console.log("PT:" + error)
                                break;
                            }
                            // webViewService.createPageHighlights()

                        case "pageTextLayerRendered":
                            try {
                                let pn = parseInt(message.substring(action.length));
                                console.log("Text Layer", pn);
                                webViewService.createPageHighlights(pn - 1);
                                break;
                            } catch (error) {
                                console.log("TLR:" + error)
                                break;
                            }
                        case "selectedSentence":
                            try {
                                // let pn = parseInt(message.substring(action.length));
                                console.log("Text Layer", message.substring(action.length));
                                // webViewService.createPageHighlights(pn - 1);
                                break;
                            } catch (error) {
                                // console.log("TLR:" + error)
                                break;
                            }


                        default:
                            console.warn(`Unknown action: ${actionName}`);
                            break;
                    }
                }
            }
        }
    }
};
