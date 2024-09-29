import { TTabIconProps } from "@/src/types/props";
import MaterialCommunityIcon from "../../icons/DefMaterialCommunityIcon";
import { StyleSheet, View } from "react-native";
import Colors from "../../ui/colors";

export default function TabBarIcon (props: TTabIconProps){
    return (
        <View style={styles.iconView}>
            <MaterialCommunityIcon 
                name={props.focused ? props.activeName : props.inactiveName || props.activeName} 
                iconColor={props.focused? Colors.light.primaryColor : Colors.light.inactiveTabLabel}
                style={props.focused? styles.iconFocused : null}
                size={24}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    iconView: {
        height: 24, 
        justifyContent: "center",
        borderRadius: 50,
        overflow: "hidden"
        
        // padding: 0 
    },
    iconFocused: {
        backgroundColor: Colors.light.activeTabIconBackground,
        paddingHorizontal: 17,
        // paddingVertical: 1,
        borderRadius: 50,
        flex:1,
        // marginTop: 1,
        justifyContent: "center",
        marginBottom: "auto",
        // marginTop: "auto",

    }
})