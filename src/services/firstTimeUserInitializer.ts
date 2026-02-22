import BookService from "@/src/data/wmdb/services/BookService";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import FileService from "./io/FileService";
import { PDFDocument, StandardFonts, rgb } from "@cantoo/pdf-lib";
import * as RNFS from "@dr.pogodin/react-native-fs";
import { createDefaultBook } from "../components/utils/bookUtils";
import { SupportedMimeTypes } from "../types/mimeTypes";

const SAMPLE_BOOK_CONTENT = `VOICEN AI - GETTING STARTED GUIDE

Welcome! Here's how to use Voicen AI

Hi there! Welcome to Voicen AI! 👋

We're excited you're here. This guide will help you get the most out of the app.

WHAT IS VOICEN AI?

Voicen AI is your personal text-to-speech companion. Convert documents, PDFs, and text into natural-sounding audio so you can listen while working, learning, or relaxing.

YOUR FIRST STEPS

1. ADDING YOUR FIRST DOCUMENT

Tap the [+] or "Add" button to:
    • Upload a PDF or text file
    • Scan a document with your camera
    • Paste text 
    • Import from storage

2. PLAYING BACK AUDIO
    Once uploaded, tap any document to start listening:
    • Press the play button to start
    • Control playback with pause/resume
    • Change by pressing on Voice button below
    • Adjust speed and pitch using the Speed button below

PRO TIPS FOR BETTER EXPERIENCE

SPEED ADJUSTMENT
    • Start at 1.0x (normal) speed
    • For learning: try 0.75x - 0.9x
    • For efficiency: try 1.25x - 3x
    • Find your comfortable pace!

VOICE PREFERENCES
    • Different languages have different voices
    • Adjust pitch to find your preference
    • Experiment to find what you like
    • Consistent settings improve comprehension

SCANNING BEST PRACTICES
    • Good lighting = better quality
    • Keep camera steady
    • Use clean, clear documents
    • Flat surfaces work best
    • Check text preview before converting

READY TO GET STARTED?

Now you're ready to:

1. Add your first document (tap the + button)

2. Play it back and enjoy!

3. Explore settings to customize

Remember: experiment with voice, speed and pitch to find what works best for you!

You can also change theme and language in settings by clicking on the avatar on the top right of Home screen.

Happy listening! 🎧

THANK YOU FOR USING VOICEN AI!

We're constantly improving based on your feedback.

Enjoy your personalized audio experience!`;

const SAMPLE_TITLE = "Getting Started Guide";

/**
 * Wraps a line into chunks constrained by a maximum character count.
 */
function wrapLine(line: string, maxChars = 90): string[] {
    if (line.length <= maxChars) return [line];
    const words = line.split(" ");
    const lines: string[] = [];
    let current = "";
    for (const word of words) {
        if ((current + (current ? " " : "") + word).length > maxChars) {
            lines.push(current);
            current = word;
        } else {
            current = current ? `${current} ${word}` : word;
        }
    }
    if (current) lines.push(current);
    return lines;
}

/**
 * Generates a local sample PDF guide and returns file metadata.
 */
async function createSamplePdf(fileName: string) {
    const filesDir = await FileService.ensureFilesDirectoryExists();
    const filePath = `${filesDir}${fileName}.pdf`;

    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontSize = 12;
    const lineHeight = 16;
    const margin = 40;
    let { width, height } = page.getSize();
    let y = height - margin;

    const allLines = SAMPLE_BOOK_CONTENT.split("\n").flatMap(line => wrapLine(line, 90));

    let currentPage = page;
    for (const line of allLines) {
        if (y < margin) {
            currentPage = pdfDoc.addPage();
            ({ width, height } = currentPage.getSize());
            y = height - margin;
        }
        currentPage.drawText(line, {
            x: margin,
            y,
            size: fontSize,
            font,
            color: rgb(0, 0, 0),
            lineHeight,
        });
        y -= lineHeight;
    }

    const pdfBase64 = await pdfDoc.saveAsBase64({ dataUri: false });
    await RNFS.writeFile(filePath, pdfBase64, "base64");
    const stat = await RNFS.stat(filePath);

    return {
        path: filePath,
        name: `${fileName}.pdf`,
        size: stat.size,
        mimeType: SupportedMimeTypes.PDF,
    };
}

/**
 * Generates a local sample TXT guide and returns file metadata.
 */
async function createSampleTxt(fileName: string) {
    const result = await FileService.saveTextInputAsFile(SAMPLE_BOOK_CONTENT, fileName);
    return result;
}

/**
 * Creates a sample "Getting Started" guide book for new users
 * @param format Choose "txt" (default) or "pdf" for the sample guide.
 */
export async function initializeSampleBookForNewUser(
    format: "txt" | "pdf" = "pdf",
    enqueueUpload?: (fileId: string) => Promise<void>
): Promise<void> {
    try {
        const allBooks = await BookService.getAllBooks();
        const sampleBookExists = allBooks.some(
            book => book.title === `${SAMPLE_TITLE}.pdf` || book.title === `${SAMPLE_TITLE}.txt`
        );
        if (sampleBookExists) {
            // console.log("Sample book already exists for this user");
            return;
        }

        const fileName = SAMPLE_TITLE;
        const fileResult = format === "pdf"
            ? await createSamplePdf(fileName)
            : await createSampleTxt(fileName);

        // const wordCount = SAMPLE_BOOK_CONTENT.split(/\s+/).length;

        const book = await createDefaultBook(fileResult);

        if (book) {
            if (enqueueUpload) {
                await enqueueUpload(book.id);
            }
            console.log(`Sample '${SAMPLE_TITLE}' book created successfully for new user in ${format.toUpperCase()} format`);
        } else {
            console.warn("Failed to create sample book for new user");
        }
    } catch (error) {
        console.error("Error initializing sample book for new user:", error);
    }
}

/**
 * Checks if this is the first time a user is logging in
 * Returns true if user has no books in their library
 */
// export async function isFirstTimeUser(): Promise<boolean> {
//     try {
//         const allBooks = await BookService.getAllBooks();
//         return allBooks.length === 0;
//     } catch (error) {
//         console.error("Error checking if user is first-time:", error);
//         return false;
//     }
// }
/**
 * Returns whether the current user has no books yet.
 */
export async function isFirstTimeUser(): Promise<boolean> {
    try {
        const allBooks = await BookService.getAllBooks();
        return allBooks.length === 0;
    } catch (error) {
        console.error("Error checking if user is first-time:", error);
        return false;
    }
}
