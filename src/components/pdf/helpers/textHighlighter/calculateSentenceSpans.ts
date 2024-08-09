// createSentenceSpans.ts
import { calculateSingleSpan, calculateSpanStart, calculateSpanEnd, calculateY, calculateHeight, convertToPercentage } from './spanRectCalculators';
// import { ascentCache, pageWidth, pageHeight } from './constants';
import { TSentenceMarker, TSpanRect } from '../text_processor/src/types';
import { pagesDimensionsArray, pagesSpanRanges } from '../text_processor/textProcessor_old';
import { ascentCache } from '../text_processor/src/constants';
// import { pageHeight, pageWidth } from '../text_processor/src/constants';
// import { highlightSentence } from './highlightUtils';

export default function createSentenceSpans(sentenceMarker: TSentenceMarker, pageIndex: number) {
    const { startSpanId, endSpanId, startSpanOffset, endSpanOffset } = sentenceMarker;
    const pageWidth = pagesDimensionsArray[pageIndex].width
    const pageHeight = pagesDimensionsArray[pageIndex].height
    const sentenceRects : TSpanRect[] = [] 
    // const textLayer = document.querySelector(".page .textLayer") as HTMLElement;
    // const highlightLayer = textLayer.querySelector(".highlightLayer") as HTMLElement;

    // if (!highlightLayer) {
    //     console.error("Highlight layer not found.");
    //     return;
    // }
    const spanRanges = pagesSpanRanges[pageIndex]

    for (let i = startSpanId; i <= endSpanId; i++) {
        const span = spanRanges[i];
        const { transform: tm, charLength, fontName } = span;
        const charWidth = tm[2] / charLength;

        let x: number | string, y: number | string, width: number | string, height: number | string;
        let addedHeight = 0.2;

        // Angle of span rotation
        let angle = tm[4]

        if (startSpanId === endSpanId) {
            // Entire sentence is within a single span
            ({ x, width } = calculateSingleSpan(charWidth, tm, startSpanOffset, endSpanOffset));
        } else if (i === startSpanId) {
            // Starting span of the sentence
            ({ x, width } = calculateSpanStart(charWidth, tm, startSpanOffset));
        } else if (i === endSpanId) {
            // Ending span of the sentence
            ({ x, width } = calculateSpanEnd(charWidth, tm, endSpanOffset));
        } else {
            // Middle spans of the sentence
            x = tm[0];
            width = tm[2];
            addedHeight = 0;
        }

        y = calculateY(tm, fontName, angle);
        height = calculateHeight(tm, fontName);
        // Check x
        if (angle !== 0){
            const fontAscentHeight = ascentCache.get(fontName) || 0 * tm[3];
            x = x + fontAscentHeight * Math.sin(angle);
        }

        // Convert values to percentages
        x = convertToPercentage(x, pageWidth);
        y = convertToPercentage(y - addedHeight, pageHeight);
        width = convertToPercentage(width, pageWidth);
        height = convertToPercentage(height, pageHeight);

        // 
        // const rect = { left: x, top: y, width, height };
        sentenceRects.push({ left: x, top: y, width, height, angle });
        // highlightSentence(rect, highlightLayer, false, id);
    }
    console.log(sentenceRects)
}
