import { eventEmitter } from "@/src/components/utils/EventEmitter";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";
import { WebViewMessageEvent } from "react-native-webview";
import DocumentProcessor from "../processors/document/DocumentProcessor";
import { requestResponseManager } from "./RequestResponseManager";
import WebViewService from "./webviewService";
import { TProccessPageHtmlResults } from "@/src/types/props";

const VIEWER_ACTION_PREFIX = "vcnact¬:";
const VIEWER_ACTION_REGEX = /vcnact¬:\w+=/g;
const BROWSER_ACTION_PREFIX = "vaaw¬:";
const BROWSER_ACTION_REGEX = /vaaw¬:\w+=/g;

type ViewerActionContext = {
    documentProcessor: DocumentProcessor;
    webViewService: WebViewService;
};

type BrowserActionContext = {
    results: TProccessPageHtmlResults;
};

type ParsedActionMessage = {
    action: string;
    actionName: string;
    payload: string;
};

/**
 * Parses action-prefixed bridge messages into action token, action name, and payload.
 */
function parseActionMessage(message: string, prefix: string, regex: RegExp): ParsedActionMessage | null {
    if (!message || message.indexOf(prefix) !== 0) return null;
    const actionMatch = message.match(regex);
    if (!actionMatch || !actionMatch[0]) return null;

    const action = actionMatch[0];
    const actionName = action.split(":")[1]?.slice(0, -1);
    if (!actionName) return null;

    return {
        action,
        actionName,
        payload: message.substring(action.length),
    };
}

/**
 * Handles script-loaded bridge event.
 */
async function handleScriptLoaded() {
    eventEmitter.emit(EventEmitterEvents.MPF_SCRIPT_LOADED);
}

/**
 * Handles current-page updates from the viewer bridge.
 */
async function handleCurrentPage(payload: string, context: ViewerActionContext) {
    context.webViewService.setPageNumber(parseInt(payload));
}

/**
 * Handles total page count updates from the viewer bridge.
 */
async function handlePagesCount(payload: string, context: ViewerActionContext) {
    const pagesCount = parseInt(payload);
    context.documentProcessor.setTotalPageCount(pagesCount, true);
}

/**
 * Handles single-page text payload processing.
 */
async function handlePageText(payload: string, context: ViewerActionContext) {
    await context.documentProcessor.processPage(payload);
}

/**
 * Handles text-layer rendered events and bootstrap batch processing.
 */
async function handlePageTextLayerRendered(payload: string, context: ViewerActionContext) {
    const pn = parseInt(payload);
    const { documentProcessor, webViewService } = context;

    if (!documentProcessor.isInitialRenderingDone && pn === 1) {
        const pagesCount = documentProcessor.totalPageCount;
        let i = 1;

        if (!documentProcessor.isPageSavedInStorage(i)) {
            await webViewService.getBatchPages(i, 11, "hMEPTLR");
            i = 10;
        }

        setTimeout(() => {
            if (!documentProcessor.isInitialRenderingDone) {
                eventEmitter.emit(EventEmitterEvents.PAGE_COUNT_READY);
                documentProcessor.isInitialRenderingDone = true;
            }
        }, 45000);

        for (i; i < pagesCount + 1; i++) {
            if (!documentProcessor.isPageSavedInStorage(i)) {
                i--;
                break;
            }
        }

        const batchSize = 20;
        for (i; i < pagesCount + 1; i += batchSize) {
            const start = i;
            const end = Math.min(i + batchSize - 1, pagesCount);
            await webViewService.getBatchPages(start, end, "hMEPTLR");
        }

        if (!documentProcessor.isInitialRenderingDone) {
            eventEmitter.emit(EventEmitterEvents.PAGE_COUNT_READY);
            documentProcessor.isInitialRenderingDone = true;
        }
    }

    webViewService.createPageHighlights(pn - 1);
}

/**
 * Handles rendered-pages updates from viewer.
 */
async function handleRenderedPages(payload: string, context: ViewerActionContext) {
    const renderedPages: number[] = JSON.parse(payload);
    context.documentProcessor.setRenderedPages(renderedPages);
}

/**
 * Handles sentence selection events emitted from viewer.
 */
async function handleSelectedSentence(payload: string) {
    const messageParts = payload.split("_");
    const pageIndex = parseInt(messageParts[0]);
    const sentenceIndex = parseInt(messageParts[1]);

    if (!isNaN(pageIndex) && !isNaN(sentenceIndex)) {
        eventEmitter.emit(`${EventEmitterEvents.TXT_SENTENCE_CLICKED}`, { pageIndex, sentenceIndex });
    }
}

/**
 * Handles batch-message payloads and resolves pending request promises.
 */
async function handleBatchMessage(payload: string) {
    const messageParts = payload.split("=vxmt$%!§§batchId");
    const batchId = messageParts[0];
    const messageData = messageParts[1];
    requestResponseManager.resolveRequest(batchId, messageData);
}

/**
 * Handles range fetch-data requests from viewer and returns binary chunk responses.
 */
async function handleFetchData(payload: string, context: ViewerActionContext) {
    const parts = payload.split("_");
    const start = parseInt(parts[0]);
    const end = parseInt(parts[1]);
    context.documentProcessor.fetchPdfChunk(start, end).then((chunk) => {
        if (chunk) {
            context.webViewService.injectRangeRequestResponse(payload, chunk);
        }
    });
}

/**
 * Validates find-state/matches payload shape; reserved for UI sync hooks.
 */
async function handleFindStateOrMatchesCount(payload: string, actionName: string) {
    const current = payload.split("current=")[1]?.split("totalMatchesCount=")[0];
    const total = payload.split("totalMatchesCount=")[1];
    if (!current || !total || total === "undefined") return;

    if (actionName === "findState") {
        payload.split("state=")[1]?.split("previous")[0];
    }
}

/**
 * Dispatches viewer action names to handler functions.
 */
async function dispatchViewerAction(actionName: string, payload: string, context: ViewerActionContext): Promise<void> {
    switch (actionName) {
        case "viewerReady":
        case "scroll":
        case "click":
            return;
        case "findState":
        case "matchesCount":
            return handleFindStateOrMatchesCount(payload, actionName);
        case "currentPage":
            return handleCurrentPage(payload, context);
        case "pagesCount":
            return handlePagesCount(payload, context);
        case "scriptLoaded":
            return handleScriptLoaded();
        case "pageText":
            return handlePageText(payload, context);
        case "pageTextLayerRendered":
            return handlePageTextLayerRendered(payload, context);
        case "renderedPages":
            return handleRenderedPages(payload, context);
        case "selectedSentence":
            return handleSelectedSentence(payload);
        case "batchMessage":
            return handleBatchMessage(payload);
        case "fetchData":
            return handleFetchData(payload, context);
        case "autoScrollingDisabled":
            eventEmitter.emit(EventEmitterEvents.AUTO_SCROLLING_DISABLED);
            return;
        case "autoScrollingEnabled":
            eventEmitter.emit(EventEmitterEvents.AUTO_SCROLLING_ENABLED);
            return;
        default:
            return;
    }
}

/**
 * Dispatches browser extractor action names to handler functions.
 */
async function dispatchBrowserAction(actionName: string, payload: string, context: BrowserActionContext): Promise<void> {
    switch (actionName) {
        case "res": {
            const startOfTitleIndex = payload.lastIndexOf("vaaw¬:title=");
            const title = payload.substring(startOfTitleIndex + "vaaw¬:title=".length);
            const html = payload.substring(0, startOfTitleIndex);
            context.results.html = html;
            context.results.title = title;
            context.results.success = true;
            return;
        }
        case "error":
            console.log("error", payload);
            return;
        default:
            return;
    }
}

/**
 * Handles viewer bridge messages for PDF/text rendering and playback integration.
 */
export const handleMessageEvent = async (event: WebViewMessageEvent, documentProcessor: DocumentProcessor, webViewService: WebViewService) => {
    if (!event) return;
    const message = event.nativeEvent.data;
    if (!message) return;

    const parsed = parseActionMessage(message, VIEWER_ACTION_PREFIX, VIEWER_ACTION_REGEX);
    if (!parsed) return;

    try {
        await dispatchViewerAction(parsed.actionName, parsed.payload, { documentProcessor, webViewService });
    } catch (error) {
        console.log(`WVH:${parsed.actionName}:` + error);
    }
};


/**
 * Handles web-browser extraction messages and returns parsed HTML/title payload.
 */
export const handleWebBrowserMessageEvent = async (event: WebViewMessageEvent) => {
    if (!event) return;
    const message = event.nativeEvent.data;
    const results: TProccessPageHtmlResults = { html: "", title: "", success: false };
    if (!message) return results;

    const parsed = parseActionMessage(message, BROWSER_ACTION_PREFIX, BROWSER_ACTION_REGEX);
    if (!parsed) return results;

    await dispatchBrowserAction(parsed.actionName, parsed.payload, { results });
    return results;
}