import React, {useCallback, useEffect, useRef, useState} from "react";
import { Platform, View } from "react-native";
import WebView, { WebViewMessageEvent } from "react-native-webview";
import { PDF_HTML } from "../pdf/viewer/pdf_source/pdf/html/viewer";
import { useIsFocused } from "@react-navigation/native";
import ReadAlongText from "../custom/ReadAlongText";
import MainPlayerView from "../views/MainPlayerView";
import { TMainPlayerRef } from "../../types/props";
import ServiceManager from "../../services/ServiceManager";
import { handleMessageEvent } from "../../services/webview/webviewMessageHandler";


const wait = (n: number) => new Promise((resolve) => setTimeout(resolve, n));

export default function PDFViewerScreen() : React.JSX.Element{
    const baseUrl = Platform.OS === "android" ? 'file:///android_asset/assets.bundle' : './external/assets.bundle';

    const webviewRef = useRef<WebView>(null)
    
    const isFocused = useIsFocused();

    const documentProcessor = ServiceManager.getService("DocumentProcessor", 15);
    const webviewService = ServiceManager.getService("WebViewService");
    documentProcessor.setWebViewService(webviewService);
    useEffect(()=>{
        webviewService.setWebViewRef(webviewRef);
    }, [isFocused])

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
            
            <ReadAlongText 
                text="Hello world, how are you doing. We hope you are fine." 
                currentStartPosition={-1} 
                currentEndPosition={15}
            />
            <WebView
                source={{html: PDF_HTML, baseUrl: baseUrl}}
                style={{width: "100%", height: "100%", opacity: 0.99, overflow: "hidden"}}
                originWhitelist={['*']}
                javaScriptEnabled={true}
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