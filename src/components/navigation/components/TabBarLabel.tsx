import { TTabLabelProps } from "@/src/types/props";
import { StyleSheet, Text } from "react-native";
import { TColorObject } from "../../ui/colors";
import { Margins } from "../../ui/styles/styles";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

export default function TabBarLabel(props: TTabLabelProps) {
    const { colors } = useTheme();
    return(
    <Text style={{
        fontFamily: props.focused ?  "Poppins-SemiBold" : "Poppins-Regular",
        fontSize: props.focused ? 13 : 13,
        color: props.focused ? colors.primaryColor : colors.inactiveTabLabel,
        marginBottom: Margins.zero,
        padding: 0
        // color: props.focused ? "#111111" : "#8E8E8F"
    }}>
        {props.label}
    </Text>
    // 8E8E8F
)}

const styles = StyleSheet.create({
    tabBarLabel: {
        fontSize: 12
    },
    tabBar: {
        height: 56,
        // marginTop: 50,
    },
})