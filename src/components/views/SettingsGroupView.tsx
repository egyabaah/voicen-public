import { View, Text, StyleSheet } from "react-native";
import SettingListItem from "../list-items/SettingListItem";
import { FontStyles } from "../ui/styles/styles";
import { Margins } from "../ui/styles/styles";
import Colors, { TColorObject } from "../ui/colors";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { TSettingsGroupView } from "@/src/types/props";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";

export default function SettingsGroupView({title, children}: TSettingsGroupView) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const GeneralStyles = useGeneralStyles();
    return (
        <View>
            <View style={styles.titleView}>
                <Text style={[GeneralStyles.titleText, styles.title]}>{title}</Text>
            </View>
            
            <View style={styles.listItemView}>
                {children}
            </View>
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    scrollView: {
        backgroundColor: colors.primaryBackground,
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
        color: colors.subtitleText
    },
    listItemView: {
        backgroundColor: colors.cardBackground,
        marginHorizontal: Margins.m,
        overflow: "hidden",
        borderRadius: 12,
        // borderBottomColor: colors.listBottomDivider,
        // borderBottomWidth: 0.5
    }
})  