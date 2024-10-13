import React, { useMemo } from "react";
import ListCardView from "./ListCardView";
import { recently_added_text } from "../others/strings";
import { TFileListCardProps } from "@/src/types/props";

export default function RecentlyAddedCard({data}: TFileListCardProps) : React.JSX.Element {
    const MemoizedRecentlyAddedListCardView = useMemo(() : React.JSX.Element=>{
        return (
            <ListCardView
            title={recently_added_text}
            data={data}
            />
        )
    }, [data])
    return (
        <>
            {MemoizedRecentlyAddedListCardView}
        </>

    )
}