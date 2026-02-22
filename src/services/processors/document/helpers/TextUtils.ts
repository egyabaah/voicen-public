import { PrefixType } from "./Enums";
import { NonBreakingPrefixes } from "./NonBreakingPrefixes";
import { TSentenceSplitterResult } from "./types";

// TextUtils.js
const TextUtils = {
    /**
     * Splits text into sentence array and returns derived word count.
     */
    splitTextIntoSentences(text: string): TSentenceSplitterResult {
        if (!text) {
            return {sentences: [], wordCount: 0};
        }
        const placeholder = '#§$#$§#SPACE#?§#?§#';
        // console.log(text);


        // Add sentence breaks as needed:

        // Step 1: Replace spaces within parentheses and quotes with a unique placeholder
        // text = text.replace(/([(\["'])([^\)\]"']+?)([)\]"'])/g, (match, open, inner, close) => {
        //     return open + inner.replace(/ /g, placeholder) + close;
        // });
        text.replace(/(["])([^"]+?)\1|(\()([^\)]+?)(\))|(\[)([^\]]+?)(\])/g, (match, open1, inner1, open2, inner2, open3, inner3) => {
            if (open1) {
                return open1 + inner1.replace(/ /g, placeholder) + open1;
                // return open1 + inner1 + open1;
            } else if (open2) {
                return open2 + inner2.replace(/ /g, placeholder) + ')';
            } else if (open3) {
                return open3 + inner3.replace(/ /g, placeholder) + ']';
            }
            return match;
        });
        // Non-period end of sentence markers (?!) followed by sentence starters
        text = text.replace(/([?!]) +(['"(\u00bf\u00A1\p{Initial_Punctuation}]*[\p{Uppercase_Letter}\p{Other_Letter}])/gu, '$1\n$2');
        // Multi-dots followed by sentence starters
        text = text.replace(/(\.[\.]+) +(['"(\u00bf\u00A1\p{Initial_Punctuation}]*[\p{Uppercase_Letter}\p{Other_Letter}])/gu, '$1\n$2');
        // Add breaks for sentences that end with some sort of punctuation inside a quote or parenthetical and are
        // followed by a possible sentence starter punctuation and upper case
        text = text.replace(/([?!\.][\s]*['\)\]\p{Final_Punctuation}]+) +(['"(\u00bf\u00A1\p{Initial_Punctuation}]*[\s]*[\p{Uppercase_Letter}\p{Other_Letter}])/gu, '$1\n$2');
        // Add breaks for sentences that end with some sort of punctuation are followed by a sentence starter punctuation
        // and upper case
        text = text.replace(/([?!\.]) +(['"\(\u00bf\u00A1\p{Initial_Punctuation}]+[\s]*[\p{Uppercase_Letter}\p{Other_Letter}])/gu, '$1\n$2');
        
        // Add breaks for Chinese punctuation (。, ？, ！, ；) followed by non-quote characters
        text = text.replace(/([。？！।؟]+)([^”’」』\)\]\}])/gu, '$1\n$2');

        // // Add breaks when punctuation is inside quotes or brackets
        // text = text.replace(/([。？！। ؟ ][”’」』\)\]\}]) +/gu, '$1\n$2'); 
        



        // Special punctuation cases are covered. Check all remaining periods
        const words = text.split(/ +/gu);
        // console.log(text);
        let resultText = '';

        const numericRegexp = /^([ ]*[\u00bf\u00A1\p{Initial_Punctuation}]*[\s]*[\p{Uppercase_Letter}\p{Other_Letter}0-9])/u;
        const acronymRegexp = /(\.)[\p{Uppercase_Letter}\p{Other_Letter}\-]+$/u
        const ellipsisRegexp = /\.\.\.+/u;




        for (let i = 0; i < words.length - 1; i++) {
            // const match = regex.exec(words[i], '([\\w\\.\\-]*)(['\"\\)\\]\\%\\p{Final_Punctuation}]*)(\\.+)$', 'u');
            const match = /([\w\.\-]*)(['"\)\]%\p{Final_Punctuation}]*)([!?\.]+)$/u.exec(words[i]);

            // if (match) {
            //     const prefix = match[1];
            //     const startingPunct = match[2];

            //     if (this.isPrefixHonorific(prefix, startingPunct)) {
            //         //         // continue;
            //             } else if (acronymRegexp.test(words[i])) {
            //                 // Not breaking - upper case acronym
            //                 // continue;
            //     }
            //     // Add \n to current word if it  meets fits into the description of end of sentence an is not part of escapePrefixes
            //     if (!this.isPrefixHonorific(prefix, startingPunct) && (!words[i].match(regex6) || !this.isNumeric(prefix, startingPunct, words[i + 1]))) {
            //         words[i] += '\n';
            //     }
            // }

            if (match) {
                const prefix = match[1];
                const startingPunct = match[2];



                if (this.isPrefixHonorific(prefix, startingPunct)) {
                    // continue;
                } else if (acronymRegexp.test(words[i])) {
                    // Not breaking - upper case acronym
                    // continue;
                } else if (ellipsisRegexp.test(words[i])) {
                    // continue; // Do not break within ellipses
                } else if (numericRegexp.test(words[i + 1]) && this.isNumeric(prefix, startingPunct, words[i + 1])) {


                    // if (isNumeric(prefix, startingPunct, words[i + 1])) {
                    //     // continue;
                    // }
                } else {
                    words[i] += '\n';
                }
            }
            resultText += words[i] + ' ';
        }

        resultText += words[words.length - 1];

        resultText = resultText.replace(/ +/gu, ' ');
        resultText = resultText.replace(/\n /gu, '\n');
        resultText = resultText.replace(/ \n/gu, '\n');
        resultText = resultText.trim();
        // Re-add spaces to quotes and parentheses.
        resultText = resultText.replaceAll(placeholder, ' ');
        // console.log(resultText.split('\n'))

        // const wordCount = resultText.split(/ +/gu).length;
        const wordCount = this.countWords(resultText);

        const sentences = this.filterSentences(resultText.split('\n'));
        // console.log("SENTENCES: ", sentences)

        return {sentences, wordCount}
    },

    /**
     * Splits given text into array of sentences and returns the array
     * @param text string Text to be splitted to sentences
     * @returns string[] Array of sentences
     */
    splitTextIntoSentencesOldPhones(text: string): string[] {
        // // Must be removed later if text is a member of the class
        // let text = inputText; 
        // Return empty array if list is null
        if (!text || text == "") {
            return [];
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
                if (!this.isPrefixHonorific(prefix, startingPunct) && (!words[i].match(regex6) || !this.isNumeric(prefix, startingPunct, words[i + 1]))) {
                    words[i] += '\n';
                }
            }

            resultText += words[i] + ' ';
        }
        // // Clean up spaces at head and tail of each line as well as any double-spacing
        resultText += words[words.length - 1];
        resultText = resultText.replace(/\n /g, '\n').replace(/ \n/g, '\n').trim();
        // console.log(resultText.split("\n"))

        return resultText.split('\n');
    },
    /**
     * Returns whether token is a known non-breaking honorific prefix.
     */
    isPrefixHonorific(prefix_: string, startingPunct_: string): boolean {
        // TODO: Replace "en" with lang
        if (prefix_ && NonBreakingPrefixes["en"][prefix_] === PrefixType.DEFAULT && !startingPunct_) {
            return true;
        }
        return false;
    },

    /**
     * Returns whether token is a numeric-only non-breaking prefix context.
     */
    isNumeric(prefix_: string, startingPunct_: string, nextWord: string): boolean {
        if (prefix_ && NonBreakingPrefixes["en"][prefix_] === PrefixType.NUMERIC_ONLY && !startingPunct_ && /^[0-9]+$/u.test(nextWord)) {
            return true;
        }
        return false;
    },

    /**
     * Checks if a character is alphabetic.
     */
    isLetter(char: string): boolean {
        return char.toLowerCase() !== char.toUpperCase();
    },

    /**
     * Checks whether a string contains only punctuation/symbol/whitespace.
     */
    isOnlyPunctuation(str: string): boolean {
        return /^[\p{P}\p{S}\s]+$/u.test(str); // Matches only punctuation, symbols, and whitespace
    },

    /**
     * Filters empty or punctuation-only sentences from sentence list.
     */
    filterSentences(sentences: string[]): string[] {
        return sentences.filter(sentence => sentence.trim() && !this.isOnlyPunctuation(sentence.trim()));
    },

    /**
     * Counts words across space-separated and CJK/Thai scripts.
     */
    countWords(text: string) : number {
        let wordCount = 0;
    
        // 1️⃣ Match words in space-separated languages (English, Hindi, etc.)
        // const spaceSeparatedWords = text.match(/[\p{L}\p{N}_]+/gu);
        // if (spaceSeparatedWords) {
        //     wordCount += spaceSeparatedWords.length;
        // }
    
        // // 2️⃣ Match characters in Chinese, Japanese, and Thai (which don't use spaces)
        // const cjkWords = text.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]/gu);
        // if (cjkWords) {
        //     wordCount += cjkWords.length; // Count each character as a separate word (quick hack)
        // }

        // 1️⃣ Single regex to match both space-separated words & non-space languages
        const matches = text.match(/[\p{L}\p{N}_]+|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]/gu);
        
        // 2️⃣ Count valid matches
        if (matches) {
            wordCount = matches.length;
        }
    
        return wordCount;
    }
};

export default TextUtils;
