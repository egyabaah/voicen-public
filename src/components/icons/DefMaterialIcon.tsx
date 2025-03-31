import React from "react";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import Colors from "../ui/colors";
import { ColorValue, Platform, StyleProp, TextStyle, ViewStyle } from "react-native";

type TMaterialIconProps ={
    name: string,
    iosName?: string | undefined,
    iconColor?: number | ColorValue | undefined,
    style?: StyleProp<ViewStyle>,
    size?: number | undefined
}

export default function MaterialIcon(props: TMaterialIconProps): React.JSX.Element {
    return (
        // <F
        <MaterialIcons
            name={Platform.OS === 'ios' ? (props.iosName ? props.iosName : props.name) : props.name}
            color={props.iconColor ? props.iconColor : Colors.general.white}
            size={props.size ? props.size : 25}
            style={[props.style]}
            // solid={props.light ? false : true}
        />
    )
}