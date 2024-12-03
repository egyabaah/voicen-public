export default class PageManager {
    protected sentences: string[];
    protected pageIndex: number;
    constructor(sentence: string[], pageIndex: number) {
        this.sentences = sentence;
        this.pageIndex = pageIndex;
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
}