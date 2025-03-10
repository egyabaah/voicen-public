import React, { useMemo } from "react";
import ListCardView from "./ListCardView";
import { currently_reading_text } from "../others/strings";
import { TFileListCardProps } from "@/src/types/props";
import { useTranslation } from "react-i18next";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import { SlideInDown } from "react-native-reanimated";

export default function CurrentlyReadingCard({data}: TFileListCardProps) : React.JSX.Element {
    const { t } = useTranslation();
    const MemoizedListCardView = useMemo(() : React.JSX.Element=>{
        // console.log("Re-rendered")
        return (<ListCardView
                    title={t("home.currently_reading_text")}
                    data={data}
                    columnToObserve={BookFields.LAST_READ_AT}
                    entering={SlideInDown.duration(600)}
                />)
    }, [data, t])
    // console.log("Created")

    return (
        <>
            {MemoizedListCardView}
        </>
    )
}