import PageManager from "../commons/PageManager";
import TextUtils from "./TextUtils";

/** Alias TxtChunkManager */
/**
 * Page manager specialized for sentence splitting and metadata on TXT pages.
 */
export default class TxtPageManager extends PageManager{
    // private sentences: string[];

    constructor(pageIndex: number) {
        super([], pageIndex)
    }

    /**
     * Splits raw TXT page text into sentence units and stores word count.
     */
    processText(rawText: string){
        try {
            const splittedSentences = TextUtils.splitTextIntoSentences(rawText);
            this.setWordCount(splittedSentences.wordCount);
            this.setSentences(splittedSentences.sentences);        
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