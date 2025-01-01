export default class PageManager {
    protected sentences: string[];
    protected pageIndex: number;
    protected wordCount: number;

    constructor(sentence: string[], pageIndex: number) {
        this.sentences = sentence;
        this.pageIndex = pageIndex;
        this.wordCount = 0;
    }
    getSentences() : string[] {
        return this.sentences
    }
    setSentences(sentences: string[]) {
        this.sentences = sentences;
    }

    getPageIndex() : number {
        return this.pageIndex
    }

    setPageIndex(pageIndex: number) {
        this.pageIndex = pageIndex;
    }
    getWordCount() : number {
        return this.wordCount;
    }

    setWordCount(wordCount: number) {
        this.wordCount = wordCount;
    }
}