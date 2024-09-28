import { NotesColors } from "../ui/colors";

export const DEFAULT_NOTE_BACKGROUND_COLOR = NotesColors.green

export const DEFAULT_PITCH = 0.0
export const DEFAULT_SPEED = 1.0

export const silentTrack = {
    url: require("../../assets/audio/raw.mp3"), // Load media from the network
    title: 'Voicen',
    artist: 'Voicen App',
    album: 'Voicen App',
    // genre: 'Progressive House, Electro House',
    // date: '2014-05-20T07:00:00+00:00', // RFC 3339
    // artwork: 'http://example.com/cover.png', // Load artwork from the network
    duration: 40002 // Duration in seconds
};

export const DEFAULT_WEBVIEW_ACTION_PREFIX = "vcnact¬:";
