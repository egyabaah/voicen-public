import React from "react"
import { View } from "react-native"
import Svg, { Path } from "react-native-svg"
import { TColorObject } from "../ui/colors"
import { TSearchIconProps } from "../../types/props"
import { useTheme } from "@/src/contexts/ThemeContext";

export default function SearchCircleIcon(props: TSearchIconProps) : React.JSX.Element {
    const { colors } = useTheme();
    return (
        <View style={props.style}>
            <Svg height={30} width={30}>
                <Path
                    d="m27.9999 51.9063c13.0547 0 23.9064-10.8282 23.9064-23.9063 0-13.0547-10.8751-23.9063-23.9298-23.9063-13.0782 0-23.8828 10.8516-23.8828 23.9063 0 13.0781 10.8281 23.9063 23.9062 23.9063zm0-3.9844c-11.0625 0-19.8985-8.8594-19.8985-19.9219 0-11.0391 8.8126-19.9219 19.8751-19.9219 11.039 0 19.9218 8.8828 19.9454 19.9219.0235 11.0625-8.8829 19.9219-19.922 19.9219zm-2.4375-13.5c1.8281 0 3.5156-.5625 4.9453-1.5l5.7656 5.789c.4454.4454.8907.6094 1.4297.6094.9141 0 1.5938-.6797 1.5938-1.664 0-.4454-.211-.8907-.5391-1.2188l-5.8359-5.8359c1.0312-1.4766 1.6406-3.2579 1.6406-5.2032 0-4.9453-4.0547-9-9-9-4.9688 0-9.0234 4.0547-9.0234 9 0 4.9688 4.0546 9.0235 9.0234 9.0235zm0-2.6016c-3.5156 0-6.4219-2.9062-6.4219-6.4219 0-3.4687 2.9063-6.375 6.4219-6.375 3.4688 0 6.375 2.9063 6.375 6.375 0 3.5157-2.9062 6.4219-6.375 6.4219z"
                    scale={0.54}
                    fill={colors.primaryColor}
                />
        </Svg>
        </View>
    )
}