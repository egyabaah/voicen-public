// TODO: Implement a queue to keep track of extracted text pages so they can be removed using FIFO to save memory, NB: New etries must always be removed from queue before readding. The queue will keep track of indexes of extracted text which is not = to null; MAX queue length is 5

import { tempSentenceEnd, ttsSymbols } from "./constants";
import { PageDimension, TExtractedPageObject, TSpanDetails } from "./types";

// // Stores text like pageText but includes my inserted custom breaks
// let tempText = ""


// TODO: Prefill with null and length of number of pages - 1
const pagesSpanRanges : TSpanDetails[][] = []


export default function extractText(text: string, pageIndex: number) : TExtractedPageObject {
        // Array of spans and their details of a page 
        const spanRanges: TSpanDetails[] = [];
        // const spanMap: Map<number, TSpanDetails> = new Map();
        // const spanMapKeysArray: number[] = [];
        // Holds all text of a page in string format
        let pageText = "";
        // Stores text like pageText but includes my inserted custom breaks
        let tempText = ""
        let pageContents = text.split("=vxmt$%!§§pageRect");
        // console.log(pageContents)
        // Holds the rect of page [x, y, width, height]
        let pageRect = pageContents[0].split(',').map(Number);
        let pageWidth = pageRect[2];
        let pageHeight = pageRect[3];
        let pageDimension : PageDimension = {x: pageRect[0], y: pageRect[1], width: pageRect[2], height: pageRect[3]}
        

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
            const hasEOL = obj.split("vxmt$%!§§fontName=")[1].split("vxmt$%!§§transform=")[0] === "true";
            // Font name of current span
            const fontName = obj.split("vxmt$%!§§fontName=")[1].split("vxmt$%!§§transform=")[0]
            // transform = [x, y, width, height]
            const transform = obj.split("vxmt$%!§§transform=")[1].split(',').map(Number);

            let isSpaceAdded = false;

            let cleanedText = rawText;

            // Add words seperated by hyphens because they couldn't fit on a single line
            if (rawText.endsWith("-")) {
                cleanedText = rawText.slice(0, -1);
            }
            // Add words seperated by different spans because of formatting or apostrophe they couldn't fit in a single span
            // TODO: Fix the regex matcher
            else if (rawText.startsWith("’") || rawText.match(ttsSymbols)) {
                pageText = pageText.slice(0, -1);
                tempText = tempText.slice(0, -1);

            }
            // Add space between all other spans that don't meet the above conditions and don't begin with a space
            if (!rawText.endsWith(" ") && !rawText.endsWith("’") && !rawText.match(/\s+$/) && !rawText.endsWith("-")) {
                cleanedText += " ";
                isSpaceAdded = true;
            }

            // Remove all characters that will be ignored by tts and compute offset
            const ttsSymbolsMatch = cleanedText.match(ttsSymbols);
            const symOffset = ttsSymbolsMatch?.index ?? 0;
            const startIndex = pageText.length + symOffset;

            // Add text of current span to all texts of current page
            pageText += cleanedText;
            // TODO: Add regex to check whether first letter not character is uppercase of not before starting a new paragraph
            // Change startParagraph to false if condition is not matched
            tempText += (startParagraph? tempSentenceEnd : "") + cleanedText;
            // spanMap.set(startIndex, new SpanDetails(index, pageText.length, startIndex - symOffset, cleanedText));
            // spanMapKeysArray.push(startIndex);
            // Add span and it's details to current page's SpanDetails array
            // spanRanges.push(new SpanDetails(index, pageText.length, startIndex - symOffset, cleanedText));
            let spanDetail: TSpanDetails = { 
                id: index, 
                firstCharIndex: startIndex - symOffset, 
                lastCharIndex: pageText.length, 
                text: cleanedText,
                transform,
                startParagraph,
                fontName,
                charLength: rawText.length
            }
            spanRanges.push(spanDetail);
        });

        // Add current pages text to list of all pages text
        // allPagesTextList.push(pageText);

        // Add current pages span details to list of all pages span details
        // spanMapList.push(spanRanges);
        // spanMapKeysArrayList.push(spanMapKeysArray);

        // TODO: Store in index of page in pagesSpanRanges
        pagesSpanRanges[pageIndex -1] = spanRanges;

        return {pageIndex, pageDimension, pageText, tempText, spanRanges}
}