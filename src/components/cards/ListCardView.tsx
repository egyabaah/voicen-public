import React, { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import Book from "@/src/data/wmdb/models/Book";
import { DocumentSourceType, SupportedMimeTypes } from "@/src/types/mimeTypes";
// import { FlashList, ListRenderItem } from "@shopify/flash-list";
import { TListCardViewProps } from "../../types/props";
import FileListItem from "../list-items/FileListItem";
import Colors, { TColorObject } from "../ui/colors";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { FontStyles, Margins } from "../ui/styles/styles";
import Divider from "../utils/Divider";
import Animated from "react-native-reanimated";
import { LegendList, LegendListRenderItemProps } from "@legendapp/list";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";

const positionMapper = [1, 2, 3]
const BATCH_SIZE = 3;
export default function ListCardView(props: TListCardViewProps): React.JSX.Element {
    const [data, setData] = useState<Book[]>([]);
    const { t } = useTranslation();
    const currentItemsLength = useRef(3);
    const RenderBookItem = ({ item, index } : LegendListRenderItemProps<Book>) => {
        return (
            <FileListItem
                filename={item[BookFields.TITLE]}
                fileType={item[BookFields.FILE_TYPE] as SupportedMimeTypes}
                sourceType={item[BookFields.SOURCE_TYPE] ? item[BookFields.SOURCE_TYPE] as DocumentSourceType: undefined}
                fileSize={item[BookFields.FILE_SIZE] || 0}
                readProgress={item[BookFields.READ_PROGRESS] || 0}
                dateAdded={item[BookFields.CREATED_AT]}
                uri={item[BookFields.LOCAL_PATH]}
                remoteUrl={item[BookFields.REMOTE_URL]}
                // isLastItem={index === data.length - 1}
                position={index < 4 ? 0 : positionMapper[index%3]}
                // isFirstItem={index === 0}
                bookId={item.id}
            />
        )
    }

    // Index of last item added to data; Index according to full list
    const cursor = useRef(0)
    // Length of full list
    const fileListLength = props.data.length
    const prevfileListLength = useRef(0);
    /**
     * Function to add 3 items a time to be current data array displayed by Flashlist
     */
    function addFiles(shouldReset = false) {
        let lastIndexToBeAdded = 0;
        if (shouldReset){
            cursor.current = 0;
            lastIndexToBeAdded = Math.min(currentItemsLength.current, fileListLength);
            // console.log(lastIndexToBeAdded)
        } else {
            lastIndexToBeAdded = cursor.current + BATCH_SIZE < fileListLength ? cursor.current + BATCH_SIZE : fileListLength;
        }
        if (cursor.current < fileListLength) {

            // List to hold new items to be added to data to be displayed
            // let newFilesToBeDisplayed : any[] = []
            let newFilesToBeDisplayed = props.data.slice(cursor.current, lastIndexToBeAdded);
            cursor.current = lastIndexToBeAdded;
            let oldDataLength = 0;
            if (shouldReset) {
                // console.log("Rerender...............................")
                setData([...newFilesToBeDisplayed]);
            } else {
                oldDataLength = data.length;
                setData([...data, ...newFilesToBeDisplayed]);
            }
            currentItemsLength.current = newFilesToBeDisplayed.length + oldDataLength;
            prevfileListLength.current = fileListLength;
        }
    }

    function handleMoreTextPress() {
        // console.log("MORE PRESSED")
        addFiles();
    }

    useEffect(() => {
        // Automatically add first 3 items to data to be displayed on first render
        // cursor.current = 0;
        // addFiles(true);
        // console.log(props.data.length)
        if (!props.data || props.data.length === 0) return;

        if (prevfileListLength.current === fileListLength) {

            // Convert WatermelonDB Model to a plain array of objects
            const newData = JSON.stringify(props.data.slice(0, data.length).map((item) => item[props.columnToObserve]));
            const oldData = JSON.stringify(data.map((item) => item[props.columnToObserve])) 
            // console.log("LISTCARD data changed", newData === oldData);
            if (newData === oldData) return;
            // console.log(newData);
            // console.log(oldData);
        }
        
        addFiles(true);
    }, [props.data])
    const styles = useThemedStyles(makeStyles);
    const GeneralStyles = useGeneralStyles();

    return (
        <>
            {data.length > 0 && (
                <Animated.View
                    entering={props.entering}
                    // exiting={props.exiting}
                    style={{minHeight: 20 + (data.length * 86), marginBottom: 0}}
                >
                    {/* <View style={styles.titleView}>
                        <Text style={styles.title}>{props.title}</Text>
                    </View> */}
                    <View style={[styles.mainView, {minHeight: data.length * 86}]}>
                        <LegendList
                            data={data}
                            renderItem={RenderBookItem}
                            ItemSeparatorComponent={Divider}
                            estimatedItemSize={86}
                            nestedScrollEnabled
                            recycleItems
                        />
                    </View>
                    {cursor.current < fileListLength && (<Pressable style={styles.moreTextPressable} onPress={handleMoreTextPress}>
                        <Text style={GeneralStyles.titleText}>{t("listcard.more_text")}</Text>
                    </Pressable>)
                    }
                </Animated.View>
            )}
        </>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    flashList: {
        // width: "100%",
    },
    mainView: {
        paddingVertical: 4,
        // margin: Margins.l,
        // marginTop: Margins.m,
        borderRadius: 12,
        backgroundColor: colors.cardBackground,
        overflow: "hidden",
        elevation: 3,
        shadowColor: "#000000",
        
        // minHeight: 86
        // height: 290.5

    },
    titleView: {
        marginTop: Margins.l,
    },
    title: {
        marginLeft: Margins.xl,
        fontFamily: FontStyles.title.fontName,
        fontSize: 15,
        color: colors.subtitleText
    },
    moreTextPressable: {
        textAlign: "right",
        marginRight: Margins.l,
        marginTop: Margins.l,
        alignSelf: "flex-end",
        // borderWidth: 2,
        borderColor: colors.titleText,
        borderRadius: 8,
        // paddingHorizontal: 12,
        // paddingVertical: 6,
    }
})