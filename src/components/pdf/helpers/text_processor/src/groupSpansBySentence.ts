import { binarySearchSpanIndex } from "./binarySearchSpanIndex";
import { TSentenceMarker, TSpanDetails } from "./types";
// import binarySearchSpanIndex from "./binarySearchSpanIndex"

/**
 * Groups spans in a given page according to sentences in that page
 * @param sentenceList - String array of sentences in a give page
 * @param pageIndex - Index of current page 
 */

/**
 * Groups spans in a given page according to sentences in that page
 * @param sentenceList - String[] of sentences in a give page
 * @param pageIndex - Index of current page
 * @param pageText - String text of current page to be using for indexing
 * @param spanRanges - TSpanDetails[] Span details array of current page
 * @returns TSentenceMarker[] - List of sentence markers of current page
 */
export default function groupSpansBySentence(sentenceList: string[], pageIndex: number, pageText: string, spanRanges: TSpanDetails[]) {
    const sentenceMarkers : TSentenceMarker[] = [];
    // Current pageText position to indexOf from
    let curr = 0;
    /** 
     * Keeps track of end index of previous sentence to make binary search 
     * efficient by giving it lower bound
    */
    let lastKeyIndex = 0;
    // Full text of current page
    // const pageText = allPagesTextList[pageIndex];

    // if (spanMapList.length > 0) {
    //     const spanMap = spanMapList[pageIndex];

        // console.log("COUNT: ", spanMap);

    sentenceList.forEach((sentence, i) => {
        const startIndex = pageText.indexOf(sentence, curr);
        const endIndex = startIndex + sentence.length;
        curr = endIndex;

        // Gets index of start and end spans of current sentence
        const startSpanIndex = binarySearchSpanIndex(spanRanges, startIndex, lastKeyIndex, true);
        const endSpanIndex = binarySearchSpanIndex(spanRanges, endIndex, startSpanIndex, false);
        lastKeyIndex = endSpanIndex;

        // Start and end spans of current sentence
        const startSpan = spanRanges[startSpanIndex];
        const endSpan = spanRanges[endSpanIndex];

        // Creates a sentence marker
        const sentenceMarker: TSentenceMarker = {
            startSpanId: startSpanIndex ?? -1,
            startSpanOffset: startIndex - startSpan?.firstCharIndex ?? -1,
            endSpanId: endSpanIndex ?? -1,
            endSpanOffset: Math.abs(endSpan?.firstCharIndex - endIndex) ?? -1,
            startIndex,
            endIndex
        }

        //
        sentenceMarkers.push(sentenceMarker);

        // const sentenceMarker = new SentenceMarker(
        //   startSpanIndex ?? -1,
        //   startIndex - startSpan?.firstCharIndex ?? -1,
        //   endSpanIndex ?? -1,
        //   Math.abs(endSpan?.firstCharIndex - endIndex) ?? -1,
        //   startIndex,
        //   endIndex
        // );

        // updateSentenceMarkerMap(i, sentenceMarker);
    });
    return sentenceMarkers;
    // }
}
