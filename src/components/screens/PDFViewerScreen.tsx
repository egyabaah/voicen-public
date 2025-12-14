import React, { useCallback, useEffect, useRef, useState } from "react";
import * as RNFS from '@dr.pogodin/react-native-fs';
import { secStorage } from "@/src/data/rnmmkv/storage";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";
import { SupportedMimeTypes } from "@/src/types/mimeTypes";
import { Platform, StyleSheet, View, Pressable, Text } from "react-native";
import { toByteArray } from "react-native-quick-base64";
import WebView, { WebViewMessageEvent, WebViewNavigation } from "react-native-webview";
import ServiceManager from "../../services/ServiceManager";
import { handleMessageEvent } from "../../services/webview/webviewMessageHandler";
import { TDocumentViewerProps, TMainPlayerRef } from "../../types/props";
import { PDF_TEXT_STORAGE_KEY } from "../others/constants";
import Colors, { TColorObject } from "../ui/colors";
import { eventEmitter } from "../utils/EventEmitter";
import { pdfViewerScript } from "../utils/webviewScripts";
import CustomWebView from "../views/DefaultWebview";
import TxtViewerScreen from "./TxtViewerWebScreen";
import MainPlayerView from "../views/MainPlayerView";
import { router, useNavigation } from "expo-router";
import PressableIcon from "../buttons/PressableIcon";
import { Margins } from "../ui/styles/styles";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";
// import { encryptHtml } from "../utils/encryption/encryptString";




export default function PDFViewerScreen({ bookId, uri, pageCount, language }: TDocumentViewerProps) : React.JSX.Element{
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    
    // console.log(uri)
    const baseUrl = Platform.OS === "android" ? 'file:///android_asset/fonts/assets.bundle' : './external/assets.bundle';
    // const baseUrl = Platform.OS === "android" ? 'file:///android_asset/fonts/assets.bundle' : `file://${RNFS.MainBundlePath}/external/assets.bundle`;

    const webviewRef = useRef<WebView>(null)
    const pdfData = useRef<Uint8Array>();
    const fileLength = useRef<number>();
    const [scriptLoaded, setScriptLoaded] = useState<boolean>(false)
    const [dataLoaded, setDataLoaded] = useState<boolean>(false)
    // const [pdfHtml, setPdfText] = useMMKVString(PDF_TEXT_STORAGE_KEY, secStorage);
    const [pdfHtml, setPdfHtml] = useState<string>(secStorage.getString(PDF_TEXT_STORAGE_KEY) || "");
    const documentProcessorRef = useRef(ServiceManager.getService("DocumentProcessor"));
    const webviewServiceRef = useRef(ServiceManager.getService("WebViewService"));

    const fetchViewerHtmlAsync = async () => {
    }

    useEffect(() => {
        const documentProcessor = documentProcessorRef.current;
        const webviewService = webviewServiceRef.current;
        fetchViewerHtmlAsync();
        // console.log(secStorage.getString(PDF_TEXT_STORAGE_KEY))
    
        documentProcessor.setWebViewService(webviewService);
        documentProcessor.setBookId(bookId);
        documentProcessor.setFileType(SupportedMimeTypes.PDF);
        documentProcessor.setDocumentUrl(uri);
        documentProcessorRef.current.setTotalPageCount(pageCount);
    }, [bookId, uri]);

    async function fetchBookData() {
        const file = await RNFS.stat(uri);
        // file.then((f)=>{

            // console.log("FILE: ", file)
        // })/
        if (Platform.OS === 'ios'){
            // Fetch the book data using the bookId (from your BookService)
            const b64 = await RNFS.readFile(uri, "base64");
            const byteArray = toByteArray(b64);
            pdfData.current = byteArray;
            setDataLoaded(true);
            // console.log("DATA", b64);
            // return byteArray;
        }
    }
    async function fetchInitialBookData() {
        /** html encryptor */
        // await encryptHtml()
        const file = await RNFS.stat(uri);
        if (!file) {
            router.back();
        }
        // // file.then((f)=>{

        //     console.log("FILE: ", file)
        // })
        if (Platform.OS === 'ios' && file){
            // Fetch the book data using the bookId (from your BookService)
            // const b64 = await RNFS.readFile(uri, "base64");
            fileLength.current = file.size;
            const byteArray = await documentProcessorRef.current.fetchPdfChunk(0, 4000);
            pdfData.current = byteArray;
            setDataLoaded(true);
            // console.log("DATA", b64);
            // return byteArray;
        }
    }

    function handleScriptLoaded(){
        setScriptLoaded(true);
    }

    useEffect(()=>{
        if (dataLoaded && scriptLoaded) {
            // console.log("DATA", pdfData.current);
            
            webviewServiceRef.current.injectInitialPdfData(fileLength.current!, pdfData.current!);

        }
    }, [scriptLoaded, dataLoaded])

    // fetchBookData().then((d)=>{});
    useEffect(()=>{
        webviewServiceRef.current.setWebViewRef(webviewRef);
        // webviewRef.current?.clearCache(true);
        // fetchBookData().then(()=>{});
        fetchInitialBookData().then(()=>{});
        webviewRef.current?.clearCache?.(true);
        webviewRef.current?.reload();
        eventEmitter.on(EventEmitterEvents.MPF_SCRIPT_LOADED, handleScriptLoaded)
        return () =>{
        }
    }, [])

    const mainPlayerRef = useRef<TMainPlayerRef>(null)

    const [isModalVisible, setModalVisible] = useState(true);
    function handleModalVisible(value: boolean){
        setModalVisible(value);
    }
    function dismissBottomSheetModal(){
        mainPlayerRef.current?.dismissBottomSheetModal();
        setModalVisible(false);
    }

    // Wrapping onMessage in useCallback
    const onMessage = useCallback((event: WebViewMessageEvent) => {
        // console.log("NEW MESSAGE")
        handleMessageEvent(event, documentProcessorRef.current, webviewServiceRef.current)
    }, [documentProcessorRef.current, webviewServiceRef.current]);

    const script = pdfViewerScript(uri);


    return (
        <View 
            style={styles.mainView}
        >
            <CustomWebView
                source={{html: pdfHtml! || "b", baseUrl: baseUrl}}
                uri={uri}
                script={script}
                ref={webviewRef}
                // onNavigationStateChange={(e: WebViewNavigation)=>{console.log(e)}}
            />
            <View style={styles.playerView}>
                <MainPlayerView 
                    ref={mainPlayerRef} 
                    setModalVisible={handleModalVisible} 
                    bookId={bookId}
                    language={language}
                />
            </View>
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    mainView: {
        flex: 1, 
        borderTopColor: colors.inactiveBorder,
        borderTopWidth: 1, 
        elevation: -8
    },
    playerView: {
        marginTop: 110,
        // backgroundColor: "transparent", 
        width: "100%" 
    },
    pdfContainerVisible: {
        flex: 1,
    },
    pdfContainerHidden: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1,
        height: 1,
        opacity: 0,
        zIndex: -1,
    },
    textOverlayContainer: {
        ...Platform.select({
            ios: { flex: 1 },
            android: { flex: 1 }
        })
    },
    toggleContainer: {
        position: 'absolute',
        top: 10,
        right: 10,
        zIndex: 20
    },
    toggleButton: {
        backgroundColor: colors.primaryColor,
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 16
    },
    toggleText: {
        color: colors.white,
        fontSize: 12,
        fontWeight: '600'
    }
})