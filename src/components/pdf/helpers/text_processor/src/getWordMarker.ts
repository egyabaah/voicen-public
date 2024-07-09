// import { binarySearchSpanIndex } from "./binarySearchSpanIndex";
// import { TWordMarker } from "./types";

// function getWordMarker(start: number, end: number, sentenceIndex: number, pageIndex: number): TWordMarker {
//     // Replace with state management
//     const pageText = allPagesTextList[pageIndex];
//     const sentenceMarker = sentenceMarkerMap.get(sentenceIndex);
//     const spanMap = spanMapList[pageIndex];

//     const sentenceStartIndex = sentenceMarker?.startIndex ?? 0;
//     const wordStartIndex = start + sentenceStartIndex;
//     const wordEndIndex = end + sentenceStartIndex;

//     const startSpanIndex = binarySearchSpanIndex(spanMap, wordStartIndex, sentenceMarker?.startSpanId ?? 0, true, sentenceMarker?.endSpanId ?? undefined);
//     const endSpanIndex = binarySearchSpanIndex(spanMap, wordEndIndex, startSpanIndex, false, sentenceMarker?.endSpanId ?? undefined);

//     const startSpan = spanMap[startSpanIndex];
//     const endSpan = spanMap[endSpanIndex];

//     const wordMarker: TWordMarker = {
//         startSpanId: startSpanIndex,
//         startSpanOffset: (wordStartIndex - startSpan?.firstCharIndex) ?? -1,
//         endSpanId: endSpanIndex,
//         endSpanOffset: Math.abs(endSpan?.firstCharIndex - wordEndIndex) ?? -1
//     }

//     // const wordMarker = new WordMarker(
//     //   startSpanIndex,
//     //   wordStartIndex - (startSpan?.firstCharIndex ?? 0),
//     //   endSpanIndex,
//     //   Math.abs((endSpan?.firstCharIndex ?? 0) - wordEndIndex)
//     // );

//     return wordMarker;
// }