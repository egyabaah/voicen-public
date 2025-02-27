import React, { useEffect, useRef, useState } from "react";
import { FlashList, ListRenderItem } from "@shopify/flash-list";
import { Pressable, StyleSheet, Text, View } from "react-native";
import FileListItem from "../list-items/FileListItem";
import { FontStyles, Margins } from "../ui/styles/styles";
import Colors from "../ui/colors";
import { TListCardViewProps } from "../../types/props";
import GeneralStyles from "../ui/styles/generalStyles";
import { more_text } from "../others/strings";
import Book from "@/src/data/wmdb/models/Book";
import Divider from "../utils/Divider";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import { SupportedMimeTypes } from "@/src/types/mimeTypes";
import { useTranslation } from "react-i18next";

const positionMapper = [3, 2, 1]

export default function ListCardView(props: TListCardViewProps): React.JSX.Element {
    const [data, setData] = useState<Book[]>([]);
    const { t } = useTranslation();
    const RenderBookItem: ListRenderItem<Book> = ({ item, index }) => {
        return (
            <FileListItem
                filename={item[BookFields.TITLE]}
                fileType={item[BookFields.FILE_TYPE] as SupportedMimeTypes}
                fileSize={item[BookFields.FILE_SIZE] || 0}
                readProgress={item[BookFields.READ_PROGRESS] || 0}
                dateAdded={item[BookFields.CREATED_AT]}
                uri={item[BookFields.LOCAL_PATH]}
                remoteUrl={item[BookFields.REMOTE_URL]}
                isLastItem={index === data.length - 1}
                position={positionMapper[cursor.current - index]}
                isFirstItem={index === 0}
                bookId={item.id}
            />
        )
    }

    // Index of last item added to data; Index according to full list
    const cursor = useRef(0)
    // Length of full list
    const fileListLength = props.data.length
    /**
     * Function to add 3 items a time to be current data array displayed by Flashlist
     */
    function addFiles(shouldReset = false) {
        if (shouldReset) cursor.current = 0;
        let lastIndexToBeAdded = cursor.current + 3 < fileListLength ? cursor.current + 3 : fileListLength
        if (cursor.current < fileListLength) {

            // List to hold new items to be added to data to be displayed
            // let newFilesToBeDisplayed : any[] = []
            let newFilesToBeDisplayed = props.data.slice(cursor.current, lastIndexToBeAdded);
            cursor.current = lastIndexToBeAdded;
            if (shouldReset) {
                setData([...newFilesToBeDisplayed])
            } else {
                setData([...data, ...newFilesToBeDisplayed])
            }
        }
    }

    function handleMoreTextPress() {
        addFiles();
    }

    useEffect(() => {
        // Automatically add first 3 items to data to be displayed on first render
        // cursor.current = 0;
        addFiles(true);
        // console.log(props.data.length)
    }, [props.data])

    return (
        <View>
            <View style={styles.titleView}>
                <Text style={styles.title}>{props.title}</Text>
            </View>
            <View style={styles.mainView}>
                <FlashList
                    data={data}
                    renderItem={RenderBookItem}
                    ItemSeparatorComponent={Divider}
                    estimatedItemSize={85}
                    nestedScrollEnabled
                />
                {cursor.current < fileListLength && (<Pressable style={styles.moreTextPressable} onPress={handleMoreTextPress}>
                    <Text style={GeneralStyles.titleText}>{t("listcard.more_text")}</Text>
                </Pressable>)
                }
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    flashList: {
        // width: "100%",
    },
    mainView: {
        // paddingVertical: 10,
        margin: Margins.l,
        marginTop: Margins.m,
        borderRadius: 12,
        backgroundColor: "white",
        overflow: "hidden",
        elevation: 3,
        shadowColor: "#000000"
        // height: 290.5

    },
    titleView: {
        marginTop: Margins.l,
    },
    title: {
        marginLeft: Margins.xl,
        fontFamily: FontStyles.title.fontName,
        fontSize: 15,
        color: Colors.light.subtitleText
    },
    moreTextPressable: {
        textAlign: "right",
        marginRight: Margins.xl,
        marginVertical: Margins.m,
        alignSelf: "flex-end"
    }
})