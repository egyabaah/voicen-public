import PageManager from "../commons/PageManager";
import TextUtils from "./TextUtils";

/** Alias TxtChunkManager */
export default class TxtPageManager extends PageManager{
    // private sentences: string[];

    constructor(pageIndex: number) {
        // this.sentences = [];
        super([], pageIndex)
    }

    // Getter and Setter for sentences
    // public getSentences(): string[] {
    //     return this.sentences;
    // }

    // public setSentences(sentences: string[]): void {
    //     this.sentences = sentences;
    // }
    
    processText(rawText: string){
        try {
            // this.rawText = rawText;
            const splittedSentences = TextUtils.splitTextIntoSentences(rawText);
            this.setWordCount(splittedSentences.wordCount);
            this.setSentences(splittedSentences.sentences);        
            // this.setSentences(TextUtils.splitTextIntoSentences(rawText));
        } catch(e) {
            throw(`TXTPMPCT01: Failed to process page: ${e}`);
        }
    }

    public cleanUpPage(): void {
        this.setSentences([]);
    }
}