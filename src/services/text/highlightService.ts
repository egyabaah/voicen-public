import textProcessor from "../../components/pdf/helpers/text_processor/textProcessor_old";

export function highlightSentencesOfPage(pageNumber: number){
    textProcessor
    if (!textProcessor.processedPageNumbers.includes(pageNumber)){
        textProcessor.pagesToBeHighlighted.push(pageNumber);
        return;
    }
    const pageIndex = pageNumber - 1;
    const sentenceRects = JSON.stringify(textProcessor.pagesSentencesSpanRect[pageIndex]);
    webviewRef.current?.injectJavaScript("MPF.highlightPageSentences('" + sentenceRects  + "','" + pageIndex + "')");
}