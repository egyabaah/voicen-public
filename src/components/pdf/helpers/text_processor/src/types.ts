export type TSpanDetails = {
    id: number,
    firstCharIndex: number,
    lastCharIndex: number,
    text: string,
    /** [x, y, width, height] */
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
};

export type TWordMarker = {
    startSpanId: number,
    startSpanOffset: number,
    endSpanId: number,
    endSpanOffset: number,
};

export type TExtractedPageObject ={
    pageIndex: number, 
    pageDimension: PageDimension, 
    pageText: string, 
    tempText: string, 
    spanRanges: TSpanDetails[]
};

export type PageDimension = {
    x: number,
    y: number,
    width: number,
    height: number
}

export type TSentenceRect = { 
    left: string, 
    top: string, 
    width: string, 
    height: string 
}