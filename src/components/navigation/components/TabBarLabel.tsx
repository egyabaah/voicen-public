import { TTabLabelProps } from "@/src/types/props";
import { StyleSheet, Text } from "react-native";
import Colors from "../../ui/colors";
import { Margins } from "../../ui/styles/styles";

export default function TabBarLabel(props: TTabLabelProps) {
    return(
    <Text style={{
        // fontWeight: props.focused? "bold" : "normal",
        fontFamily: props.focused ?  "Poppins-SemiBold" : "Poppins-Regular",
        // fontFamily: "Poppins-SemiBold",
        fontSize: props.focused ? 13 : 13,
        // color: props.focused ? Colors.light.activeTabLabel : Colors.light.inactiveTabLabel,
        color: props.focused ? Colors.light.primaryColor : Colors.light.inactiveTabLabel,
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