import { ShareOptions, Platform } from "react-native";

const url = Platform.OS === "ios" ? 'https://apps.apple.com/us/app/voicen/id6743101399' : 'https://play.google.com/store/apps/details?id=com.manny.voicen';
    const title = 'Read More In Less Time';
    const message = '🎧 Read more in less time with Voicen! Listen to PDFs, text, and more on the go. Try it now!\n\niOS:\nhttps://apps.apple.com/us/app/voicen/id6743101399\n\nAndroid:\nhttps://play.google.com/store/apps/details?id=com.manny.voicen\n';
export const shareOptions : ShareOptions = Platform.select({
    ios: {
        activityItemSources: [
        {
            // For sharing text.
            placeholderItem: { type: 'text', content: message },
            item: {
            default: { type: 'text', content: message },
            message: null, // Specify no text to share via Messages app.
            },
            subject:{
            default: title
            },
            linkMetadata: {
            // For showing app icon on share preview.
            title: message,
            },
        },
        ],
    },
    android: {
        title,
        subject: title,
        message: `${message} ${url}`,
    },
    default: {
        title,
        subject: title,
        message: `${message} ${url}`,
    },
});