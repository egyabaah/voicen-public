import React, { useMemo, useState } from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";
import TrueBottomSheetView from "../views/TrueBottomSheetView";
import { TBaseTrueBottomSheetProps, TThemeOption } from "../../types/props";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";
import { ThemeMode } from "@/src/types/Enums";
import Colors, { TColorObject } from "../ui/colors";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { Margins } from "../ui/styles/styles";
import { useTranslation } from "react-i18next";
import ThemeItemCard from "../cards/ThemeItemCard";
import { LegendList, LegendListRenderItemProps } from "@legendapp/list";
import storage from "@/src/data/rnmmkv/storage";
import { THEME_STORAGE_KEY } from "../others/constants";


const themeOptions: TThemeOption[] = [
    { labelKey: "settings.theme_light", value: ThemeMode.LIGHT, iconName: "weather-sunny" },
    { labelKey: "settings.theme_dark", value: ThemeMode.DARK, iconName: "weather-night" },
    { labelKey: "settings.theme_system", value: ThemeMode.SYSTEM, iconName: "cellphone-settings" },
];

export default function ThemeBottomSheetView({ sheetRef }: TBaseTrueBottomSheetProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors, mode, setMode, clearPreference } = useTheme();
    const [savedTheme, setSavedTheme] = useState<ThemeMode | null>(storage.getString(THEME_STORAGE_KEY) as ThemeMode | null);
    const GeneralStyles = useGeneralStyles();
    const { t } = useTranslation();

    const handleSelect = (value: ThemeMode) => {
        if (value === ThemeMode.SYSTEM) {
            clearPreference();
        } else {
            setMode(value);
        }
        setSavedTheme(storage.getString(THEME_STORAGE_KEY) as ThemeMode | null);
        sheetRef.current?.dismiss();
    };

    const options = useMemo(() => themeOptions, []);

    const RenderVoiceList = ({item, index}: LegendListRenderItemProps<TThemeOption>) =>{
        const isActive = (item.value === savedTheme) || (item.value === ThemeMode.SYSTEM && ![ThemeMode.LIGHT, ThemeMode.DARK].includes(savedTheme as ThemeMode));
        return (
            <View>
                <ThemeItemCard 
                    title={t(item.labelKey)} 
                    position={0}
                    // subtitle="Ts"
                    iconName={item.iconName}
                    noImageBackground
                    onPress={() => handleSelect(item.value)}
                    backgroundColor={item.value === ThemeMode.DARK ? Colors.dark.cardBackground : item.value === ThemeMode.LIGHT ? Colors.light.cardBackground : colors.cardBackground}
                    active={isActive}
                />
            </View>
        )
    }

    return (
        <TrueBottomSheetView sheetRef={sheetRef} snapPoints={[400]}>
            <View style={styles.container}>
                <Text style={[GeneralStyles.titleText, { marginBottom: Margins.l, color: colors.titleText }]}>
                    {t("settings.theme").toUpperCase()}
                </Text>
                <LegendList
                    data={options}
                    renderItem={RenderVoiceList}
                    estimatedItemSize={70}
                    nestedScrollEnabled
                    extraData={savedTheme}
                    recycleItems
                    // renderScrollComponent={ScrollView}
                    // estimatedItemSize={50}
                    // nestedScrollEnabled
                    // renderScrollComponent={ScrollView}
    
                />
            </View>
        </TrueBottomSheetView>
    );
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        paddingHorizontal: Margins.l,
        paddingVertical: Margins.l,
        backgroundColor: colors.primaryBackground,
        gap: Margins.m,
    },
    option: {
        paddingVertical: Margins.m,
        paddingHorizontal: Margins.m,
        borderRadius: 10,
        backgroundColor: colors.cardBackground,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderWidth: 1,
        borderColor: colors.inactiveBorder,
    },
    optionActive: {
        borderColor: colors.primaryColor,
    },
});
