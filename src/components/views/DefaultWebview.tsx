import ServiceManager from '@/src/services/ServiceManager';
import { handleMessageEvent } from '@/src/services/webview/webviewMessageHandler';
import { TCustomWebViewProps } from '@/src/types/props';
import React, { forwardRef, useCallback } from 'react';
import { WebView, WebViewMessageEvent } from 'react-native-webview';



const CustomWebView = forwardRef<WebView, TCustomWebViewProps>(({ 
  source, 
  onMessage, 
  script, 
  onLoad, 
  onScroll, 
  onNavigationStateChange, 
  onLoadStart, 
  onLoadEnd, 
  onLoadProgress, 
  onError }, ref) => {
    const documentProcessor = ServiceManager.getService("DocumentProcessor");
    const webviewService = ServiceManager.getService("WebViewService");

    const getSecurityConfig = (source: any, uri?: string) => {
        if (source.html) {
          // Local HTML - needs file access
          return {
            allowFileAccess: true,
            allowFileAccessFromFileURLs: true,
            allowUniversalAccessFromFileURLs: true,
            allowingReadAccessToURL: uri,
            originWhitelist: ['*']
          };
        } else if (source.uri && source.uri.startsWith('file://')) {
          // Local file - moderate permissions
          return {
            allowFileAccess: true,
            allowFileAccessFromFileURLs: false,
            allowUniversalAccessFromFileURLs: false,
            originWhitelist: ['file://*']
          };
        } else {
          // Remote URL - minimal permissions
          return {
            allowFileAccess: false,
            allowFileAccessFromFileURLs: false,
            allowUniversalAccessFromFileURLs: false,
            originWhitelist: ['https://*', 'http://localhost:*']
          };
        }
    };
    const conditionalProps = getSecurityConfig(source, source.uri ?? source.uri)
    // Wrapping onMessage in useCallback
    const defaultOnMessage = useCallback((event: WebViewMessageEvent) => {
        // console.log("NEW MESSAGE")
        handleMessageEvent(event, documentProcessor, webviewService)
    }, [documentProcessor, webviewService, script]);
    return (
        <WebView
            source={source}
            style={{ width: "100%", height: "100%", opacity: 0.99, overflow: "hidden" }}
            javaScriptEnabled={true}
            allowsInlineMediaPlayback
            mediaPlaybackRequiresUserAction={true}
            domStorageEnabled={true}
            startInLoadingState={true}
            allowsBackForwardNavigationGestures={true}
            onNavigationStateChange={onNavigationStateChange}
            // webviewDebuggingEnabled={__DEV__ && true}
            onError={onError}
            onMessage={onMessage ? onMessage : defaultOnMessage}
            injectedJavaScript={script}
            onLoad={onLoad}
            onLoadStart={onLoadStart}
            onLoadEnd={onLoadEnd}
            onLoadProgress={onLoadProgress}
            onScroll={onScroll}
            ref={ref}
            {...conditionalProps}
        />
    );
});

export default CustomWebView;
