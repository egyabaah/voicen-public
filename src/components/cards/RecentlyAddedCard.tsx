import React, { useMemo } from "react";
import ListCardView from "./ListCardView";
import { recently_added_text } from "../others/strings";

const sampleData = [1, 2, 3]

export default function RecentlyAddedCard() : React.JSX.Element {
    const MemoizedRecentlyAddedListCardView = useMemo(() : React.JSX.Element=>{
        return (
            <ListCardView
            title={recently_added_text}
            data={sampleData}
            />
        )
    }, [sampleData])
    return (
        <>
            {/* <ListCardView
                title="Recently Added"
                data={sampleData}
            /> */}
            {MemoizedRecentlyAddedListCardView}
        </>

    )
}