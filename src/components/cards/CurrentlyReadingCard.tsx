import React, { useMemo } from "react";
import ListCardView from "./ListCardView";
import { currently_reading_text } from "../others/strings";

const sampleData = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 4]

export default function CurrentlyReadingCard() : React.JSX.Element {
    const MemoizedListCardView = useMemo(() : React.JSX.Element=>{
        console.log("Re-rendered")
        return (<ListCardView
                    title={currently_reading_text}
                    data={sampleData}
                />)
    }, [sampleData])
    console.log("Created")

    return (
        // <ListCardView
        //     title="Currently Reading"
        //     data={sampleData}
        // />
        <>
            {MemoizedListCardView}
        </>
    )
}