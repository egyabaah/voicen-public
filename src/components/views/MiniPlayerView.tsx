import React, { useEffect, useRef, useState } from "react"
import storage from "@/src/data/rnmmkv/storage"
import { TableNames } from "@/src/data/wmdb/enums/TableNames"
import Book from "@/src/data/wmdb/models/Book"
import useDatabaseItem from "@/src/hooks/useDatabaseItem"
import ServiceManager from "@/src/services/ServiceManager"
import { Routes } from "@/src/types/Enums"
import { SupportedMimeTypes } from "@/src/types/mimeTypes"
import { TDownloadQueueItem } from "@/src/types/props"
import { router } from "expo-router"
import { Pressable, StyleSheet, Text, View } from "react-native"
import { useMMKVObject, useMMKVString } from "react-native-mmkv"
import { State, usePlaybackState } from "react-native-track-player"
import PressableIcon from "../buttons/PressableIcon"
import { useSheet } from "../contexts/DefBottomSheetContext"
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon"
import { CURRENT_BOOK_ID_STORAGE_KEY, FileIconNames, FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, SELECTED_VOICE_STORAGE_KEY } from "../others/constants"
import Colors, { TColorObject } from "../ui/colors"
import { FontStyles, Margins } from "../ui/styles/styles"
import BoxProgressBar from "../utils/BoxProgressBar"
import MemoizedFileIcon from "../utils/MemoizedFileIcon"
import { useSync } from "../contexts/SyncContext"
import { useUser } from "../contexts/UserContext"
import { useSelector } from "react-redux"
import { CustomPlayBackState } from "@/src/types/Enums"
import { RootState } from "@/src/state/redux/store"
import { selectAndSetVoiceForBook } from "../utils/selectAndSetVoiceForBook"
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

type TPlayerContentProps = {
    title: string
    fileType: SupportedMimeTypes
    isPlaying: boolean
    onPlayPress: () => Promise<void>
    onPress: () => void,
    bookId: string,
}

// Then, extract the content view into a separate component
function PlayerContent({ 
    title, 
    fileType, 
    isPlaying, 
    onPlayPress, 
    onPress,
    bookId 
}: TPlayerContentProps) {
    const iconName = FileIconNames[fileType];
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    
    return (
        <Pressable onPress={onPress} style={styles.miniPlayerPressable}>
            <BoxProgressBar bookId={bookId}/>
            <View style={styles.contentView}>
                <View style={styles.iconView}>
                    <MemoizedFileIcon 
                        iconName={iconName} 
                        iconType={fileType === SupportedMimeTypes.PDF ? "FA6" : "MaterialCommunityIcons"}
                        iconSize={20}
                    />
                </View>
                <View style={styles.titleView}>
                    <Text numberOfLines={1} style={styles.title}>{title}</Text>
                </View>
                <View style={styles.rightView}>
                    <View style={styles.playIconView}>
                        <PressableIcon 
                            iconName={isPlaying ? "pause" : "play"} 
                            iconSize={30} 
                            iconColor={colors.normalIcon} 
                            onPress={onPlayPress}
                            rippleDuration={0}
                            materialCommunity={true}
                            hitSlop={10}
                            
                        />
                    </View>
                </View>
            </View>
        </Pressable>
    );
}

// First, extract the download button into a separate component
function DownloadButton({ onPress }: { onPress: () => void }) {
    const styles = useThemedStyles(makeStyles);
    return (
        <Pressable
            style={styles.downloadPressable}
            onPress={onPress}
        >
            <MaterialCommunityIcon 
                name="progress-download"
                iconColor={Colors.light.primaryColor}
                size={30}
            />
        </Pressable>
    );
}

export default function MiniPlayerView(): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { isStandard, presentPaywall } = useUser();

    // const fileType = SupportedMimeTypes.PDF
    const { idsToBeDownloaded, idsToBeUploaded } = useSync();
    const [currentBookId] = useMMKVString(CURRENT_BOOK_ID_STORAGE_KEY, storage);
    const { downloadSheetRef } = useSheet();
    // const [idsToBeUploaded] = useMMKVObject<TDownloadQueueItem[]>(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, storage);
    // const [idsToBeDownloaded] = useMMKVObject<TDownloadQueueItem[]>(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, storage);

    const hasDownloads = (idsToBeDownloaded && idsToBeDownloaded?.length > 0) || (idsToBeUploaded && idsToBeUploaded?.length > 0);

    // const [currentBook, setCurrentBook] = useState<Book>(null);
    const currentBook = useDatabaseItem<Book>(TableNames.BOOKS, currentBookId || "");
    const playbackState = usePlaybackState();
    const appPlaybackState = useSelector((state: RootState) => state.player.appPlaybackState);
    const isPlaying = appPlaybackState === CustomPlayBackState.PLAYING;
    const isBuffering = appPlaybackState === CustomPlayBackState.PLAYING && playbackState.state !== State.Playing;
    const playbackServiceRef = useRef(ServiceManager.getService("PlaybackService"));
    const documentProcessorRef = useRef(ServiceManager.getService("DocumentProcessor"));
    const webviewServiceRef = useRef(ServiceManager.getService("WebViewService"));
    // if (currentBook){
        
    //     documentProcessorRef.current.setBookId(currentBookId!);
    //     documentProcessorRef.current.setFileType(currentBook!.fileType as SupportedMimeTypes);
    //     documentProcessorRef.current.setDocumentUrl(currentBook?.localPath || "");
    // }
    const [bookId, setBookId] = useState<string>(""); 

    function displayDownloadProgressView(){
        downloadSheetRef.current?.present();
    }

    useEffect(() => {
        documentProcessorRef.current.setWebViewService(webviewServiceRef.current);
    }, [])

    useEffect(() => {
        if (currentBook && currentBook.id !== bookId){
            documentProcessorRef.current.setBookId(currentBook.id);
            documentProcessorRef.current.setTotalPageCount(currentBook.totalPages!);
            documentProcessorRef.current.setFileType(currentBook.fileType as SupportedMimeTypes);
            documentProcessorRef.current.setDocumentUrl(currentBook.localPath || "");
            setBookId(currentBook.id);

        }
    }, [currentBook])

    
    async function handlePlayPress(){
        if (isBuffering || isPlaying){
            await playbackServiceRef.current.pause();
            return;
        }
        if(!currentBook?.id){
            return;
        }
        // console.log("CURRENT BOOK ID: ", currentBook?.id)
        if (!playbackServiceRef.current.getBookId()){
            // console.log("SETTING BOOKID: ..................");
            await playbackServiceRef.current.setBookId(currentBook?.id);
            // console.log("DONE SETTING BOOKID: ..................", playbackServiceRef.current.getBookId());
        }
        if (currentBook?.totalPages === null || currentBook?.totalPages === undefined){
            goToDocument();
            return;
        }
        const currentBookVoiceId = playbackServiceRef.current.getCurrentVoice();
        if (!currentBookVoiceId) {
            // Use shared voice selection utility
            await selectAndSetVoiceForBook({
                bookId: currentBook.id,
                isStandard,
                presentPaywall,
                playbackServiceRef,
            });
        }
        // TODO: Handle if file does not exist
        // console.log("DONE SETTING BOOKID: ..................");
        // console.log("STARTING PLAYER")
        await playbackServiceRef.current.play();
    }

    function goToDocument(){
        // console.log("HERE")
        router.push(`${Routes.DOCUMENT_VIEWER_PREFIX}${currentBook?.id!}`)
    }
    // console.log("EMPTY IS: ", hasDownloads, idsToBeDownloaded, idsToBeUploaded);
    
    return (
        <View style={styles.mainView}>
            {!currentBook ? (
                hasDownloads && <DownloadButton onPress={displayDownloadProgressView} />
            ) : (
                <>
                    {hasDownloads && <DownloadButton onPress={displayDownloadProgressView} />}
                    <PlayerContent 
                        title={currentBook.title}
                        fileType={currentBook.fileType as SupportedMimeTypes}
                        isPlaying={isPlaying}
                        onPlayPress={handlePlayPress}
                        onPress={goToDocument}
                        bookId={currentBook.id}
                    />
                </>
            )}
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    mainView: {
        position: "absolute",
        bottom: 56,
        width: "100%",
        // marginTop: Margins.xl,
    },
    downloadPressable: {
        marginRight: Margins.xl,
        marginLeft: "auto",
        backgroundColor: colors.cardBackground,
        height: 40,
        width: 40,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 20,
        borderWidth: 2,
        borderColor: colors.primaryBackground,
        elevation: 5,
    },
    miniPlayerPressable: {
        width: "100%",
        height: 50,
        backgroundColor: colors.cardBackground,
        
        marginTop: Margins.m,
        borderTopWidth: 0.7,
        borderTopColor: colors.listBottomDivider,
        paddingHorizontal: 10,
        paddingVertical: 2

    },
    contentView: {
        width: "100%",
        height: 45,
        paddingHorizontal: 15,
        paddingVertical: 5,
        flexDirection: "row",
        // backgroundColor: "red",
        // justifyContent: "center",
        alignItems: "center",
    },
    iconView: {
        width: 36,
        height: "100%",
        marginTop: "auto",
        marginBottom: "auto",
        // alignSelf: "center"
    },
    title: {
        fontFamily: FontStyles.title.fontName,
        fontSize: FontStyles.title.fontSize,
        color: colors.titleText,
    },
    titleView: {
        marginHorizontal: Margins.l,
        flex: 1
    },
    playIconView: {
        // position: "absolute",
        // right: 20
        // marginRight: 10
    },
    rightView: {
        // position: "absolute",
        // right: 30
        // marginRight: 10
    }
    
})