import { ColorValue } from "react-native";

export type TColorObject = {
    primaryText: ColorValue,
    activeTabIconBackground: ColorValue,
    mainText: ColorValue,
    secondaryText: ColorValue,
    primaryBackground: ColorValue,
    bottomTabHeaderColor: ColorValue,
    primaryColor: ColorValue,
    accentColor: ColorValue,
    searchBackground: ColorValue,
    secondaryBackground: ColorValue,
    inactiveTabLabel: ColorValue,
    activeTabLabel: ColorValue,
    searchPlaceHolderText: ColorValue,
    searchText: ColorValue,
    titleText: ColorValue,
    subtitleText: ColorValue,
    iconInactiveTint: ColorValue,
    danger: ColorValue,
    cardBackground: ColorValue,
    listBottomDivider: ColorValue,
    normalIcon: ColorValue,
    inactiveBorder: ColorValue,
    rippleColor: ColorValue,
    primaryButtonText: ColorValue,
    loadingModalBackground: ColorValue,
    gold: ColorValue,
    mainHeader: ColorValue,
    successColor: ColorValue
};
export type TNotesColorObject = {
    pink: ColorValue,
    tomato: ColorValue,
    green: ColorValue,
    yellow: ColorValue,
    blue: ColorValue,
    purple: ColorValue,
};

type TGeneralColorObject = {
    listBottomDivider: ColorValue,
    white: ColorValue,
    black: ColorValue,
    bottomTabHeaderBorderBottom: ColorValue,
    rippleColor: ColorValue,
    gray: ColorValue,
    gold: ColorValue,
    inactiveBorder: ColorValue
}

type TColorModeObject = {
    light: TColorObject,
    dark: TColorObject,
    general: TGeneralColorObject
};



const Colors : TColorModeObject = {
    light: {

        //OTHER GREENS
        //rgb(34, 134, 119)
        // rgb(178, 213, 207)

        primaryText: "red",
        // background: "",
        mainText: "",
        secondaryText: "",
        // primaryBackground: "#F0F8FF",
        primaryBackground: "#F9F9F9",
        bottomTabHeaderColor: "#FFFFFF",
        primaryColor: "#245F96",
        // primaryColor: "#245F96",
        // primaryColor: "#247B96",
        // primaryColor: "#247296",
        // primaryColor: "#557D9F",
        // primaryColor: "#008080",
        // primaryColor: "#000068",
        // primaryColor: "#000042",
        // primaryColor: "#000053",
        // accentColor: "#20B2AA",
        accentColor: "#3c6ea1",
        // background: "#F0FFF0"
        // background: "#7FFFD4"
        activeTabIconBackground: "#599ad740",
        // activeTabIconBackground: "#d7ffd7",
        searchBackground: "#F6F5F3",
        secondaryBackground: "#d6e6f5",
        inactiveTabLabel: "#777777",
        activeTabLabel: "#111111",
        searchPlaceHolderText: "#777777",
        searchText: "#333333",
        titleText: "#333333",
        subtitleText: "#666666",
        iconInactiveTint: "#7C7C7C",
        danger: "red",
        // primaryText: "red",
        // // background: "",
        // mainText: "",
        // secondaryText: "",
        // primaryBackground: "#F0F8FF",
        // bottomTabHeaderColor: "#FFFFFF",
        // primaryColor: "#008080",
        // accentColor: "#20B2AA",
        // // background: "#F0FFF0"
        // // background: "#7FFFD4"
        // background: "#d7ffd7",
        // searchBackground: "#F6F5F3",
        // mainBackground: "honeydew",
        cardBackground: "#FFFFFF",
        listBottomDivider: "#C8C7CC",
        normalIcon: "#000000",
        inactiveBorder: "#e0e0e0",
        rippleColor: "#599ad740",
        primaryButtonText: "#FFFFFF",
        loadingModalBackground:"#FFFFFF",
        gold: "#EFBF04",
        mainHeader: "#FFFFFF",
        successColor: "#22C55E"
    },
    dark: {
        primaryText: "#FBFBFB", // hsl(0, 0%, 98.5%)
        activeTabIconBackground: "#444444", // hsl(0, 0%, 26.9%)
        mainText: "#FBFBFB", // hsl(0, 0%, 98.5%)
        secondaryText: "#B5B5B5", // hsl(0, 0%, 70.8%)
        primaryBackground: "#252525", // hsl(0, 0%, 14.5%)
        bottomTabHeaderColor: "#0F0F0F", // hsl(0, 3%, 6%)
        primaryColor: "#245F96", // keeping your primary
        accentColor: "#3c6ea1", // keeping your accent
        searchBackground: "#343434", // hsl(0, 0%, 20.5%)
        secondaryBackground: "#444444", // hsl(0, 0%, 26.9%)
        inactiveTabLabel: "#B5B5B5", // hsl(0, 0%, 70.8%)
        activeTabLabel: "#FBFBFB", // hsl(0, 0%, 98.5%)
        searchPlaceHolderText: "#B5B5B5", // hsl(0, 0%, 70.8%)
        searchText: "#FBFBFB", // hsl(0, 0%, 98.5%)
        titleText: "#FBFBFB", // hsl(0, 0%, 98.5%)
        subtitleText: "#B5B5B5", // hsl(0, 0%, 70.8%)
        iconInactiveTint: "#8E8E8E", // hsl(0, 0%, 55.6%)
        danger: "#FF6B6B", // hsl(22, 100%, 70%)
        cardBackground: "#343434", // hsl(0, 0%, 20.5%),
        listBottomDivider: "#C8C7CC", // hsl(0, 0%, 22.7%)
        normalIcon: "#FFFFFF", // hsl(0, 0%, 100%) 
        inactiveBorder: "#3d3d3d", // hsl(0, 0%, 23.5%)
        rippleColor: "#599ad740",
        primaryButtonText: "#FFFFFF",
        loadingModalBackground:"#252525",
        gold: "#EFBF04",
        mainHeader: "#343434",
        successColor: "#22C55E"
    },
    general: {
        listBottomDivider: "#C8C7CC",
        white: "#FFFFFF",
        black: "black",
        bottomTabHeaderBorderBottom: "#D8D8D8",
        // rippleColor: "#3786cf1E",
        rippleColor: "#599ad740",
        // rippleColor: "#00FF001E",
        gray: "gray",
        gold: "#EFBF04",
        // inactiveBorder: "#f8f8f8"
        inactiveBorder: "#e0e0e0"
    }
};

export default Colors;

export const NotesColors : TNotesColorObject = {
    pink: "#FD99FF",
    tomato: "#FF9E9E",
    green: "#91F48F",
    yellow: "#FFF599",
    blue: "#9EFFFF",
    purple: "#B69CFF"
}