import lzString from '@/src/services/utils/LZString';

const samples = [
    'Hello, world!',
    'Ünïcödé text with emoji 😀 and 日本語',
    'repeated '.repeat(500),
    'line one\nline two\ttabbed',
];

describe('LZString', () => {
    it.each(samples)('round-trips through compress/decompress: %#', (text) => {
        expect(lzString.decompress(lzString.compress(text))).toBe(text);
    });

    it.each(samples)('round-trips through the URI-safe encoding: %#', (text) => {
        const encoded = lzString.compressToEncodedURIComponent(text);
        expect(encoded).toMatch(/^[A-Za-z0-9+\-$]*$/);
        expect(lzString.decompressFromEncodedURIComponent(encoded)).toBe(text);
    });

    it.each(samples)('round-trips through an ArrayBuffer: %#', (text) => {
        const buffer = lzString.compressToArrayBuffer(text);
        expect(buffer).toBeInstanceOf(ArrayBuffer);
        expect(lzString.decompressFromArrayBuffer(buffer)).toBe(text);
    });

    it('compresses repetitive text to a fraction of its size', () => {
        const text = 'abcd'.repeat(1000);
        expect(lzString.compressToArrayBuffer(text).byteLength).toBeLessThan(text.length / 10);
    });

    it('handles empty and null input', () => {
        expect(lzString.decompress(lzString.compress(''))).toBe('');
        expect(lzString.decompressFromArrayBuffer(lzString.compressToArrayBuffer(''))).toBe('');
        expect(lzString.compress(null as unknown as string)).toBe('');
        expect(lzString.compressToEncodedURIComponent(null as unknown as string)).toBe('');
    });
});
