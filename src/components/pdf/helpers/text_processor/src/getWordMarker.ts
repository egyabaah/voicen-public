import { binarySearchSpanIndex } from "./binarySearchSpanIndex";
import { getOriginalIndex } from "./textNormalizer";
import { TSentenceMarker, TSpanDetails, TWordMarker } from "./types";

function getWordMarker(start: number, end: number, sentenceIndex: number, pageIndex: number, sentenceMarkers : TSentenceMarker[], spanRanges: TSpanDetails[]): TWordMarker {
    // Replace with state management
    // const pageText = allPagesTextList[pageIndex];
    // const sentenceMarker = sentenceMarkerMap.get(sentenceIndex);
    // const spanMap = spanMapList[pageIndex];

    const sentenceMarker = sentenceMarkers[sentenceIndex];


    const sentenceStartSpanId = sentenceMarker.startSpanId
    const sentenceEndSpanId = sentenceMarker.endSpanId
    const sentenceStartIndex = sentenceMarker.startIndex;
    const sentenceEndIndex = sentenceMarker.endIndex;
    const normalizedSentenceStartIndex = sentenceMarker.normalizedStartIndex;
    // New Changes 4
    const wordStartIndex = start + normalizedSentenceStartIndex;
    const wordEndIndex = end + normalizedSentenceStartIndex;


    const startIndex0 = getOriginalIndex(wordStartIndex);
    const endIndex0 = getOriginalIndex(wordEndIndex);
    const startSpanIndex = binarySearchSpanIndex(spanRanges, startIndex0, sentenceStartSpanId, true, sentenceEndSpanId);
    const endSpanIndex = binarySearchSpanIndex(spanRanges, endIndex0, startSpanIndex, false, sentenceEndSpanId);
    const startSpan = spanRanges[startSpanIndex];
    const endSpan = spanRanges[endSpanIndex];

    const wordMarker: TWordMarker = {
        startSpanId: startSpanIndex,
        startSpanOffset: (startIndex0 - startSpan?.firstCharIndex) ?? -1,
        endSpanId: endSpanIndex,
        endSpanOffset: Math.abs(endSpan?.firstCharIndex - endIndex0) ?? -1
    }

    // const wordMarker = new WordMarker(
    //   startSpanIndex,
    //   wordStartIndex - (startSpan?.firstCharIndex ?? 0),
    //   endSpanIndex,
    //   Math.abs((endSpan?.firstCharIndex ?? 0) - wordEndIndex)
    // );

    return wordMarker;
}