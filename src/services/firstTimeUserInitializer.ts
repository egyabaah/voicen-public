import BookService from "@/src/data/wmdb/services/BookService";
import { BookFieldTypes } from "@/src/data/wmdb/types/types";
import FileService from "./io/FileService";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import { createDefaultBook } from "../components/utils/bookUtils";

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

/**
 * Creates a sample "Getting Started" guide book for new users
 * This helps users understand how to use the app when they first sign up
 */
export async function initializeSampleBookForNewUser(): Promise<void> {
    try {
        // Check if sample book already exists
        const allBooks = await BookService.getAllBooks();
        const sampleBookExists = allBooks.some(
            book => book.title === "Getting Started Guide"
        );

        if (sampleBookExists) {
            console.log("Sample book already exists for this user");
            return;
        }

        // Create local file for the sample content
        const fileName = "Getting Started Guide";

        // Write the sample content to a file
        const result = await FileService.saveTextInputAsFile(SAMPLE_BOOK_CONTENT, fileName);
        console.log("Sample book file created at: ", result);
        const book = await createDefaultBook(result);

        if (book) {
            console.log("Sample 'Getting Started Guide' book created successfully for new user");
        } else {
            console.warn("Failed to create sample book for new user");
        }
    } catch (error) {
        console.error("Error initializing sample book for new user:", error);
        // Don't throw - we don't want to break the signup flow if sample creation fails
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
 
export async function isFirstTimeUser(): Promise<boolean> {
    try {
        const allBooks = await BookService.getAllBooks();
        return allBooks.length === 0;
    } catch (error) {
        console.error("Error checking if user is first-time:", error);
        return false;
    }
}
