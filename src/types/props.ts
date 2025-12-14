import { SheetSize, TrueSheet } from "@lodev09/react-native-true-sheet";
import { Session, User } from "@supabase/supabase-js";
import { ReactNode } from "react";
import { ColorValue, DimensionValue, FlexAlignType, GestureResponderEvent, Insets, StyleProp, TextInput, ViewStyle, TextStyle } from "react-native";
import { EntryExitAnimationFunction, BaseAnimationBuilder, SharedValue } from "react-native-reanimated";
import { TNotesColorObject } from "../components/ui/colors";
import Book from "../data/wmdb/models/Book";
import Library from "../data/wmdb/models/Library";
import Note from "../data/wmdb/models/Note";
import { DocumentSourceType, SupportedMimeTypes } from "./mimeTypes";
import { TIconTypes, TVoiceObject } from "./types";
import { WebViewMessageEvent } from "react-native-webview";
import { BookFields } from "../data/wmdb/enums/ModelFields";
import { ReanimatedKeyframe } from "react-native-reanimated/lib/typescript/layoutReanimation/animationBuilder/Keyframe";
import { ThemeMode, VoiceFilters } from "./Enums";
import { PressableEvent } from "react-native-gesture-handler/lib/typescript/components/Pressable/PressableProps";
import { WebViewErrorEvent, WebViewNavigation, WebViewNavigationEvent, WebViewProgressEvent, WebViewSource } from "react-native-webview/lib/WebViewTypes";
import { MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";

export type TAddOptionItemCardProps = {
    title: string,
    subtitle?: string,
    iconName?: string,
    position: number,
    onPress?: ()=>void,
    noImageBackground?: boolean
}
export type TThemeItemCardProps = {
    title: string,
    subtitle?: string,
    iconName?: keyof typeof MaterialCommunityIcons.glyphMap,
    position: number,
    onPress?: ()=>void,
    noImageBackground?: boolean,
    backgroundColor?: ColorValue,
    active?: boolean
}
export type TThemeOption = { labelKey: string; value: ThemeMode, iconName: keyof typeof MaterialCommunityIcons.glyphMap };
export type TDownloadProgressItemCardProps = {
    bookId: string,
    type: "download" | "upload",
    isActive: boolean,
    progress: number,
    noImageBackground?: boolean,
}

export type THomeCardSquareProps = {
    iconName?: string,
    backgroundColor?: string,
    title: string,
    subtitle?: string,
    onPress?: ()=>void
}

export type TFileListItemProps = {
    filename: string,
    fileType: SupportedMimeTypes,
    sourceType?: DocumentSourceType,
    fileSize: number,
    dateAdded: Date,
    readProgress: number,
    uri: string | null,
    bookId: string,
    remoteUrl: string | null,
    isLastItem? : boolean,
    isFirstItem? : boolean,
    position: number
    iconName?: string,
    iconType?: TIconTypes,
    onPress?: ()=>void
}
export type TSettingListItemProps = {
    name: string,
    isLastItem? : boolean,
    isFirstItem? : boolean,
    iconName?: string,
    iconType?: TIconTypes,
    onPress?: ()=>void,
    borderCorners?: boolean,
    dropDownLabel?: string,
    color?: ColorValue
}
export type TAppLanguageListItemProps = {
    name: string,
    languageCode: string,
    isChecked: boolean,
    onPress?: ()=>void,
    // color?: ColorValue
}
export type TMenuListItemProps = {
    name: string,
    iconName: string,
    iconType?: TIconTypes,
    onPress?: ()=>void,
    color?: ColorValue
}
export type TSettingsGroupView = {
    title: string,
    // items?: TSettingListItemProps[],
    children: ReactNode
}
export type TVoiceListItemProps = {
    countryName?: string;
    isLastItem?: boolean,
    /** Country iso code */
    cc: string,
    position: number,
    // is_Offline?: boolean,
    // is_Premium?: boolean,
    // gender?: boolean,
    name?: string,
    SvgFlag: React.ReactNode,
    voiceInfo: TVoiceObject,
    isSelected?: boolean,
    onPress?: (voiceInfo: TVoiceObject)=>void
}

export type TListCardViewProps = {
    // TODO: Must change from any
    data: Book[],
    title: string,
    columnToObserve: BookFields,
    entering?: BaseAnimationBuilder | typeof BaseAnimationBuilder | EntryExitAnimationFunction | ReanimatedKeyframe;
    exiting?: BaseAnimationBuilder | typeof BaseAnimationBuilder | EntryExitAnimationFunction | ReanimatedKeyframe;
}

export type TFileListCardProps = {
    data: Book[],
}

export type TMemoizedFileIconProps = {
    iconName: string,
    iconType: TIconTypes,
    iconSize?: number
}

export type TLanguageCardViewProps = {
    // TODO: Must change from any
    data: TVoiceObject[],
    title: string,
    isExpanded?: false,
    /** Country iso code */
    cc?: string,
    filter?: VoiceFilters,
    /** Language bcr47 code */
    language: string,
    locale: string
}

export type TBSTopMenuProps = {
    activeFilter: VoiceFilters,
    onFilterPress: (filter: VoiceFilters)=>void
}

export type TFileListItemCard = {
    iconName? : string
}

export type TMainHeaderProps = {
    shouldShowSearchMenu?: boolean,
    shouldShowSearchBar?: boolean,
    shouldShowSearchIcon?: boolean,
    title?: string
    
}
export type TStackHeaderProps = {
    shouldShowSearchMenu?: boolean,
    shouldShowSearchBar?: boolean,
    shouldShowSearchIcon?: boolean,
    title?: string,
    headerRight?: React.JSX.Element
    // headerRight: React.JSX.Element
    
}

export type TAuthStackParamList = {
    Onboarding: undefined;
    Signup: undefined;
    Login: undefined;
    ResetPassword: undefined;
};

// export type TOnboardingProps = StackScreenProps<TAuthStackParamList, "Onboarding">
// export type TSignUpProps = StackScreenProps<TAuthStackParamList, "Signup">
// export type TLoginProps = StackScreenProps<TAuthStackParamList, "Login">
// export type TResetPasswordProps = StackScreenProps<TAuthStackParamList, "ResetPassword">

export type TAuthenticatedStackParamList = {
    MainBottomTabNavigator: undefined;
    PDFViewerScreen: undefined;
    TextScreen: undefined;
    // Onboarding: undefined;
    // Signup: undefined;
    // Login: undefined;
};

// export type TMainBottomTabNavigatorProps = StackScreenProps<TAuthenticatedStackParamList, "MainBottomTabNavigator">
// export type TPDFViewerScreenProps = StackScreenProps<TAuthenticatedStackParamList, "PDFViewerScreen">
// export type TTextScreenProps = StackScreenProps<TAuthenticatedStackParamList, "TextScreen">


export type TRootBottomTabParamList = {
    Home: undefined;
    Add: undefined;
    Library: undefined;
    Notes: undefined;
    Text: undefined
}

export type THeaderRightProps = {
    shouldShowSearchIcon?: boolean,
    shouldShowSearchMenu?: boolean,
    onPressSearchIcon?: () => void
}

export type TSearchIconProps = {
    style?: StyleProp<TextStyle>
}

export type THeaderTitleProps = {
    title?: string
}

export type TDefaultFABProps = {
    title: string,
    style?: StyleProp<ViewStyle>
}

export type TIconNameType = 
    | { materialCommunity: true; iconName: keyof typeof MaterialCommunityIcons.glyphMap }
    | { materialCommunity?: undefined; iconName: keyof typeof MaterialIcons.glyphMap }

export type TPressableIconProps = {
    iconSize?: number,
    iconColor: ColorValue,
    iconStyle?: StyleProp<TextStyle>,
    iconComponent?: React.JSX.Element,
    pressableStyle?: StyleProp<ViewStyle>,
    hitSlop?: number | Insets | null | undefined
    rippleColor?: ColorValue,
    label?: string,
    onPress?: ((event: GestureResponderEvent | PressableEvent) => void),
    rippleDuration?: number,
    shouldUseRNGestureHandler?: boolean,
    disabled?: boolean
} & TIconNameType

export type TNoteItemCardProps = {
    title: string,
    bookTitle?: string,
    color?: ColorValue,
    position: number,
    noteId: string,
    note: string,
    date: string,
}

export type TNoteDetailScreen = {
    noteId: string
}

export type TTabLabelProps = {
    focused: boolean, 
    color: string, 
    label: string
    children: string
    // children: string
}

export type TTabIconProps = {
    focused: boolean, 
    activeName: keyof typeof MaterialCommunityIcons.glyphMap, 
    inactiveName: keyof typeof MaterialCommunityIcons.glyphMap
}

export type TReadAlongTextProps = {
    text: string,
    currentStartPosition: number
    currentEndPosition: number,
    isActive: boolean | undefined,
    pageIndex: number,
    sentenceIndex: number,
    bookId: string,
    onPress?: (() => void),
}

export type AuthProps = {
    user: User | null,
    session: Session | null,
    initialized?: boolean,
    isLoading?: boolean,
    signOut?: () => void
}

export type THighlightMarkerProps = {
    currentPageIndex: number,
    currentSentenceIndex: number,
    currentWordStartIndex: number,
    currentWordEndIndex: number
}

export type TRippleViewProps = {
    isPressedIn: boolean,
    color?: ColorValue,
    duration?: number
}

export type TFormTextInputProps = {
    setInputValue: React.Dispatch<React.SetStateAction<string>>,
    inputValue: string,
    mainLabel: string,
    supportingText?: string,
    iconName?: string,
    supportingTextColor?:  ColorValue,
    borderColor?:  ColorValue,
    /** username-new - Android only */
    autoCompleteMode?: "current-password" | "new-password" | "username" | "username-new",
    inputMode?: "email" | "text",
    enterKeyHint?: "enter" | "done" | "next" | "search" | "send",
    onSubmitEditing?: (()=>void),
    textInputRef : React.RefObject<TextInput | null>,
    nativeID?: string
}

export type TButtonProps = {
    labelText: string,
    width?: DimensionValue,
    onPress: ((event: GestureResponderEvent) => void),
    roundedCorners?: boolean,
    marginTop?: DimensionValue,
    marginBottom?: DimensionValue,
    marginLeft?: DimensionValue,
    marginRight?: DimensionValue,
    textColor?: ColorValue,
    alignSelf?: "auto" | FlexAlignType | undefined,
    borderColor?: ColorValue,
    pressableStyle?: StyleProp<ViewStyle>,
    disabled?: boolean,
    hitSlop?: number,
}

export type TBottomSheetButtonProps = {
    labelText: string,
    width?: DimensionValue,
    onPress: ((event: GestureResponderEvent | PressableEvent) => void),
    roundedCorners?: boolean,
    marginTop?: DimensionValue,
    marginBottom?: DimensionValue,
    marginLeft?: DimensionValue,
    marginRight?: DimensionValue,
    textColor?: ColorValue,
    alignSelf?: "auto" | FlexAlignType | undefined,
    borderColor?: ColorValue,
    activeBorderColor?: ColorValue,
    isActive?: boolean,
    height?: DimensionValue,
    paddingHorizontal?: DimensionValue,
    paddingVertical?: DimensionValue
    iconColor?: ColorValue,
    iconSize?: number,
    iconStyle?: StyleProp<TextStyle>,
    rippleDuration?: number,
    rippleColor?: ColorValue,

} & TIconNameType

export type TIntroTextProps = {
    title: string,
    subtitle: string
}

export type TBaseBottomSheetProps = {
    children?: ReactNode,
    shouldUseScrollView?: boolean,
    style?: StyleProp<ViewStyle>,
    // sheetRef: React.RefObject<TrueSheet>,
    // sheetRef: React.RefObject<OBottomSheetModal>,
    stickyHeaderIndices?: number[],
    snapPoints?: (string | number)[],

};
export type TBaseTrueBottomSheetProps = {
    children?: ReactNode,
    topComponent?: ReactNode,
    shouldUseScrollView?: boolean,
    style?: StyleProp<ViewStyle>,
    sheetRef: React.RefObject<TrueSheet>,
    // sheetRef: React.RefObject<BottomSheetModal>,
    stickyHeaderIndices?: number[],
    snapPoints?: SheetSize[],
    backgroundColor?: ColorValue,
    onPresent?: ()=>void,
    onDismiss?: ()=>void,
    onHeightChange?: (height: number)=>void
};

export type TBaseDocumentViewerProps = {
    bookId: string,
    uri: string,
    totalPageCount?: number,
    language?: string
}

export type TWebViewOnScrollNativeEvent = {
    nativeEvent: {
        contentOffset: { y: number };
        contentSize: { height: number };
        layoutMeasurement: { height: number };
    };
};

export type TProccessPageHtmlResults = {
    html: string;
    title: string;
    success: boolean;
}

export type TCustomWebViewProps = {
    source: WebViewSource;
    uri?: string;
    script: string;
    onLoad?: (event: WebViewNavigationEvent) => void;
    onScroll?: (event: TWebViewOnScrollNativeEvent) => void;
    onMessage?: (event: WebViewMessageEvent) => Promise<void | TProccessPageHtmlResults>;
    onNavigationStateChange?: (event: WebViewNavigation) => void;
    onLoadStart?: (event: WebViewNavigationEvent) => void;
    onLoadEnd?: (event: WebViewNavigationEvent | WebViewErrorEvent) => void;
    onLoadProgress?: (event: WebViewProgressEvent) => void;
    onError?: (event: WebViewErrorEvent) => void;
    onOpenWindow?: (targetUrl: string) => void;
}

export type TDocumentViewerProps = TBaseDocumentViewerProps & {
    pageCount: number;
    isPdf?: boolean;
}

export type TDefBottomSheetProps = {
    // sheetRef: React.RefObject<BottomSheetModal>
}

export type TSliderProps = {
    sliderLength: number;
    knobSize: number;
    onValueChange?: (value: number) => void;
    maxValue?: number;
    minValue?: number;
    decimalPlaces?: number;
    step?: number,
    sliderTintColor?: ColorValue,
    progressTintColor?: ColorValue,
    text?: SharedValue<string>,
    initialValue?: number,
    textOffset?: number
}
export type TSliderRef = {
    increaseValue: () => void;
    decreaseValue: () => void;
}

export type TBaseSliderProps = TSliderProps & {
    isVertical?: boolean;
    // ref?: TSliderRef
}

export type TSliderAnimatedTextViewProps = {
    onAddButtonPress: ()=>void;
    onMinusButtonPress: ()=>void;
    text: SharedValue<string>;
    label: string;
    marginTop?: DimensionValue
}

export type TMainPlayerProps = {
    bookId: string;
    setModalVisible: (value: boolean)=>void;
    language?: string;
}

export type TMainPlayerRef = {
    dismissBottomSheetModal: ()=>void;
}

export type TMainPlayerCustomPressableProps = {
    onPress: ()=>void,
    /** country code iso for svg */
    cc?: string
}

export type TNoItemViewProps = {
    text: string,
    textComponent?: React.JSX.Element,
    onPress?: ()=>void
}

export type TLibraryListProps = {
    ListHeaderComponent?: React.JSX.Element,
    data: Library[]
}

export type ColorSwatchProps = {
    colors: TNotesColorObject;                  // Array of color strings (e.g., hex codes)
    onSelect: (color: ColorValue) => void;  // Function to handle color selection
    selectedColor?: ColorValue;             // Currently selected color (optional)
}

export type TDefaultModalProps = {
    visible: boolean,
    changeVisibility: (value: boolean)=>void,
    onDismissModal?: ()=>void,
    children?: ReactNode,
    dismissModalOnOutsidePress?: boolean
}

export type TAddTextInputDialogProps = TDefaultModalProps & {
    onSave: (title: string)=>Promise<void>
}
export type TAddWebInputDialogProps = TDefaultModalProps & {
    onOpen: (url: string)=>Promise<void>
}

export type TAlertDialogProps = TDefaultModalProps & {
    title?: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm?: () => void;
    onCancel?: () => void;
};
// export type TBaseDialogModalProps = TDefaultModalProps & {
//     height?: number
// }

export type TAddNoteModalProps = TDefaultModalProps & {
    note?: Note,
}
export type TAddNoteFABProps = {
    onPress: ()=>void,
    
}

export type TLoadingModalProps = TDefaultModalProps & {
    disableClosePressable?: boolean,
    loadingText?: string
}

export type TDownloadQueueItem = {
    id: string;
    type: 'upload' | 'download';
    // isActive?: boolean;
    // progress?: number;
}

export type TProgressBarProps = {
    bookId: string;
    shouldShowTimer?: boolean
}

export type TAdProviderProps = {
    children: ReactNode; // Accepts React child components
}

export enum ScannedImageSource  {
    Camera = 'camera',
    Gallery = 'gallery'
}
export interface ScannedImage {
    uri: string;
    width: number;
    height: number;
    source: ScannedImageSource;
}

export type CameraViewProps = {
    onCameraInitialized?: () => void,
    onImageScanned: (image: ScannedImage) => void,
    onPreviewMode: () => void,
    onClose: () => void,
    scannedImages: ScannedImage[]
}

export type ScannerPreviewScreenProps = {
    scannedImages: ScannedImage[];
}

// Base interface for common props
export interface BasePreviewProps {
    scannedImages: ScannedImage[];
    onUpdateImages: (images: ScannedImage[]) => void;
    onCameraMode: () => void;
    onProcess: () => void;
}

// Props specific to PreviewView (Grid view)
export interface PreviewViewProps extends BasePreviewProps {
    onCropImage: (index: number) => void;
    onRemoveImage: (index: number) => void;
}

// Props specific to PreviewParallaxView (Carousel view)
export interface PreviewParallaxViewProps extends BasePreviewProps {
    onCropImage: (index: number) => void;
    onRemoveImage: (index: number) => void;
    progress: SharedValue<number>;
}