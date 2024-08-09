/**
 * Splits given text into array of sentences and returns the array
 * @param text string Text to be splitted to sentences
 * @returns string[] Array of sentences
 */
export default function splitTextIntoSentences(inputText: string): string[] {
    // Must be removed later if text is a member of the class
    let text = inputText; 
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
            if (!isPrefixHonorific(prefix, startingPunct) && (!words[i].match(regex6) || !isNumeric(prefix, words[i + 1]))) {
                words[i] += '\n';
            }
        }

        resultText += words[i] + ' ';
    }
    // // Clean up spaces at head and tail of each line as well as any double-spacing
    resultText += words[words.length - 1];
    resultText = resultText.replace(/\n /g, '\n').replace(/ \n/g, '\n').trim();
    console.log(resultText.split("\n"))

    return resultText.split('\n');
}

// Check if sentence breaker eg: ., ?, ! is preceded by an abbreviation.
function isPrefixHonorific(prefix: string, startingPunct: string): boolean {
    const escapePrefixes: { [key: string]: { [key: string]: number } } = {
        "en": {
            "mr": 1, "mrs": 1, "ms": 1, "dr": 1, "prof": 1, "gen": 1, "maj": 1, "sgt": 1, "capt": 1, "lt": 1
        }
    };
    // let shouldBreak = prefix != null && prefix != "" && escapePrefixes.en[prefix] === 1 && !startingPunct;
    return prefix != null && prefix != "" && escapePrefixes.en[prefix.toLowerCase()] === 1 && !startingPunct;
}

function isNumeric(prefix: string, nextWord: string): boolean {
    return /^\s*[0-9]+/.test(nextWord);
}

// const sentenceMarkerMap: Map<number, SentenceMarker> = new Map();

// function updateSentenceMarkerMap(key: number, value: SentenceMarker) {
//     sentenceMarkerMap.set(key, value);
// }