import React, { useMemo } from "react";
import ListCardView from "./ListCardView";
import { currently_reading_text } from "../others/strings";
import { TFileListCardProps } from "@/src/types/props";
import { useTranslation } from "react-i18next";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import { SlideInUp } from "react-native-reanimated";
import { View } from "react-native";

export default function CurrentlyReadingCard({data}: TFileListCardProps) : React.JSX.Element {
    const { t } = useTranslation();
    const MemoizedListCardView = useMemo(() : React.JSX.Element=>{
        console.log("Re-rendered", data.length)
        return (
            <View>
                <ListCardView
                    title={t("home.currently_reading_text")}
                    data={data}
                    columnToObserve={BookFields.LAST_READ_AT}
                    entering={SlideInUp.duration(1000)}
                />
            </View>
        )
    }, [data, t])
    // console.log("Created")

    return (
        <View>
            <ListCardView
                    title={t("home.currently_reading_text")}
                    data={data}
                    columnToObserve={BookFields.LAST_READ_AT}
                    entering={SlideInUp.duration(1000)}
                />
        </View>
    )
}