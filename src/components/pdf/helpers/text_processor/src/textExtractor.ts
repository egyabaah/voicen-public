// TODO: Implement a queue to keep track of extracted text pages so they can be removed using FIFO to save memory, NB: New etries must always be removed from queue before readding. The queue will keep track of indexes of extracted text which is not = to null; MAX queue length is 5

import { ascentCache, tempSentenceEnd, ttsSymbols } from "./constants";
import { normalize } from "./textNormalizer";
import { TPageDimension, TExtractedPageObject1, TSpanDetails } from "./types";

// // Stores text like pageText but includes my inserted custom breaks
// let tempText = ""

function transformPdfCoordinates(m1: number[], m2: number[]) {
    return [m1[0] * m2[0] + m1[2] * m2[1], m1[1] * m2[0] + m1[3] * m2[1], m1[0] * m2[2] + m1[2] * m2[3], m1[1] * m2[2] + m1[3] * m2[3], m1[0] * m2[4] + m1[2] * m2[5] + m1[4], m1[1] * m2[4] + m1[3] * m2[5] + m1[5]];
}


// TODO: Prefill with null and length of number of pages - 1
const pagesSpanRanges : TSpanDetails[][] = []

// New Changes 4
let originalText = "";
let normalizedText = "";
let cumulativeCursor = 0;
export default function extractText(text: string, pageIndex: number) : TExtractedPageObject1 {
        /** Array of spans and their details of a page */
        const spanRanges: TSpanDetails[] = [];
        // const spanMap: Map<number, TSpanDetails> = new Map();
        // const spanMapKeysArray: number[] = [];
        // Holds all text of a page in string format
        let pageText = "";
        // Stores text like pageText but includes my inserted custom breaks
        let tempText = ""
        let pageContents = text.split("=vxmt$%!§§pageRect");
        // console.log(pageContents)
        // let pageRect = pageContents[0].split(',').map(Number);
        // Holds the rect of page [x, y, width, height]
        let pageRect = pageContents[0].split("=vxmt$%!§§fontAscent")[1].split(',').map(Number);
        // Holds new fonts and their cache to fontsCache array eg.: [fontName: string, ascent: string] convert ascent to number before adding to map
        const fontAscentArr = pageContents[0].split("=vxmt$%!§§fontAscent")[0].split(',')
        // TODO: If fontAscentArr length > 1 add fonts ascents to ascentCache map
        if (fontAscentArr.length > 1){
            for (let i = 0; i< fontAscentArr.length; i+=2){
                ascentCache.set(fontAscentArr[i], parseFloat(fontAscentArr[i+1]))
                console.log(ascentCache)
            }
        }
        // console.log(fontAscentArr)
        let pageWidth = pageRect[2];
        let pageHeight = pageRect[3];
        let pageDimension : TPageDimension = {x: pageRect[0], y: pageRect[1], width: pageRect[2], height: pageRect[3]};
        let pageTransform : number[] = [1, 0, 0, -1, -pageRect[0], pageRect[1] + pageRect[3]];
        let lastAngle = 0;

        

        /**
         * Parse text according to my custom implementation
         * "vxmt$%!§§endObj" seperates spans
         * 
        */
        pageContents[1].split("vxmt$%!§§endObj").forEach((obj, index) => {
            let startParagraph = obj.startsWith("vxmt$%!§§Paragraph=")
            // console.log(obj)
            // if (obj == ""){
            //     continue;
            // }
            const rawText = obj.split("vxmt$%!§§Text=")[1].split("vxmt$%!§§fontName=")[0];
            // Font name of current span
            const fontName = obj.split("vxmt$%!§§fontName=")[1].split("vxmt$%!§§transform=")[0]
            // Determines if text should be splitted or joined
            const hasEOL = obj.split("vxmt$%!§§hasEOL=")[1] === "true";
            // transform = [x, y, width, height]
            // const transform = obj.split("vxmt$%!§§transform=")[1].split(',').map(Number);
            // dimensions = [transform, width, isVertical]
            const dimensions = obj.split("vxmt$%!§§transform=")[1].split("vxmt$%!§§hasEOL=")[0].split(',').map(Number);
            // Convert pdf coordinates to web coordinates
            let tx = transformPdfCoordinates(pageTransform, dimensions.splice(0, 6))
            // New dimensions after slicing = [width, isVertical]
            /** Rotation angle of current span */
            let angle = Math.atan2(tx[1], tx[0]);
            // isVertical = 1 if font is vertical else 0
            if (dimensions[1] == 1){
                angle += Math.PI / 2;
            }
            lastAngle = angle;
            // Font height of current span
            const fontHeight = Math.hypot(tx[2], tx[3]);
            // transform = [x, y, width, height]
            const transform = [tx[4], tx[5], dimensions[0], fontHeight, angle];

            // Add null character to originalText to be used to mark manual paragraphs
            if (startParagraph || angle !== lastAngle){
                originalText += "\0" 
                // Increase cumulativeCursor to exclude null character from SpanDetails indexes
                cumulativeCursor++;
            }

            // Set startIndex of current span
            const startIndex = cumulativeCursor ;
            // Add current span text to originalText
            originalText += rawText 
            if (hasEOL){
                // Add newline to originalText if span hasEOL == true but don't increase 
                // cumulativeCursor since all newlines will later be removed
                originalText += hasEOL ? "\n" : "";
            }
            // Change cumulativeCursor to the endIndex of this span
            cumulativeCursor += rawText.length

            // Set current span details
            let spanDetail: TSpanDetails = { 
                id: index, 
                firstCharIndex: startIndex, 
                lastCharIndex: cumulativeCursor, 
                // text: cleanedText,
                transform,
                startParagraph,
                fontName,
                charLength: rawText.length
            }
            // Add current span to list of spans
            spanRanges.push(spanDetail);
        });

        // Add current pages text to list of all pages text
        // allPagesTextList.push(pageText);

        // Add current pages span details to list of all pages span details
        // spanMapList.push(spanRanges);
        // spanMapKeysArrayList.push(spanMapKeysArray);

        normalize(originalText)

        // TODO: Store in index of page in pagesSpanRanges
        pagesSpanRanges[pageIndex -1] = spanRanges;

        return {pageIndex, pageDimension, pageText, tempText, spanRanges}
}