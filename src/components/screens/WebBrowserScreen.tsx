import React, { useCallback, useEffect, useRef, useState } from "react";
import { Keyboard, useWindowDimensions, View, StyleSheet, TextInput, Pressable } from "react-native";
import { KeyboardAwareScrollView, KeyboardAvoidingView } from "react-native-keyboard-controller";
import Colors, { TColorObject } from "../ui/colors";
import { Margins } from "../ui/styles/styles";
import PrimaryButton from "../buttons/PrimaryButton";
import { useTranslation } from "react-i18next";
import WebView, { WebViewNavigation } from "react-native-webview";
import PressableIcon from "../buttons/PressableIcon";
import CustomWebView from "../views/DefaultWebview";
import { WebViewErrorEvent, WebViewMessageEvent, WebViewNavigationEvent, WebViewProgressEvent } from "react-native-webview/lib/WebViewTypes";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated';
import { webToPdfScript } from "../utils/webviewScripts";
import { handleWebBrowserMessageEvent } from "@/src/services/webview/webviewMessageHandler";
import { useModal } from "../contexts/ModalContext";
import * as Print from 'expo-print';
import FileService from "@/src/services/io/FileService";
import { sanitizeForFilename } from "../utils/sanitizeForFilename";
import { DocumentSourceType } from "@/src/types/mimeTypes";
import { createDefaultBook } from "../utils/bookUtils";
import { router, useLocalSearchParams } from "expo-router";
import { Routes } from "@/src/types/Enums";
import { useSync } from "../contexts/SyncContext";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

const DEFAULT_URL = "https://google.com"

export default function WebBrowserScreen() {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const { t } = useTranslation();
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);
    const { url: initialUrlParam } = useLocalSearchParams();

    const initialUrl = Array.isArray(initialUrlParam) ? initialUrlParam[0] : initialUrlParam;

    const { showLoading, hideLoading, showAlert } = useModal()
    const { enqueueFileUpload } = useSync()

    const formatUrl = (rawUrl: string) => {
        let formattedUrl = rawUrl.trim();
        if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
            formattedUrl = `https://${formattedUrl}`;
        }
        return formattedUrl;
    }

    const [url, setUrl] = useState(formatUrl(initialUrl) || DEFAULT_URL);
    const [inputUrl, setInputUrl] = useState(initialUrl || DEFAULT_URL);
    const [canGoBack, setCanGoBack] = useState(false);
    const [canGoForward, setCanGoForward] = useState(false);
    const [loading, setLoading] = useState(true);
    const progress = useSharedValue(0);
    const script = webToPdfScript;

    const webViewRef = useRef<WebView>(null);


    // Lading bar fuctions
    const onLoadProgress = (event: WebViewProgressEvent ) => {
        progress.value = withTiming(event.nativeEvent.progress, { duration: 300 });
    }

    const animatedProgressStyle = useAnimatedStyle(() => {
        return {
            width: `${progress.value * 100}%`,
        };
    });

    const handleNavigationStateChange = (navState: WebViewNavigation) => {
        // console.log("NAVSTATE: ", navState.loading);
        setCanGoBack(navState.canGoBack);
        setCanGoForward(navState.canGoForward);
        // setUrl(navState.url);
        setInputUrl(navState.url)
        setLoading(navState.loading);
    };

    const goBack = () => {
        dismissKeyboard();
        if (webViewRef.current && canGoBack) {
            webViewRef.current.goBack();
        }
    };

    const goForward = () => {
        dismissKeyboard();
        if (webViewRef.current && canGoForward) {
            webViewRef.current.goForward();
        }
    };

    const reload = () => {
        // console.log('reload', loading);
        dismissKeyboard();
        if (webViewRef.current && !loading) {
            webViewRef.current.reload();
        } else {
            webViewRef.current?.stopLoading();
        }
    };

    const handleLoadStart = (event: WebViewNavigationEvent) => {
        // console.log("STARTED: ", event.nativeEvent.loading);
        handleNavigationStateChange(event.nativeEvent);
    }
    const handleLoadSuccess = (event: WebViewNavigationEvent) => {
        setLoading(false);
        handleNavigationStateChange(event.nativeEvent);
    }
    const handleLoadError = (event: WebViewErrorEvent) => {
        // console.log(event.nativeEvent);
        setCanGoBack(event.nativeEvent.canGoBack);
        setCanGoForward(event.nativeEvent.canGoForward);
        setInputUrl(event.nativeEvent.url);
        setLoading(event.nativeEvent.loading);
        setLoading(false);
    }

    const onOpenWindow = (targetUrl: string) => {
        setUrl(targetUrl);
    }

    

    const handleUrlSubmit = () => {
        dismissKeyboard();
        const formattedUrl = formatUrl(inputUrl.trim());
        setUrl(formattedUrl);
    };

    const dismissKeyboard = () => {
        Keyboard.dismiss();
    }

    function showLoadingModal() {
        showLoading({
            loadingText: t("add.screen_loading_modal_text"),
            disableClosePressable: true,
        });
    }
    function hideLoadingModal() {
        hideLoading();
    }

    const printToFile = async (html: string): Promise<string> => {
        try {
            // On iOS/android prints the given html. On web prints the HTML from the current page.
            const { uri } = await Print.printToFileAsync({ html });
            // console.log('File has been saved to:', uri);
            return uri;
        } catch (error) {
            throw error;
        }
    };

    const onMessageHandler = useCallback(async (event: WebViewMessageEvent) => {
        try {
            const webPageData = await handleWebBrowserMessageEvent(event);
            
            if (webPageData?.success && webPageData.html) {
                const pdfFileUri = await printToFile(webPageData.html);
                // console.log(webPageData.title)
                
                if (pdfFileUri) {
                    const sanitizedFileName = sanitizeForFilename(webPageData.title.trim() || "webpage") + ".pdf";
                    // console.log("PDF saved a new name: ", sanitizedFileName);
                    const finalPdfPath = await FileService.renameFile(pdfFileUri, sanitizedFileName);
                    // console.log("PDF saved at: ", finalPdfPath);
                    const bookData = await FileService.pickAndMoveDocument(finalPdfPath);
                    if (!bookData) {
                        throw new Error("Failed to generate PDF file");
                    }
                    bookData.sourceType = DocumentSourceType.WEB;
                    const book = await createDefaultBook(bookData);
                    try {
                        await FileService.deleteFile(finalPdfPath);
                    } catch (error) {
                        console.error('Error deleting file:', error);
                    }
                    if (book) {
                        await enqueueFileUpload(book.id);
                        router.replace(`${Routes.DOCUMENT_VIEWER_PREFIX}${book.id}`);
                        // hideLoadingModal();
                        return;
                    } else {
                        throw new Error("Failed to create book");
                    }
                } else {
                    throw new Error("Failed to generate PDF file");
                }
            } else {
                showAlert({
                    title: t("general.error_text"),
                    message: t("alert.add_web_link_error_message"),
                    confirmText: "OK",
                })
                hideLoadingModal();
            }
            return
        } catch (error) {
            showAlert({
                title: t("general.error_text"),
                message: t("alert.add_web_link_error_message"),
                confirmText: "OK",
            })
            hideLoadingModal();
        }
    }, [])



    function handleContinuePress() {
        dismissKeyboard()
        showLoadingModal();
        webViewRef.current?.injectJavaScript(script);
    }


    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
                setKeyboardVisible(true);
                // console.log('Keyboard is shown');
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setKeyboardVisible(false);
                // console.log('Keyboard is hidden');
            }
        );

        // Cleanup function
        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        };
    }, []);
    return (
        <KeyboardAvoidingView
            style={styles.mainView}
            // contentContainerStyle={[{ height: isKeyboardVisible ? height - 10 : "100%" }]}
            keyboardVerticalOffset={80}
            behavior="translate-with-padding"
        // keyboardShouldPersistTaps="handled"
        >
            <CustomWebView
                source={{ uri: url }}
                script=""
                ref={webViewRef}
                // onNavigationStateChange={handleNavigationStateChange}
                onLoadStart={handleLoadStart}
                onLoad={handleLoadSuccess}
                onError={handleLoadError}
                onLoadProgress={onLoadProgress}
                onMessage={onMessageHandler}
                onOpenWindow={onOpenWindow}
            />
            <Pressable style={styles.bottomViewContainer} onPress={dismissKeyboard}>
                {/* Loading Bar */}
                {loading && (
                    <View style={styles.progressBarContainer}>
                        <Animated.View style={[styles.progressBar, animatedProgressStyle]} />
                    </View>
                )}
                <View style={styles.bottomViewContent}>

                    {/* Browser Toolbar */}
                    <View style={styles.toolbar}>
                        {/* Navigation Controls */}
                        <View style={styles.navControls}>
                            <View style={styles.navButton}>
                                <PressableIcon
                                    iconName={"chevron-left"}
                                    iconSize={36}
                                    iconColor={canGoBack ? colors.titleText : colors.inactiveBorder}
                                    onPress={goBack}
                                    disabled={!canGoBack}
                                />
                            </View>
                            <View style={styles.navButton}>
                                <PressableIcon
                                    iconName={"chevron-right"}
                                    iconSize={36}
                                    iconColor={canGoForward ? colors.titleText : colors.inactiveBorder}
                                    onPress={goForward}
                                    disabled={!canGoForward}
                                />
                            </View>

                            <View style={styles.navButton}>
                                <PressableIcon
                                    iconName={loading ? "close" : "refresh"}
                                    iconSize={30}
                                    iconColor={colors.titleText}
                                    onPress={reload}
                                />
                            </View>
                        </View>

                        {/* URL Bar */}
                        <View style={styles.urlBarContainer}>
                            <TextInput
                                style={styles.urlBar}
                                value={inputUrl}
                                onChangeText={setInputUrl}
                                onSubmitEditing={handleUrlSubmit}
                                placeholder="Search or enter address"
                                placeholderTextColor={colors.inactiveTabLabel}
                                returnKeyType="go"
                                autoCapitalize="none"
                                autoCorrect={false}
                            />
                        </View>
                    </View>
                    <View style={styles.buttonView}>
                        <PrimaryButton
                            labelText={t("general.listen_text").toUpperCase()}
                            onPress={handleContinuePress}
                            width={"100%"}
                            marginBottom={isKeyboardVisible ? 0 : 12} // There is already padding = 8 hence 12
                            marginTop={0}
                            hitSlop={10}
                            disabled={loading}
                        />
                    </View>
                </View>
            </Pressable>
        </KeyboardAvoidingView>
    );
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    mainView: {
        flex: 1,
        backgroundColor: colors.primaryBackground,
        borderTopColor: colors.inactiveBorder,
        borderTopWidth: 1,
    },
    contentContainer: {
        flex: 1,
    },
    textInput: {
        fontSize: 16,
        paddingVertical: Margins.l,
        paddingHorizontal: 10,
        flex: 1,
    },
    bottomViewContainer: {
        marginTop: 'auto',
        backgroundColor: colors.cardBackground,
        borderTopColor: colors.inactiveBorder,
        borderTopWidth: 1,
        // height: 120,
        width: "100%"
    },
    bottomViewContent: {
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    buttonView: {
        marginTop: Margins.xl,
        marginHorizontal: Margins.l,
        // marginBottom: Margins.l,
        // flex: 1
    },
    toolbar: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    navControls: {
        flexDirection: 'row',
        marginRight: 8,
        justifyContent: 'center',
        alignItems: 'center'
    },
    navButton: {
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 4,
        height: 36,
        width: 36
    },
    navButtonText: {
        fontSize: 18,
        fontWeight: '500',
        color: '#333',
    },
    disabledButton: {
        backgroundColor: '#f0f0f0',
    },
    disabledText: {
        color: '#ccc',
    },
    urlBarContainer: {
        flex: 1,
        marginRight: 8,
    },
    urlBar: {
        height: 36,
        backgroundColor: colors.cardBackground,
        borderRadius: 18,
        paddingHorizontal: 16,
        fontSize: 14,
        color: colors.titleText,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        borderWidth: 0.7,
        borderColor: colors.inactiveBorder,
    },
    webview: {
        flex: 1,
    },
    progressBarContainer: {
        height: 3,
        width: '100%',
        // backgroundColor: '#e0e0e0',
        overflow: 'hidden',
        borderRadius: 2,
        marginBottom: 8,
    },
    progressBar: {
        height: '100%',
        backgroundColor: colors.primaryColor, // Pick your brand color
        borderRadius: 2,
    },
});

