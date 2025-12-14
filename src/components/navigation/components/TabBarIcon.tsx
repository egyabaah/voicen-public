import { TTabIconProps } from "@/src/types/props";
import MaterialCommunityIcon from "../../icons/DefMaterialCommunityIcon";
import { Platform, StyleSheet, View } from "react-native";
import { TColorObject } from "../../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

const isAndroid = Platform.OS === "android";

export default function TabBarIcon (props: TTabIconProps){
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    return (
        <View style={styles.iconView}>
            <View style={props.focused && isAndroid? styles.iconFocused : null}>

                <MaterialCommunityIcon 
                    name={props.focused ? props.activeName : props.inactiveName || props.activeName} 
                    iconColor={props.focused? colors.primaryColor : colors.inactiveTabLabel}
                    // style={props.focused? styles.iconFocused : null}
                    size={24}
                />
            </View>
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    iconView: {
        height: 24, 
        justifyContent: "center",
        borderRadius: 50,
        // width: 50,
        // overflow: "hidden"
        
        // padding: 0 
    },
    iconFocused: {
        backgroundColor: colors.activeTabIconBackground,
        // paddingHorizontal: 30,
        // paddingVertical: 30,
        width: 55,
        borderRadius: 50,
        flex:1,
        // marginTop: 1,
        justifyContent: "center",
        alignContent: "center",
        alignItems: "center",
        // marginBottom: "auto",
        // marginTop: "auto",

    }
})