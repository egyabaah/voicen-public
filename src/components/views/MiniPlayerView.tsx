import React, { useEffect, useRef, useState } from "react"
import { StyleSheet, View, Animated, Text, Pressable } from "react-native"
import Colors from "../ui/colors"
import BoxProgressBar from "../utils/BoxProgressBar"
import MaterialCommunityIcon, { FA6Icon } from "../icons/DefMaterialCommunityIcon"
import PdfIcon from "../icons/DefPdfIcon"
import { FontStyles, Margins } from "../ui/styles/styles"
import { MimeTypes, SupportedMimeTypes } from "@/src/types/mimeTypes"
import MemoizedFileIcon from "../utils/MemoizedFileIcon"
import { CURRENT_BOOK_ID_STORAGE_KEY, FileIconNames } from "../others/constants"
import { useMMKVString } from "react-native-mmkv"
import storage from "@/src/data/rnmmkv/storage"
import { BookFields } from "@/src/data/wmdb/enums/ModelFields"
import BookService from "@/src/data/wmdb/services/BookService"
import Book from "@/src/data/wmdb/models/Book"
import useDatabaseItem from "@/src/hooks/useDatabaseItem"
import { TableNames } from "@/src/data/wmdb/enums/TableNames"
import { State, usePlaybackState } from "react-native-track-player"
import ServiceManager from "@/src/services/ServiceManager"
import PressableIcon from "../buttons/PressableIcon"
import { router } from "expo-router"
import { Routes } from "@/src/types/Enums"

export default function MiniPlayerView() : React.JSX.Element {
    // const fileType = SupportedMimeTypes.PDF
    const [currentBookId] = useMMKVString(CURRENT_BOOK_ID_STORAGE_KEY, storage);
    // const [currentBook, setCurrentBook] = useState<Book>(null);
    const currentBook = useDatabaseItem<Book>(TableNames.BOOKS, currentBookId || "");
    const playbackState = usePlaybackState();
    const isPlaying = playbackState.state === State.Playing;
    const isBuffering = playbackState.state === State.Buffering;
    const playbackService = ServiceManager.getService("PlaybackService");
    const documentProcessor = ServiceManager.getService("DocumentProcessor");
    const webviewService = ServiceManager.getService("WebViewService");
    documentProcessor.setWebViewService(webviewService);
    documentProcessor.setBookId(currentBookId || "");
    if (currentBook){

        documentProcessor.setFileType(currentBook!.fileType as SupportedMimeTypes);
    }
    documentProcessor.setDocumentUrl(currentBook?.localPath || "");
    const [bookId, setBookId] = useState<string>(""); 

    useEffect(() => {
        if (currentBook && currentBook.id !== bookId){
            documentProcessor.setBookId(currentBook.id);
            documentProcessor.setTotalPageCount(currentBook.totalPages!);
            documentProcessor.setFileType(currentBook.fileType as SupportedMimeTypes);
            documentProcessor.setDocumentUrl(currentBook.localPath || "");
            setBookId(currentBook.id);

        }
    }, [currentBook])

    if (!currentBook) {
        return <></>; // Render nothing if book data is unavailable
    }
    
    const { title, fileType } = currentBook;
    const iconName = FileIconNames[fileType as SupportedMimeTypes];
    // const iconType = fileType === SupportedMimeTypes.PDF ? "FA6" : "MaterialCommunityIcons";

    async function startPlayer(){
        if (isBuffering || isPlaying){
            await playbackService.pause();
            return;
        }
        // console.log("CURRENT BOOK ID: ", currentBook?.id)
        if (!playbackService.getBookId()){
            await playbackService.setBookId(currentBook?.id || "");
        }
        if (currentBook?.totalPages === null || currentBook?.totalPages === undefined){
            goToDocument()
        }
        // TODO: Handle if file does not exist

        // console.log("STARTING PLAYER")
        await playbackService.play();
        
    }

    function goToDocument(){
        // console.log("HERE")
        router.push(`${Routes.DOCUMENT_VIEWER_PREFIX}${currentBook?.id!}`)
    }
    
    return (
        <Pressable
            onPress={goToDocument}
            style={styles.mainView}
        >
            {/* <View style={styles.mainView}> */}
                <BoxProgressBar/>

                <View style={styles.contentView}>
                    <View style={styles.iconView}>
                    <MemoizedFileIcon 
                        iconName={iconName} 
                        iconType={fileType === SupportedMimeTypes.PDF? "FA6" : "MaterialCommunityIcons"}
                        iconSize={20}
                    />
                    </View>
                    <View style={styles.titleView}>
                        <Text numberOfLines={1} style={styles.title}>{title}</Text>
                    </View>
                    <View style={styles.rightView}>

                        <View style={styles.playIconView}>
                            {/* <MaterialCommunityIcon 
                                name={isPlaying ? "pause" : "play"} 
                                size={30} 
                                iconColor={Colors.general.black} 
                                
                            /> */}
                            <PressableIcon 
                                iconName={isPlaying ? "pause" : "play"} 
                                iconSize={30} 
                                iconColor={Colors.general.black} 
                                onPress={startPlayer}
                                rippleDuration={0}
                                materialCommunity={true}
                                hitSlop={20}
                            />
                        </View>
                    </View>
                </View>
            {/* </View> */}
        </Pressable>
    )
}

const styles = StyleSheet.create({
    mainView: {
        width: "100%",
        height: 50,
        backgroundColor: "white",
        position: "absolute",
        bottom: 56,
        marginTop: Margins.xl,
        borderTopWidth: 0.7,
        borderTopColor: Colors.general.listBottomDivider,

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
        fontSize: FontStyles.title.fontSize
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
        marginRight: 10
    }
    
})