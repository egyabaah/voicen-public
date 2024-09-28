import React from "react";
import { DimensionValue, Image } from "react-native";
import { SvgXml } from "react-native-svg";
import { Flags } from "../others/flags";

type TFlagSvgProps = {
    /** Country iso code */
    cc: string;
    width: number | `${number}%`;
    height: number | `${number}%`;
}
export default function FlagSvg(props: TFlagSvgProps): React.JSX.Element {
    const cc = props.cc.toLowerCase();
    const shouldUseImage = cc === "es";
    return (
        shouldUseImage ?
            <Image source={require("../../assets/country_flags/es.png")} style={{ width: props.width, height: props.height }} resizeMode="cover" resizeMethod="resize" />
                :
            <SvgXml xml={Flags[cc]} width={props.width} height={props.height} scaleY={1.35} />
    )
}