import { ColorValue } from "react-native";

type TColorObject = {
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
        primaryBackground: "#F2F2F2",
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
        danger: "red"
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
    },
    dark: {
        primaryText: "red",
        activeTabIconBackground: "",
        mainText: "",
        secondaryText: "",
        primaryBackground: "#F0F8FF",
        bottomTabHeaderColor: "#000000",
        primaryColor: "#008080",
        accentColor: "#20B2AA",
        searchBackground: "#F6F5F3",
        secondaryBackground: "honeydew",
        inactiveTabLabel: "",
        activeTabLabel: "",
        searchPlaceHolderText: "#777777",
        searchText: "#333333",
        titleText: "#333333",
        subtitleText: "#666666",
        iconInactiveTint: "#7C7C7C",
        danger: "red"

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