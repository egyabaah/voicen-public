import { BottomTabHeaderProps, BottomTabScreenProps } from "@react-navigation/bottom-tabs"
import { ColorValue, StyleProp, ViewStyle } from "react-native"

export type TAddOptionItemCardProps = {
    title: string,
    subtitle?: string,
    iconName?: string,
    position: number
}

export type THomeCardSquareProps = {
    iconName?: string,
    backgroundColor?: string,
    title: string,
    subtitle?: string
}

export type TFileListItemProps = {
    isLastItem? : boolean,
    iconName? : string,
    position : number
}

export type TListCardViewProps = {
    // TODO: Must change from any
    data: any[],
    title: string
}

export type TFileListItemCard = {
    iconName? : string
}

export type TMainHeaderProps = BottomTabHeaderProps & {
    shouldShowSearchMenu?: boolean,
    shouldShowSearchBar?: boolean,
    shouldShowSearchIcon?: boolean,
    title?: string
    
}

export type TRootBottomTabParamList = {
    Home: undefined;
    Add: undefined;
    Library: undefined;
    Notes: undefined
}

export type THomeBottomTabProps = BottomTabScreenProps<TRootBottomTabParamList, "Home">
export type TAddBottomTabProps = BottomTabScreenProps<TRootBottomTabParamList, "Add">
export type TLibraryBottomTabProps = BottomTabScreenProps<TRootBottomTabParamList, "Library">
export type TNotesBottomTabProps = BottomTabScreenProps<TRootBottomTabParamList, "Notes">

export type THeaderRightProps = {
    shouldShowSearchIcon?: boolean,
    shouldShowSearchMenu?: boolean,
    onPressSearchIcon?: () => void
}

export type TSearchIconProps = {
    style?: StyleProp<ViewStyle>
}

export type THeaderTitleProps = {
    title?: string
}

export type TDefaultFABProps = {
    title: string,
    style?: StyleProp<ViewStyle>
}
export type TPressableIconProps = {
    pressableStyle?: StyleProp<ViewStyle>,
    iconName: string,
    iconSize: number,
    iconColor: ColorValue,
    iconStyle?: StyleProp<ViewStyle>
}

export type TNoteItemCardProps = {
    title: string,
    bookTitle?: string,
    color?: ColorValue,
    position: number
}