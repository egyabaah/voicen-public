import PageManager from "../commons/PageManager";
import TextUtils from "./TextUtils";

/** Alias TxtChunkManager */
/**
 * Page manager specialized for sentence splitting and metadata on TXT pages.
 */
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
    
    /**
     * Splits raw TXT page text into sentence units and stores word count.
     */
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

    /**
     * Releases sentence data associated with this page.
     */
    public cleanUpPage(): void {
        this.setSentences([]);
    }
}