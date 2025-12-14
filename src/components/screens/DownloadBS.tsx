import storage from "@/src/data/rnmmkv/storage";
import { FlashList, ListRenderItem } from "@shopify/flash-list";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useMMKVNumber, useMMKVObject, useMMKVString } from "react-native-mmkv";
import { TBaseTrueBottomSheetProps, TDownloadQueueItem } from "../../types/props";
import DownloadProgressItemCard from "../cards/DownloadItemCard";
import { CURRENT_TRANSFER_ID_STORAGE_KEY, CURRENT_TRANSFER_PROGRESS_STORAGE_KEY, FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, IS_IOS } from "../others/constants";
import { TColorObject } from "../ui/colors";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { Margins } from "../ui/styles/styles";
import TrueBottomSheetView from "../views/TrueBottomSheetView";
import { useSync } from "../contexts/SyncContext";
import { LegendList, LegendListRef, LegendListRenderItemProps } from "@legendapp/list";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";



export default function DownloadBottomSheetView ({sheetRef, children}: TBaseTrueBottomSheetProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    const { t, i18n } = useTranslation();

    
    const [isSheetPresented, setIsSheetPresented] = useState(false);
    const { idsToBeUploaded, idsToBeDownloaded } = useSync();
    


    const handlePresent = () => {
        setIsSheetPresented(true);
    }
    const handleDismiss = () => {
        setIsSheetPresented(false);
    }

    // sheetRef.current?.
    
    const TopComponents = useMemo(() => {
        return(
            <View style={styles.topView}>
                {/* <Text style={[GeneralStyles.titleText, {marginLeft: Margins.l, color: Colors.light.subtitleText}]}>{t("settings.language").toUpperCase()}</Text> */}
                <Text style={[GeneralStyles.titleText, {marginLeft: Margins.xl, color: colors.subtitleText}]}>{"DOWNLOADS/UPLOADS".toUpperCase()}</Text>
            </View>
        );
    }, [])

    // const [idsToBeUploaded] = useMMKVObject<TDownloadQueueItem[]>(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, storage);
    // const [idsToBeDownloaded] = useMMKVObject<TDownloadQueueItem[]>(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, storage);
    const [currentTransferId] = useMMKVString(CURRENT_TRANSFER_ID_STORAGE_KEY, storage);
    const [currentTransferProgress] = useMMKVNumber(CURRENT_TRANSFER_PROGRESS_STORAGE_KEY, storage);


    // Merge the two lists
    // const [queueItems, setQueueItems] = useState([
    //     ...(idsToBeUploaded || []),
    //     ...(idsToBeDownloaded || [])
    // ]);

    const [queueItems, setQueueItems] = useState<TDownloadQueueItem[]>([]);

    useEffect(() => {
        setQueueItems([...(idsToBeUploaded || []), ...(idsToBeDownloaded || [])]);
    }, [idsToBeUploaded, idsToBeDownloaded]);

    const renderItem = useCallback(({ item }: LegendListRenderItemProps<TDownloadQueueItem>) => (
        <View>
            <DownloadProgressItemCard
                bookId={item.id}
                type={item.type}
                isActive={item.id === currentTransferId}
                progress={item.id === currentTransferId ? currentTransferProgress || 0 : 0} // You can manage active state as needed
            />
        </View>
    ), [currentTransferId, currentTransferProgress]);
    return (
        <TrueBottomSheetView 
            sheetRef={sheetRef} 
            shouldUseScrollView={true} 
            // stickyHeaderIndices={[1]}
            topComponent={TopComponents}
            backgroundColor={colors.cardBackground}
            onPresent={handlePresent}
            onDismiss={handleDismiss}
            snapPoints={["medium", "large"]}
            // snapPoints={[300]}
        >
            <ScrollView 
                style={[styles.menuView]} 
                contentContainerStyle={{paddingBottom: 20}} 
            >
                {/* <DownloadSheetView/> */}
                <LegendList
                    // data={isSheetPresented ? queueItems : []}
                    data={queueItems}
                    renderItem={renderItem}
                    estimatedItemSize={50}
                    recycleItems
                    extraData={currentTransferProgress}
                    contentContainerStyle={{paddingBottom: IS_IOS ? 20 : undefined}}
                    // keyExtractor={item => `${item.type}-${item.id}`}
                />
            </ScrollView>
        </TrueBottomSheetView>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    menuView: {
        height: "100%",
        width: "100%",
        marginTop: IS_IOS ? 30 : undefined
    },
    closePressable: {
        position: "absolute",
        right: 20,
        top: 10,
    },
    topComponentMainView: {
        paddingTop: 20
    },
    topMenuView: {
        marginBottom: Margins.l
    },
    topView: {
        width: "100%",
        height: 30,
        // backgroundColor: "red",
        // position: "absolute",
        // bottom: 0,        
        // marginBottom: 10
    }
})