import React, { useMemo } from "react";
import ListCardView from "./ListCardView";
import { recently_added_text } from "../others/strings";
import { TFileListCardProps } from "@/src/types/props";
import { useTranslation } from "react-i18next";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import { SlideInDown } from "react-native-reanimated";
import { Platform, View } from "react-native";

export default function RecentlyAddedCard({data}: TFileListCardProps) : React.JSX.Element {
    const { t } = useTranslation();
    const MemoizedRecentlyAddedListCardView = useMemo(() : React.JSX.Element=>{
        return (
            <View>
                <ListCardView
                title={t("home.recently_added_text")}
                data={data}
                columnToObserve={BookFields.CREATED_AT}
                entering={SlideInDown.duration(1000)}
                />
            </View>
        )
    }, [data, t])
    return (
        <View>
            {MemoizedRecentlyAddedListCardView}
        </View>

    )
}