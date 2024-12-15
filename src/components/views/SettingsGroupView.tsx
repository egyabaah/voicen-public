import { View, Text, StyleSheet } from "react-native";
import SettingListItem from "../list-items/SettingListItem";
import { FontStyles } from "../ui/styles/styles";
import { Margins } from "../ui/styles/styles";
import Colors from "../ui/colors";
import GeneralStyles from "../ui/styles/generalStyles";
import { TSettingsGroupView } from "@/src/types/props";

export default function SettingsGroupView({title, children}: TSettingsGroupView) : React.JSX.Element {
    return (
        <View>
            <View style={styles.titleView}>
                <Text style={[GeneralStyles.titleText, styles.title]}>{title}</Text>
            </View>
            
            {/* <SettingListItem name="Change Password"/> */}
            <View style={styles.listItemView}>
                {/* {items.map((item, index) => {return <SettingListItem key={index} {...item}/>})} */}
                {children}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        backgroundColor: Colors.light.primaryBackground,
    },
    mainView: {
        flex: 1
    },
    scrollViewContentContainer: {
        paddingBottom: 100,
        // paddingTop: 10
    },
    titleView: {
        marginVertical: Margins.l,
    },
    title: {
        marginLeft: Margins.xl,
        fontFamily: FontStyles.subheader.fontName,
        fontSize: 12,
        color: Colors.light.subtitleText
    },
    listItemView: {
        backgroundColor: Colors.general.white,
        marginHorizontal: Margins.m,
        overflow: "hidden",
        borderRadius: 12,
        // borderBottomColor: Colors.general.listBottomDivider,
        // borderBottomWidth: 0.5
    }
})  