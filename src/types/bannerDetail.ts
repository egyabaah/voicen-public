import { ColorValue, ImageSourcePropType } from "react-native"


export type TBannerDetail = {
    title: string,
    subtitle?: string,
    color?: ColorValue,
    imageLink: ImageSourcePropType
}