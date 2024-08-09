import { ascentCache } from "../text_processor/src/constants";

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
    const fontAscent = ascentCache.get(fontName) || 0;
    const fontAscentHeight = fontAscent * tm[3];
    if (angle){
        return tm[1] - fontAscentHeight * Math.cos(angle);
    }
    return tm[1] - fontAscentHeight;
}

export function calculateHeight(tm: number[], fontName: string) {
    const fontAscent = ascentCache.get(fontName) || 0;
    return tm[3] + fontAscent;
}

export function convertToPercentage(value: number, reference: number) {
    return ((value / reference) * 100).toFixed(2) + "%";
}