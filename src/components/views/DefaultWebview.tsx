import ServiceManager from '@/src/services/ServiceManager';
import { handleMessageEvent } from '@/src/services/webview/webviewMessageHandler';
import { TCustomWebViewProps } from '@/src/types/props';
import React, { forwardRef, useCallback } from 'react';
import { WebView, WebViewMessageEvent } from 'react-native-webview';



const CustomWebView = forwardRef<WebView, TCustomWebViewProps>(({ source, onMessage, uri, script, onLoad, onScroll }, ref) => {
    const documentProcessor = ServiceManager.getService("DocumentProcessor");
    const webviewService = ServiceManager.getService("WebViewService");
    // Wrapping onMessage in useCallback
    const defaultOnMessage = useCallback((event: WebViewMessageEvent) => {
        // console.log("NEW MESSAGE")
        handleMessageEvent(event, documentProcessor, webviewService)
    }, [documentProcessor, webviewService]);
    return (
        <WebView
            source={source}
            style={{ width: "100%", height: "100%", opacity: 0.99, overflow: "hidden" }}
            originWhitelist={['*']}
            javaScriptEnabled={true}
            allowsInlineMediaPlayback
            allowFileAccess
            allowFileAccessFromFileURLs={true}
            mediaPlaybackRequiresUserAction={false}
            allowUniversalAccessFromFileURLs={true}
            allowingReadAccessToURL={uri}
            // webviewDebuggingEnabled={false}
            onError={(error) => { console.log(error.nativeEvent) }}
            onMessage={onMessage ?? defaultOnMessage}
            injectedJavaScript={script}
            onLoad={onLoad}
            onScroll={onScroll}
            ref={ref}
        />
    );
});

export default CustomWebView;
