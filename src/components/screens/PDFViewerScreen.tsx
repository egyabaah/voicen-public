import React, { useCallback, useEffect, useRef, useState } from "react";
import * as RNFS from '@dr.pogodin/react-native-fs';
import { secStorage } from "@/src/data/rnmmkv/storage";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";
import { SupportedMimeTypes } from "@/src/types/mimeTypes";
import { Platform, StyleSheet, View } from "react-native";
import { useMMKVString } from "react-native-mmkv";
import { toByteArray } from "react-native-quick-base64";
import WebView, { WebViewMessageEvent } from "react-native-webview";
import ServiceManager from "../../services/ServiceManager";
import { handleMessageEvent } from "../../services/webview/webviewMessageHandler";
import { TDocumentViewerProps, TMainPlayerRef } from "../../types/props";
import { PDF_TEXT_STORAGE_KEY } from "../others/constants";
import Colors from "../ui/colors";
import { eventEmitter } from "../utils/EventEmitter";
import { pdfViewerScript } from "../utils/webviewScripts";
import CustomWebView from "../views/DefaultWebview";
import MainPlayerView from "../views/MainPlayerView";
import { router } from "expo-router";
// import { encryptHtml } from "../utils/encryption/encryptString";




export default function PDFViewerScreen({ bookId, uri, pageCount, language }: TDocumentViewerProps) : React.JSX.Element{
    
    // console.log(uri)
    const baseUrl = Platform.OS === "android" ? 'file:///android_asset/fonts/assets.bundle' : './external/assets.bundle';
    // const baseUrl = Platform.OS === "android" ? 'file:///android_asset/fonts/assets.bundle' : `file://${RNFS.MainBundlePath}/external/assets.bundle`;

    const webviewRef = useRef<WebView>(null)
    const pdfData = useRef<Uint8Array>();
    const fileLength = useRef<number>();
    const [scriptLoaded, setScriptLoaded] = useState<boolean>(false)
    const [dataLoaded, setDataLoaded] = useState<boolean>(false)
    const [pdfHtml, setPdfText] = useMMKVString(PDF_TEXT_STORAGE_KEY, secStorage);
    const documentProcessorRef = useRef(ServiceManager.getService("DocumentProcessor"));
    const webviewServiceRef = useRef(ServiceManager.getService("WebViewService"));
    
    // const isFocused = useIsFocused();
    // const documentProcessor = ServiceManager.getService("DocumentProcessor");
    // const webviewService = ServiceManager.getService("WebViewService");
    // documentProcessor.setWebViewService(webviewService);
    // documentProcessor.setBookId(bookId);
    // documentProcessor.setFileType(SupportedMimeTypes.PDF);
    // documentProcessor.setDocumentUrl(uri);
    // console.log("SETTING BOOK");
    // console.log("SETTING WEBVIEW KEY");

    useEffect(() => {
        const documentProcessor = documentProcessorRef.current;
        const webviewService = webviewServiceRef.current;
    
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
            />
            <View style={{marginTop: 110}}>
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

const styles = StyleSheet.create({
    mainView: {
        flex: 1, 
        borderTopColor: Colors.general.bottomTabHeaderBorderBottom,
        borderTopWidth: 0.7, 
        elevation: -8
    }
})