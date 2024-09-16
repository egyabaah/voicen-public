const Styles = {
    listDividerBottomWidthIOS: 0.17,
    listDividerBottomWidthAndroid: 1
}

type TFontName = {
    Bold: string,
    SemiBold: string,
    Medium: string,
    Regular: string,
    Light: string,
}

const PoppinsFont : TFontName = {
    Bold: "Poppins-Bold",
    SemiBold: "Poppins-SemiBold",
    Medium: "Poppins-Medium",
    Regular: "Poppins-Regular",
    Light: "Poppins-Light",
}

export const FontStyles = {
    onboardingHeader: {
        fontName: PoppinsFont.Bold,
        fontSize: 26
    },
    header: {
        fontName: PoppinsFont.Bold,
        fontSize: 18
    },
    subheader: {
        fontName: PoppinsFont.SemiBold,
        fontSize: 20
    },
    body: {
        fontName: PoppinsFont.Regular,
        fontSize: 16
    },
    caption: {
        fontName: PoppinsFont.Light,
        fontSize: 14
    },
    button: {
        fontName: PoppinsFont.Medium,
        fontSize: 18
    },
    textButton: {
        fontName: PoppinsFont.Medium,
        fontSize: 16
    },
    navigationTab: {
        fontName: PoppinsFont.Medium,
        fontSize: 16
    },
    noteInput: {
        fontName: PoppinsFont.Regular,
        fontSize: 16
    },
    placeholder: {
        fontName: PoppinsFont.Light,
        fontSize: 14
    },
    inputText: {
        fontName: PoppinsFont.Regular,
        fontSize: 16
    },
    title: {
        fontName: PoppinsFont.Medium,
        fontSize: 15
    },
    subtitle: {
        fontName: PoppinsFont.Regular,
        fontSize: 14
    },
    bannerSubtitle: {
        fontName: PoppinsFont.Regular,
        fontSize: 16
    }
};


export const Margins = {
    /** 2 */
    xs: 2,
    /** 4 */
    s: 4,
    /** 5 */
    m: 5,
    /** 10 */
    l: 10,
    /** 20 */
    xl: 20,
    /** 35 */
    xxl: 35,
    /** zero */
    zero: 0
}