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
    mainBackground: ColorValue,
    inactiveTabLabel: ColorValue,
    activeTabLabel: ColorValue,
    searchPlaceHolderText: ColorValue,
    searchText: ColorValue,
    titleText: ColorValue,
    subtitleText: ColorValue
};
type TNotesColorObject = {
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
    rippleColor: ColorValue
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
        primaryColor: "#008080",
        accentColor: "#20B2AA",
        // background: "#F0FFF0"
        // background: "#7FFFD4"
        activeTabIconBackground: "#d7ffd7",
        searchBackground: "#F6F5F3",
        mainBackground: "#EFFFFE",
        inactiveTabLabel: "#777777",
        activeTabLabel: "#111111",
        searchPlaceHolderText: "#777777",
        searchText: "#333333",
        titleText: "#333333",
        subtitleText: "#666666"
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
        mainBackground: "honeydew",
        inactiveTabLabel: "",
        activeTabLabel: "",
        searchPlaceHolderText: "#777777",
        searchText: "#333333",
        titleText: "#333333",
        subtitleText: "#666666"

    },
    general: {
        listBottomDivider: "#C8C7CC",
        white: "#FFFFFF",
        black: "black",
        bottomTabHeaderBorderBottom: "#D8D8D8",
        rippleColor: "#00FF001E"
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