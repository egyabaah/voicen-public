import React from "react";
import { DimensionValue } from "react-native";
// import { SvgXml } from "react-native-svg";
import { SvgCss } from "react-native-svg/css";
import { Flags } from "../others/flags";
import { Image } from 'expo-image';
import FlagsImg, { CountryCode } from "@/src/assets/country_flags";

type TFlagSvgProps = {
    /** Country iso code */
    cc: string;
    width: number | `${number}%`;
    height: number | `${number}%`;
}
export default function FlagSvg(props: TFlagSvgProps): React.JSX.Element {
    const cc = props.cc.toLowerCase() as CountryCode;
    const shouldUseImage = cc === "es";
    const source = "../../assets/country_flags/png100px/" + cc + ".png"
    return (
        <Image source={FlagsImg[cc]} style={{ width: props.width, height: props.height }} contentFit="cover" />
    )
    // return (
    //     shouldUseImage ?
    //         <Image source={require("../../assets/country_flags/es.png")} style={{ width: props.width, height: props.height }} contentFit="cover"/>
    //         // <Image source={require("../../assets/country_flags/es.png")} style={{ width: props.width, height: props.height }} resizeMode="cover" resizeMethod="resize" />
    //         :
    //         // <Image source={{uri: encodedFlag}} style={{ width: props.width, height: props.height }} contentFit="cover"/>
    //         <SvgCss xml={Flags[cc]} width={props.width} height={props.height} scaleY={1.35} />
    //         // <SvgXml xml={Flags[cc]} width={props.width} height={props.height} scaleY={1.35} />
    //         // <SvgXml xml={Flags[cc]} width={props.width} height={props.height} scaleY={1.35} />
    //         // <ExpoI
    // )
}