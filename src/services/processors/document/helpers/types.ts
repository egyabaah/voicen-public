export type TSpanDetails = {
    id: number,
    firstCharIndex: number,
    lastCharIndex: number,
    // text: string,
    /** [x, y, width, height, angle] */
    transform: number[],
    startParagraph: boolean,
    fontName: string,
    charLength: number,

};

export type TSentenceMarker = {
    startSpanId: number,
    startSpanOffset: number,
    endSpanId: number,
    endSpanOffset: number,
    startIndex: number,
    endIndex: number,
    normalizedStartIndex: number
};

export type TWordMarker = {
    startSpanId: number,
    startSpanOffset: number,
    endSpanId: number,
    endSpanOffset: number,
};

export type TExtractedPageObject1 ={
    pageIndex: number, 
    pageDimension: TPageDimension, 
    pageText: string, 
    tempText: string, 
    spanRanges: TSpanDetails[]
};
export type TExtractedPageObject ={
    // pageIndex: number, 
    // pageDimension: TPageDimension, 
    // pageText: string, 
    originalText: string, 
    // spanRanges: TSpanDetails[]
};

export type TPageDimension = {
    x: number,
    y: number,
    width: number,
    height: number
}

export type TSpanRect = { 
    left: string, 
    top: string, 
    width: string, 
    height: string,
    angle: number
}

export type TPosition = [number, number];

export type TNormalizeResult = [originalText: string, normalizedText: string]


export type TSentenceSpanRect = TSpanRect[];

export type TPageSentencesRect = TSentenceSpanRect[];

export type TSentenceSplitterResult = {
    sentences: string[],
    wordCount: number
}