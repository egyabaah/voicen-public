import React, {useCallback, useEffect, useRef, useState} from "react";
import { Platform, View } from "react-native";
import WebView, { WebViewMessageEvent } from "react-native-webview";
import { PDF_HTML } from "../pdf/viewer/pdf_source/pdf/html/viewer";
import { useIsFocused } from "@react-navigation/native";
import ReadAlongText from "../custom/ReadAlongText";
import MainPlayerView from "../views/MainPlayerView";
import { TDocumentViewerProps, TMainPlayerRef } from "../../types/props";
import ServiceManager from "../../services/ServiceManager";
import { handleMessageEvent } from "../../services/webview/webviewMessageHandler";
import { useDispatch } from "react-redux";
import { signOut } from "@/src/state/redux/auth/authSlice";
import { AppDispatch } from "@/src/state/redux/store";
import * as FileSystem from 'expo-file-system';
import {Asset} from 'expo-asset';






const wait = (n: number) => new Promise((resolve) => setTimeout(resolve, n));

export default function PDFViewerScreen({ bookId, uri }: TDocumentViewerProps) : React.JSX.Element{
    const script = `
        // // The offsetParent is not set until the PDF.js iframe or object is visible;
        // // waiting for first animation.
        const animationStarted = new Promise(function (resolve) {
            window.requestAnimationFrame(resolve);
        });

        // // // We need to delay opening until all HTML is loaded.
        animationStarted.then(async function () {
            if (!window.animationStarted){
            
                MPF.open({
                    url: '${uri}'
                    // url: 'file:///android_asset/fonts/assets.bundle/def.pdf'
                });
                window.animationStarted = true;
            }
        });
    `
    console.log(uri)
    const baseUrl = Platform.OS === "android" ? 'file:///android_asset/fonts/assets.bundle' : './external/assets.bundle';

    const webviewRef = useRef<WebView>(null)
    
    // const isFocused = useIsFocused();
    const dispatch = useDispatch<AppDispatch>();

    const documentProcessor = ServiceManager.getService("DocumentProcessor");
    const webviewService = ServiceManager.getService("WebViewService");
    documentProcessor.setWebViewService(webviewService);
    documentProcessor.setBookId(bookId);
    console.log("SETTING BOOK");
    useEffect(()=>{
        webviewService.setWebViewRef(webviewRef);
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
        handleMessageEvent(event, documentProcessor, webviewService)
    }, [documentProcessor, webviewService]);



    return (
        <View 
            style={{flex: 1}}
        >
            
            {/* <ReadAlongText 
                text="Hello world, how are you doing. We hope you are fine." 
                currentStartPosition={-1} 
                currentEndPosition={15}
            /> */}
            <WebView
                source={{html: PDF_HTML, baseUrl: baseUrl}}
                style={{width: "100%", height: "100%", opacity: 0.99, overflow: "hidden"}}
                originWhitelist={['*']}
                javaScriptEnabled={true}
                injectedJavaScript={script}
                domStorageEnabled
                allowsInlineMediaPlayback
                allowFileAccess
                allowFileAccessFromFileURLs ={true}
                mediaPlaybackRequiresUserAction={false}
                webviewDebuggingEnabled={true}
                onError={(error)=>{console.log(error)}}
                onMessage={onMessage}
                ref={webviewRef}
            />
            <View style={{marginTop: 100}}>
                <MainPlayerView ref={mainPlayerRef} setModalVisible={handleModalVisible}/>
            </View>
        </View>
    )
}