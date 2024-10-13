import React, { useMemo } from "react";
import ListCardView from "./ListCardView";
import { currently_reading_text } from "../others/strings";
import { TFileListCardProps } from "@/src/types/props";

export default function CurrentlyReadingCard({data}: TFileListCardProps) : React.JSX.Element {
    const MemoizedListCardView = useMemo(() : React.JSX.Element=>{
        console.log("Re-rendered")
        return (<ListCardView
                    title={currently_reading_text}
                    data={data}
                />)
    }, [data])
    // console.log("Created")

    return (
        <>
            {MemoizedListCardView}
        </>
    )
}