import { TExtractedPageObject, TNormalizeResult, TPageDimension, TPosition, TSentenceMarker, TSpanRect, TSpanDetails, TSentenceSpanRect, TPageSentencesRect, TWordMarker } from "./helpers/text_processor/src/types";

const DEFAULT_PAGE_DIMENSIONS = { x: 0, y: 0, width: 0, height: 0 };
const DEFAULT_PAGE_TEXT = "";
const DEFAULT_PAGE_SENTENCES = [];
const DEFAULT_PAGE_SPAN_RANGE = [];
const DEFAULT_EMPTY_ARRAY = [];
export default class TextProcessor {
    // TODO: Prefill with null and length of number of pages - 1
    pagesSpanRanges: TSpanDetails[][];
    // Array of all pages text
    allPagesText: string[] = [];
    // Array of sentences
    pagesSentences: string[][];
    // TODO: Prefill with null and length of number of pages - 1
    pagesDimensionsArray: TPageDimension[];
    // Array of sentence markers of pages
    pagesSentenceMarkers: TSentenceMarker[][];
    // Array of normalized postions of pages
    pagesPositions : TPosition[][];
    // Array of sentence rects of pages
    pagesSentencesSpanRect : TPageSentencesRect[];

    // Fill with font ascent values
    public static ascentCache = new Map<string, number>();



    // Number of pages
    pagesCount: number;

    public constructor(pagesCount: number) {
        this.pagesCount = pagesCount;
        // Prefill all arrays for all pages
        this.pagesSpanRanges = Array(pagesCount).fill([]);
        this.pagesSentences = Array(pagesCount).fill([]);
        this.pagesDimensionsArray = Array(pagesCount).fill({...DEFAULT_PAGE_DIMENSIONS});
        this.pagesSentenceMarkers = Array(pagesCount).fill([]);
        this.pagesPositions = Array(pagesCount).fill([]);
        this.pagesSentencesSpanRect = Array(pagesCount).fill([]);
    }

    /**
     * Processes text of a page into sentences and spans
     * @param text 
     * @param pageNumber Page number of page (1 indexed)
     * @returns 
     */
    processText(text: string){
        const pageNumber = parseInt(text.split("=vxmt$%!§§pageNumber")[0]);
        const rawText = text.split("=vxmt$%!§§pageNumber")[1];
        const pageIndex = pageNumber - 1;
        const [originalText, normalizedText] = this.extractText(rawText, pageIndex);
        this.pagesSentences[pageIndex] = this.splitTextIntoSentences(normalizedText);
        if (this.pagesSpanRanges[pageIndex].length === 0) {
            // Exit if spanRanges for current page is empty signifying 0 text;
            return;
        }
        this.groupSpansBySentence(pageIndex, normalizedText);
        const sentenceMarkers = this.pagesSentenceMarkers[pageIndex];




        // console.log(sentenceMarkers)
        // for (let i = 0; i < sentenceMarkers.length; i++){
        //     this.createSentenceSpans(sentenceMarkers[i], pageIndex)
        // }
        // console.log(this.pagesSentences)
        this.createAllSentencesRectForAPage(pageIndex, sentenceMarkers)

        const sentenceList = this.pagesSentences[pageIndex];
        // for (let i = 0; i < sentenceList.length; i++) {
        //     let sentence = sentenceList[i];
        //     let sentenceMarker = sentenceMarkers[pageIndex]
        //     // createSentenceSpans(sentenceMarker, i)
        //     // highlightSpans(sentenceMarker.startSpanId, sentenceMarker.startSpanOffset, sentenceMarker.endSpanId, sentenceMarker.endSpanOffset, true )
        //     let wordList = sentence.split(" ")
        //     let currPosition = 0
        //     for (let j = 0; j < wordList.length; j++) {
        //       let word = wordList[j]
        //       let end = currPosition + word.length
        //       // console.log("WORD: ", word)
    
        //       // if (j > 13){
    
        //         // let wordMarker = 
        //         this.highlightWord(pageIndex, i, currPosition, end)
        //         // console.log(wordMarker);
        //         // highlightSpans(wordMarker.startSpanId, wordMarker.startSpanOffset, wordMarker.endSpanId, wordMarker.endSpanOffset)
        //         // const wait = (n) => new Promise((resolve) => setTimeout(resolve, n));
        //         // await wait(500)
        //       // }
        //         currPosition = end + 1
    
        //     }
        //   }
    }

    transformPdfCoordinates(m1: number[], m2: number[]) {
        return [m1[0] * m2[0] + m1[2] * m2[1], m1[1] * m2[0] + m1[3] * m2[1], m1[0] * m2[2] + m1[2] * m2[3], m1[1] * m2[2] + m1[3] * m2[3], m1[0] * m2[4] + m1[2] * m2[5] + m1[4], m1[1] * m2[4] + m1[3] * m2[5] + m1[5]];
    }

    /**
     * Extract important information from raw text
     * @param text string raw text to be processed
     * @param pageIndex page index of current text
     */
    private extractText(text: string, pageIndex: number): TNormalizeResult {
        // Holds non normalized text content of page
        let originalText = "";
        let normalizedText = "";
        /** Keep track of current cursor position in originalText */
        let cumulativeCursor = 0;
        /** Array of spans and their details of a page */
        const spanRanges: TSpanDetails[] = [];
        // const spanMap: Map<number, TSpanDetails> = new Map();
        // const spanMapKeysArray: number[] = [];
        // // Holds all text of a page in string format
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
        if (fontAscentArr.length > 1) {
            for (let i = 0; i < fontAscentArr.length; i += 2) {
                TextProcessor.ascentCache.set(fontAscentArr[i], parseFloat(fontAscentArr[i + 1]))
                console.log(TextProcessor.ascentCache)
            }
        }

        let pageDimension: TPageDimension = { x: pageRect[0], y: pageRect[1], width: pageRect[2], height: pageRect[3] };
        let pageTransform: number[] = [1, 0, 0, -1, -pageRect[0], pageRect[1] + pageRect[3]];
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
            let tx = this.transformPdfCoordinates(pageTransform, dimensions.splice(0, 6))
            // New dimensions after slicing = [width, isVertical]
            /** Rotation angle of current span */
            let angle = Math.atan2(tx[1], tx[0]);
            // isVertical = 1 if font is vertical else 0
            if (dimensions[1] == 1) {
                angle += Math.PI / 2;
            }
            lastAngle = angle;
            // Font height of current span
            const fontHeight = Math.hypot(tx[2], tx[3]);
            // transform = [x, y, width, height]
            const transform = [tx[4], tx[5], dimensions[0], fontHeight, angle];

            // Add null character to originalText to be used to mark manual paragraphs
            if (startParagraph || angle !== lastAngle) {
                originalText += "\0"
                // Increase cumulativeCursor to exclude null character from SpanDetails indexes
                cumulativeCursor++;
            }

            // Set startIndex of current span
            const startIndex = cumulativeCursor;
            // Add current span text to originalText
            originalText += rawText
            if (hasEOL) {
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

        this.pagesSpanRanges[pageIndex] = spanRanges;
        this.pagesDimensionsArray[pageIndex] = pageDimension; 
        // this.

        // normalize(originalText)

        // TODO: Store in index of page in pagesSpanRanges
        // pagesSpanRanges[pageIndex -1] = spanRanges;

        return this.normalize(originalText, pageIndex)
    }

    /**
     * Normalizes raw text using regexp
     * @param text 
     * @param pageIndex 
     * @returns TNormalizeResult
     */
    normalize(text: string, pageIndex: number): TNormalizeResult {
        let NormalizeWithNFKC: string;

        function getNormalizeWithNFKC(): string {
            NormalizeWithNFKC = NormalizeWithNFKC || ` ¨ª¯²-µ¸-º¼-¾Ĳ-ĳĿ-ŀŉſǄ-ǌǱ-ǳʰ-ʸ˘-˝ˠ-ˤʹͺ;΄-΅·ϐ-ϖϰ-ϲϴ-ϵϹևٵ-ٸक़-य़ড়-ঢ়য়ਲ਼ਸ਼ਖ਼-ਜ਼ਫ਼ଡ଼-ଢ଼ำຳໜ-ໝ༌གྷཌྷདྷབྷཛྷཀྵჼᴬ-ᴮᴰ-ᴺᴼ-ᵍᵏ-ᵪᵸᶛ-ᶿẚ-ẛάέήίόύώΆ᾽-῁ΈΉ῍-῏ΐΊ῝-῟ΰΎ῭-`ΌΏ´-῾ - ‑‗․-… ″-‴‶-‷‼‾⁇-⁉⁗ ⁰-ⁱ⁴-₎ₐ-ₜ₨℀-℃℅-ℇ℉-ℓℕ-№ℙ-ℝ℠-™ℤΩℨK-ℭℯ-ℱℳ-ℹ℻-⅀ⅅ-ⅉ⅐-ⅿ↉∬-∭∯-∰〈-〉①-⓪⨌⩴-⩶⫝̸ⱼ-ⱽⵯ⺟⻳⼀-⿕　〶〸-〺゛-゜ゟヿㄱ-ㆎ㆒-㆟㈀-㈞㈠-㉇㉐-㉾㊀-㏿ꚜ-ꚝꝰꟲ-ꟴꟸ-ꟹꭜ-ꭟꭩ豈-嗀塚晴凞-羽蘒諸逸-都飯-舘並-龎ﬀ-ﬆﬓ-ﬗיִײַ-זּטּ-לּמּנּ-סּףּ-פּצּ-ﮱﯓ-ﴽﵐ-ﶏﶒ-ﷇﷰ-﷼︐-︙︰-﹄﹇-﹒﹔-﹦﹨-﹫ﹰ-ﹲﹴﹶ-ﻼ！-ﾾￂ-ￇￊ-ￏￒ-ￗￚ-ￜ￠-￦`;
            return NormalizeWithNFKC;
        }

        const CHARACTERS_TO_NORMALIZE: { [key: string]: string } = {
            "\u2010": "-",
            "\u2018": "'",
            "\u2019": "'",
            "\u201A": "'",
            "\u201B": "'",
            "\u201C": '"',
            "\u201D": '"',
            "\u201E": '"',
            "\u201F": '"',
            "\u00BC": "1/4",
            "\u00BD": "1/2",
            "\u00BE": "3/4"
        };

        const DIACRITICS_EXCEPTION: Set<number> = new Set([
            0x3099, 0x309a, 0x094d, 0x09cd, 0x0a4d, 0x0acd, 0x0b4d, 0x0bcd, 0x0c4d, 0x0ccd,
            0x0d3b, 0x0d3c, 0x0d4d, 0x0dca, 0x0e3a, 0x0eba, 0x0f84, 0x1039, 0x103a, 0x1714,
            0x1734, 0x17d2, 0x1a60, 0x1b44, 0x1baa, 0x1bab, 0x1bf2, 0x1bf3, 0x2d7f, 0xa806,
            0xa82c, 0xa8c4, 0xa953, 0xa9c0, 0xaaf6, 0xabed, 0x0c56, 0x0f71, 0x0f72, 0x0f7a,
            0x0f7b, 0x0f7c, 0x0f7d, 0x0f80, 0x0f74
        ]);

        let DIACRITICS_EXCEPTION_STR: string | undefined;
        // const DIACRITICS_REG_EXP: RegExp = /\p{M}+/gu;
        const DIACRITICS_REG_EXP: RegExp = /(?:[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0898-\u089F\u08CA-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3C\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0CF3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D81-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ACE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA82C\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDE3F\uDEE5\uDEE6]|\uD803[\uDD24-\uDD27\uDEAB\uDEAC\uDEFD-\uDEFF\uDF46-\uDF50\uDF82-\uDF85]|\uD804[\uDC00-\uDC02\uDC38-\uDC46\uDC70\uDC73\uDC74\uDC7F-\uDC82\uDCB0-\uDCBA\uDCC2\uDD00-\uDD02\uDD27-\uDD34\uDD45\uDD46\uDD73\uDD80-\uDD82\uDDB3-\uDDC0\uDDC9-\uDDCC\uDDCE\uDDCF\uDE2C-\uDE37\uDE3E\uDE41\uDEDF-\uDEEA\uDF00-\uDF03\uDF3B\uDF3C\uDF3E-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF57\uDF62\uDF63\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDC35-\uDC46\uDC5E\uDCB0-\uDCC3\uDDAF-\uDDB5\uDDB8-\uDDC0\uDDDC\uDDDD\uDE30-\uDE40\uDEAB-\uDEB7\uDF1D-\uDF2B]|\uD806[\uDC2C-\uDC3A\uDD30-\uDD35\uDD37\uDD38\uDD3B-\uDD3E\uDD40\uDD42\uDD43\uDDD1-\uDDD7\uDDDA-\uDDE0\uDDE4\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE3E\uDE47\uDE51-\uDE5B\uDE8A-\uDE99]|\uD807[\uDC2F-\uDC36\uDC38-\uDC3F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD31-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD45\uDD47\uDD8A-\uDD8E\uDD90\uDD91\uDD93-\uDD97\uDEF3-\uDEF6\uDF00\uDF01\uDF03\uDF34-\uDF3A\uDF3E-\uDF42]|\uD80D[\uDC40\uDC47-\uDC55]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDF4F\uDF51-\uDF87\uDF8F-\uDF92\uDFE4\uDFF0\uDFF1]|\uD82F[\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC8F\uDD30-\uDD36\uDEAE\uDEEC-\uDEEF]|\uD839[\uDCEC-\uDCEF]|\uD83A[\uDCD0-\uDCD6\uDD44-\uDD4A]|\uDB40[\uDD00-\uDDEF])+/gu;
        const SPECIAL_CHARS_REG_EXP: RegExp = /([.*+?^${}()|[\]\\])|(\p{P})|(\s+)|(\p{M})|(\p{L})/gu;
        const NOT_DIACRITIC_FROM_END_REG_EXP: RegExp = /([^\p{M}])\p{M}*$/u;
        const NOT_DIACRITIC_FROM_START_REG_EXP: RegExp = /^\p{M}*([^\p{M}])/u;
        const SYLLABLES_REG_EXP: RegExp = /[\uAC00-\uD7AF\uFA6C\uFACF-\uFAD1\uFAD5-\uFAD7]+/g;
        const SYLLABLES_LENGTHS: Map<string, number> = new Map();
        const FIRST_CHAR_SYLLABLES_REG_EXP: string = "[\\u1100-\\u1112\\ud7a4-\\ud7af\\ud84a\\ud84c\\ud850\\ud854\\ud857\\ud85f]";
        const NFKC_CHARS_TO_NORMALIZE: Map<string, string> = new Map();
        let noSyllablesRegExp: RegExp | null = null;
        let withSyllablesRegExp: RegExp | null = null;
        const syllablePositions: [number, number][] = [];
        let m: RegExpExecArray | null;

        // Syllable detection and length calculation
        while ((m = SYLLABLES_REG_EXP.exec(text)) !== null) {
            let { index } = m;
            for (const char of m[0]) {
                let len = SYLLABLES_LENGTHS.get(char);
                if (!len) {
                    len = char.normalize("NFD").length;
                    SYLLABLES_LENGTHS.set(char, len);
                }
                syllablePositions.push([len, index++]);
            }
        }

        // Set up normalization regex based on syllable detection
        let normalizationRegex: RegExp;
        if (syllablePositions.length === 0 && noSyllablesRegExp) {
            normalizationRegex = noSyllablesRegExp;
        } else if (syllablePositions.length > 0 && withSyllablesRegExp) {
            normalizationRegex = withSyllablesRegExp;
        } else {
            const replace = Object.keys(CHARACTERS_TO_NORMALIZE).join("");
            const toNormalizeWithNFKC = getNormalizeWithNFKC();
            // const CJK = "(?:\\p{Ideographic}|[\u3040-\u30FF])";
            const CJK = "(?:(?:[\u3006\u3007\u3021-\u3029\u3038-\u303A\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFA6D\uFA70-\uFAD9]|\uD81B\uDFE4|[\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDD00-\uDD08]|\uD82C[\uDD70-\uDEFB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF])|[\u3040-\u30FF])";
            const HKDiacritics = "(?:\u3099|\u309A)";
            // const regexp = `([${replace}])|([${toNormalizeWithNFKC}])|(${HKDiacritics}\\n)|(\\p{M}+(?:-\\n)?)|(\\S-\\n)|(${CJK}\\n)|(\\n)`;
            const regexp = `([${replace}])|([${toNormalizeWithNFKC}])|(${HKDiacritics}\\n)|((?:[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0898-\u089F\u08CA-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3C\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0CF3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D81-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ACE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA82C\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDE3F\uDEE5\uDEE6]|\uD803[\uDD24-\uDD27\uDEAB\uDEAC\uDEFD-\uDEFF\uDF46-\uDF50\uDF82-\uDF85]|\uD804[\uDC00-\uDC02\uDC38-\uDC46\uDC70\uDC73\uDC74\uDC7F-\uDC82\uDCB0-\uDCBA\uDCC2\uDD00-\uDD02\uDD27-\uDD34\uDD45\uDD46\uDD73\uDD80-\uDD82\uDDB3-\uDDC0\uDDC9-\uDDCC\uDDCE\uDDCF\uDE2C-\uDE37\uDE3E\uDE41\uDEDF-\uDEEA\uDF00-\uDF03\uDF3B\uDF3C\uDF3E-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF57\uDF62\uDF63\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDC35-\uDC46\uDC5E\uDCB0-\uDCC3\uDDAF-\uDDB5\uDDB8-\uDDC0\uDDDC\uDDDD\uDE30-\uDE40\uDEAB-\uDEB7\uDF1D-\uDF2B]|\uD806[\uDC2C-\uDC3A\uDD30-\uDD35\uDD37\uDD38\uDD3B-\uDD3E\uDD40\uDD42\uDD43\uDDD1-\uDDD7\uDDDA-\uDDE0\uDDE4\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE3E\uDE47\uDE51-\uDE5B\uDE8A-\uDE99]|\uD807[\uDC2F-\uDC36\uDC38-\uDC3F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD31-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD45\uDD47\uDD8A-\uDD8E\uDD90\uDD91\uDD93-\uDD97\uDEF3-\uDEF6\uDF00\uDF01\uDF03\uDF34-\uDF3A\uDF3E-\uDF42]|\uD80D[\uDC40\uDC47-\uDC55]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDF4F\uDF51-\uDF87\uDF8F-\uDF92\uDFE4\uDFF0\uDFF1]|\uD82F[\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC8F\uDD30-\uDD36\uDEAE\uDEEC-\uDEEF]|\uD839[\uDCEC-\uDCEF]|\uD83A[\uDCD0-\uDCD6\uDD44-\uDD4A]|\uDB40[\uDD00-\uDDEF])+(?:\x2D\n)?)|((?:[\0-\x08\x0E-\x1F!-\x9F\xA1-\u167F\u1681-\u1FFF\u200B-\u2027\u202A-\u202E\u2030-\u205E\u2060-\u2FFF\u3001-\uD7FF\uE000-\uFEFE\uFF00-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])\x2D\n)|((?:(?:[\u3006\u3007\u3021-\u3029\u3038-\u303A\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFA6D\uFA70-\uFAD9]|\uD81B\uDFE4|[\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDD00-\uDD08]|\uD82C[\uDD70-\uDEFB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF])|[\u3040-\u30FF])\n)|(\n)`;
            if (syllablePositions.length === 0) {
                normalizationRegex = noSyllablesRegExp = new RegExp(regexp + "|(\\u0000)", "gum");
            } else {
                normalizationRegex = withSyllablesRegExp = new RegExp(regexp + `|(${FIRST_CHAR_SYLLABLES_REG_EXP})`, "gum");
            }
        }

        // Diacritics detection
        const rawDiacriticsPositions: [number, number][] = [];
        while ((m = DIACRITICS_REG_EXP.exec(text)) !== null) {
            rawDiacriticsPositions.push([m[0].length, m.index]);
        }

        // Normalize text and track positions
        let normalized = text.normalize("NFD");
        const positions: TPosition[] = [[0, 0]];
        const replacements: { index: number, count: number }[] = [];
        let rawDiacriticsIndex: number = 0;
        let syllableIndex: number = 0;
        let shift: number = 0;
        let shiftOrigin: number = 0;
        let eol = 0;
        let hasDiacritics = false;

        // Replace matches based on normalization regex
        normalized = normalized.replace(normalizationRegex, (match, p1, p2, p3, p4, p5, p6, p7, p8, i) => {
            i -= shiftOrigin;
            if (p1) {
                const replacement = CHARACTERS_TO_NORMALIZE[p1];
                const jj = replacement.length;
                for (let j = 1; j < jj; j++) {
                    positions.push([i - shift + j, shift - j]);
                }
                shift -= jj - 1;
                return replacement;
            }
            if (p2) {
                let replacement: string | undefined = NFKC_CHARS_TO_NORMALIZE.get(p2);
                if (!replacement) {
                    replacement = p2.normalize("NFKC");
                    NFKC_CHARS_TO_NORMALIZE.set(p2, replacement!!);
                }
                const jj = replacement!!.length;
                for (let j = 1; j < jj; j++) {
                    positions.push([i - shift + j, shift - j]);
                }
                shift -= jj - 1;
                return replacement;
            }
            if (p3) {
                hasDiacritics = true;
                if (i + eol === rawDiacriticsPositions[rawDiacriticsIndex]?.[1]) {
                    ++rawDiacriticsIndex;
                } else {
                    positions.push([i - 1 - shift + 1, shift - 1]);
                    shift -= 1;
                    shiftOrigin += 1;
                }
                positions.push([i - shift + 1, shift]);
                shiftOrigin += 1;
                eol += 1;
                return p3.charAt(0);
            }
            if (p4) {
                const hasTrailingDashEOL = p4.endsWith("\n");
                const len = hasTrailingDashEOL ? p4.length - 2 : p4.length;
                hasDiacritics = true;
                let jj = len;
                if (i + eol === rawDiacriticsPositions[rawDiacriticsIndex]?.[1]) {
                    jj -= rawDiacriticsPositions[rawDiacriticsIndex][0];
                    ++rawDiacriticsIndex;
                }
                for (let j = 1; j <= jj; j++) {
                    positions.push([i - 1 - shift + j, shift - j]);
                }
                shift -= jj;
                shiftOrigin += jj;
                if (hasTrailingDashEOL) {
                    i += len - 1;
                    positions.push([i - shift + 1, 1 + shift]);
                    shift += 1;
                    shiftOrigin += 1;
                    eol += 1;
                    return p4.slice(0, len);
                }
                return p4;
            }
            if (p5) {
                const len = p5.length - 2;
                positions.push([i - shift + len, 1 + shift]);
                shift += 1;
                shiftOrigin += 1;
                eol += 1;
                return p5.slice(0, -2);
            }
            if (p6) {
                const len = p6.length - 1;
                positions.push([i - shift + len, shift]);
                shiftOrigin += 1;
                eol += 1;
                return p6.slice(0, -1);
            }
            if (p7) {
                positions.push([i - shift + 1, shift - 1]);
                shift -= 1;
                shiftOrigin += 1;
                eol += 1;
                return " ";
            }
            if (i + eol === syllablePositions[syllableIndex]?.[1]) {
                const newCharLen = syllablePositions[syllableIndex][0] - 1;
                ++syllableIndex;
                for (let j = 1; j <= newCharLen; j++) {
                    positions.push([i - (shift - j), shift - j]);
                }
                shift -= newCharLen;
                shiftOrigin += newCharLen;
            }
            return p8;
        });

        // Final position adjustment
        positions.push([normalized.length, shift]);

        this.pagesPositions[pageIndex] = positions;

        normalized = normalized.replaceAll("\0", "\n");
        let originalText = text.replaceAll("\n", "")
        // Output debug information (optional)
        // console.log(normalized);
        // console.log(positions);
        // console.log(hasDiacritics);
        // console.log(replacements);
        return [originalText, normalized]
    }

    getOriginalIndex(normalizedIndex: number, pageIndex: number) {
        const positions = this.pagesPositions[pageIndex]
        if (positions.length < 1) {
            return normalizedIndex;
        }
        let left = 0, right = positions.length - 1;
        // console.log(positions)


        while (left <= right) {
            const mid = (left + right) >> 1;
            if (positions[mid][0] <= normalizedIndex) left = mid + 1;
            else right = mid - 1;
        }
        // console.log(positions)
        return normalizedIndex + positions[right][1];
    }

    /**
     * Splits given text into array of sentences and returns the array
     * @param text string Text to be splitted to sentences
     * @returns string[] Array of sentences
     */
    splitTextIntoSentences(text: string): string[] {
        // // Must be removed later if text is a member of the class
        // let text = inputText; 
        // Return empty array if list is null
        if (!text || text == "") {
            return [];
        }

        // Check if sentence breaker eg: ., ?, ! is preceded by an abbreviation.
        function isPrefixHonorific(prefix: string, startingPunct: string): boolean {
            const escapePrefixes: { [key: string]: { [key: string]: number } } = {
                "en": {
                    "mr": 1, "mrs": 1, "ms": 1, "dr": 1, "prof": 1, "gen": 1, "maj": 1, "sgt": 1, "capt": 1, "lt": 1
                }
            };
            // let shouldBreak = prefix != null && prefix != "" && escapePrefixes.en[prefix] === 1 && !startingPunct;
            return prefix != null && prefix != "" && escapePrefixes.en[prefix.toLowerCase()] === 1 && !startingPunct;
        }
        
        function isNumeric(prefix: string, nextWord: string): boolean {
            return /^\s*[0-9]+/.test(nextWord);
        }
        // console.log(`TEXT: ${text}`)
    
        // Non-period end of sentence markers (?!) followed by sentence starters
        const regex1 = /([?!]) +(["'(\[¿¡]*[A-Z])/g;
        // Multi-dots followed by sentence starters
        const regex2 = /(\.\.+) +(["'(\[¿¡]*[A-Z])/g;
        // Add breaks for sentences that end with some sort of punctuation inside a quote or parenthetical and are followed by a possible sentence starter punctuation and upper case
        const regex3 = /([?!\.]\s*['")\]%]+) +(["'(\[¿¡]*\s*[A-Z])/g;
        // Add breaks for sentences that end with some sort of punctuation are followed by a sentence starter punctuation and upper case
        const regex4 = /([?!\.]) +(["'\[¿¡]+[\s]*[A-Z])/g;
        const regex5 = /^([\w.\-]*)(['"%)\]\xBB\u2019\u201D\u203A\u2E03\u2E05\u2E0A\u2E0D\u2E1D\u2E21]*)(\.+)$/;
        const regex6 = /(.)[A-Z-]+(.+)$/;
    
        // Add sentence breaks as needed using regular expressions:
        text = text
            .replace(regex1, '$1\n$2')
            .replace(regex2, '$1\n$2')
            .replace(regex3, '$1\n$2')
            .replace(regex4, '$1\n$2');
    
        const words = text.split(' ');
        let resultText = '';
    
        for (let i = 0; i < words.length - 1; i++) {
            const match = words[i].match(regex5);
    
            if (match) {
                const prefix = match[1];
                const startingPunct = match[2];
                // Add \n to current word if it  meets fits into the description of end of sentence an is not part of escapePrefixes
                if (!isPrefixHonorific(prefix, startingPunct) && (!words[i].match(regex6) || !isNumeric(prefix, words[i + 1]))) {
                    words[i] += '\n';
                }
            }
    
            resultText += words[i] + ' ';
        }
        // // Clean up spaces at head and tail of each line as well as any double-spacing
        resultText += words[words.length - 1];
        resultText = resultText.replace(/\n /g, '\n').replace(/ \n/g, '\n').trim();
        console.log(resultText.split("\n"))
    
        return resultText.split('\n');
    }

    /**
     * Groups spans in a given page according to sentences in that page
     * @param pageIndex - Index of current page
     * @param pageText - String text of current page to be using for indexing
     * @returns TSentenceMarker[] - List of sentence markers of current page
     */
    groupSpansBySentence(pageIndex: number, pageText: string) {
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
    
        // console.log(`SENTENCE: ${sentenceList}`)
        const spanRanges = this.pagesSpanRanges[pageIndex]; 
    
        this.pagesSentences[pageIndex].forEach((sentence, i) => {
            // Index of start of sentence in normalizedText
            const startIndex0 = pageText.indexOf(sentence, curr);
            // Index of end of sentence in normalizedText
            const endIndex0 = startIndex0 + sentence.length;
            // Index of start of sentence in originalText
            const startIndex = this.getOriginalIndex(startIndex0, pageIndex);
            const endIndex = this.getOriginalIndex(endIndex0, pageIndex);
            curr = endIndex0;
    
            // Gets index of start and end spans of current sentence
            const startSpanIndex = this.binarySearchSpanIndex(spanRanges, startIndex, lastKeyIndex, true);
            const endSpanIndex = this.binarySearchSpanIndex(spanRanges, endIndex, startSpanIndex, false);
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
                endIndex,
                normalizedStartIndex: startIndex0
            }
            console.log(sentenceMarker)
    
    
            //
            sentenceMarkers.push(sentenceMarker);
            // pageSentenceMarkers.push(sentenceMarker);
    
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
        this.pagesSentenceMarkers[pageIndex] = sentenceMarkers;
        console.log(this.pagesSentenceMarkers[pageIndex])
        // return sentenceMarkers;
        // }
    }

    /**
     * Searches for index of a span in ranges, in which target(index of text) can be 
     * found using binary search algorithm.
     * @param ranges - Array of SpanDetails to be searched
     * @param target - Beginning/Ending Index of text whose spans is being searched for
     * @param startKeyIndex - Initial Lower bound for binary search
     * @param isStart - Determines if target is the beginning or end index of text
     * @param endKeyIndex - Initial Upper bound for binary search
     * @returns - Index of span or -1 if text span is not found
     */
    binarySearchSpanIndex(ranges: TSpanDetails[], target: number, startKeyIndex: number, isStart: boolean = true, endKeyIndex: number | null = null): number {
        let low = startKeyIndex;
        let high = endKeyIndex !== null ? endKeyIndex : ranges.length - 1;
        let endOffset = isStart ? 1 : 0;
    
        while (low <= high) {
        const mid: number = Math.floor((low + high) / 2);
        const range = ranges[mid];
    
        if (target >= range.firstCharIndex && target <= range.lastCharIndex - endOffset) {
            return mid;
        } else if (target < range.firstCharIndex) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
        }
    
        return -1; // Return -1 if the target is not found
    }

    createSentenceSpans(sentenceMarker: TSentenceMarker, pageIndex: number) : TSentenceSpanRect {
        const { startSpanId, endSpanId, startSpanOffset, endSpanOffset } = sentenceMarker;
        const pageWidth = this.pagesDimensionsArray[pageIndex].width
        const pageHeight = this.pagesDimensionsArray[pageIndex].height
        const sentenceRects : TSentenceSpanRect = [] 
        // const textLayer = document.querySelector(".page .textLayer") as HTMLElement;
        // const highlightLayer = textLayer.querySelector(".highlightLayer") as HTMLElement;
    
        // if (!highlightLayer) {
        //     console.error("Highlight layer not found.");
        //     return;
        // }
        const spanRanges = this.pagesSpanRanges[pageIndex]
    
        for (let i = startSpanId; i <= endSpanId; i++) {
            const span = spanRanges[i];
            const { transform: tm, charLength, fontName } = span;
            const charWidth = tm[2] / charLength;
    
            let x: number, left: string, y: number, top: string, widthInPixels: number, width:  string, heightInPixels: number, height: string;
            let addedHeight = 0.2;
    
            // Angle of span rotation
            let angle = tm[4]
    
            if (startSpanId === endSpanId) {
                // Entire sentence is within a single span
                ({ x, width: widthInPixels } = calculateSingleSpan(charWidth, tm, startSpanOffset, endSpanOffset));
            } else if (i === startSpanId) {
                // Starting span of the sentence
                ({ x, width: widthInPixels } = calculateSpanStart(charWidth, tm, startSpanOffset));
            } else if (i === endSpanId) {
                // Ending span of the sentence
                ({ x, width: widthInPixels } = calculateSpanEnd(charWidth, tm, endSpanOffset));
            } else {
                // Middle spans of the sentence
                x = tm[0];
                widthInPixels = tm[2];
                addedHeight = 0;
            }
    
            y = calculateY(tm, fontName, angle);
            heightInPixels = calculateHeight(tm, fontName);
            // Check x
            if (angle !== 0){
                const fontAscentHeight = TextProcessor.ascentCache.get(fontName) || 0 * tm[3];
                x = x + fontAscentHeight * Math.sin(angle);
            }
    
            // Convert values to percentages
            left = convertToPercentage(x, pageWidth);
            top = convertToPercentage(y - addedHeight, pageHeight);
            width = convertToPercentage(widthInPixels, pageWidth);
            height = convertToPercentage(heightInPixels, pageHeight);
    
            // 
            // const rect = { left: x, top: y, width, height };
            sentenceRects.push({ left, top, width, height, angle });
            // highlightSentence(rect, highlightLayer, false, id);
        }
        console.log(sentenceRects)
        return sentenceRects;
    }

    /**
     * Creates rects of all sentences for a given page.
     * @param pageIndex 
     * @param sentenceMarkers Sentence markers of given page
     */
    createAllSentencesRectForAPage(pageIndex: number, sentenceMarkers: TSentenceMarker[]){
        const sentencesSpanRect: TPageSentencesRect = [];
        for (let i = 0; i < sentenceMarkers.length; i++){
            sentencesSpanRect.push(this.createSentenceSpans(sentenceMarkers[i], pageIndex));
        }
        this.pagesSentencesSpanRect[pageIndex] = sentencesSpanRect;
        console.log(this.pagesSentencesSpanRect[0])
    }

    highlightWord(pageIndex: number, sentenceIndex: number, start: number, end: number){
        const sentenceMarker = this.pagesSentenceMarkers[pageIndex][sentenceIndex];
        const PageSpanRanges = this.pagesSpanRanges[pageIndex];
        console.log(sentenceMarker)
        // const cursor = 0
        const wordMarker = this.getWordMarker(start, end, pageIndex, sentenceMarker, PageSpanRanges);
        console.log(wordMarker)
        return wordMarker;
    }

    getWordMarker(start: number, end: number, pageIndex: number, sentenceMarker : TSentenceMarker, spanRanges: TSpanDetails[]): TWordMarker {
        // Replace with state management
        // const pageText = allPagesTextList[pageIndex];
        // const sentenceMarker = sentenceMarkerMap.get(sentenceIndex);
        // const spanMap = spanMapList[pageIndex];
    
        // const sentenceMarker = sentenceMarkers[sentenceIndex];
    
    
        const sentenceStartSpanId = sentenceMarker.startSpanId
        const sentenceEndSpanId = sentenceMarker.endSpanId
        // const sentenceStartIndex = sentenceMarker.startIndex;
        // const sentenceEndIndex = sentenceMarker.endIndex;
        const normalizedSentenceStartIndex = sentenceMarker.normalizedStartIndex;
        // New Changes 4
        const wordStartIndex = start + normalizedSentenceStartIndex;
        const wordEndIndex = end + normalizedSentenceStartIndex;
    
    
        const startIndex0 = this.getOriginalIndex(wordStartIndex, pageIndex);
        const endIndex0 = this.getOriginalIndex(wordEndIndex, pageIndex);
        const startSpanIndex = this.binarySearchSpanIndex(spanRanges, startIndex0, sentenceStartSpanId, true, sentenceEndSpanId);
        const endSpanIndex = this.binarySearchSpanIndex(spanRanges, endIndex0, startSpanIndex, false, sentenceEndSpanId);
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


}


// spanHelpers.ts
export function calculateSingleSpan(charWidth: number, tm: number[], startOffset: number, endOffset: number) {
    const startOffsetWidth = charWidth * startOffset;
    const x = startOffsetWidth + tm[0];

    const endOffsetWidth = charWidth * endOffset;
    const width = endOffsetWidth - startOffsetWidth;
    
    return { x, width };
}

export function calculateSpanStart(charWidth: number, tm: number[], startOffset: number) {
    const offsetWidth = charWidth * startOffset;
    const x = offsetWidth + tm[0];
    const width = tm[2] - offsetWidth;
    
    return { x, width };
}

export function calculateSpanEnd(charWidth: number, tm: number[], endOffset: number) {
    const offsetWidth = charWidth * endOffset;
    const x = tm[0];
    const width = offsetWidth;

    return { x, width };
}

export function calculateY(tm: number[], fontName: string, angle: number) {
    const fontAscent = TextProcessor.ascentCache.get(fontName) || 0;
    const fontAscentHeight = fontAscent * tm[3];
    if (angle){
        return tm[1] - fontAscentHeight * Math.cos(angle);
    }
    return tm[1] - fontAscentHeight;
}

export function calculateHeight(tm: number[], fontName: string) {
    const fontAscent = TextProcessor.ascentCache.get(fontName) || 0;
    return tm[3] + fontAscent;
}

export function convertToPercentage(value: number, reference: number) {
    return ((value / reference) * 100).toFixed(2) + "%";
}