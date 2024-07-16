import React from "react";
import DefaultFAB from "./FAB";
import { create_libray_fab_text } from "../others/strings";
import { Margins } from "../ui/styles/styles";

export default function CreateLibraryFAB() : React.JSX.Element {
    return (
        <DefaultFAB title={create_libray_fab_text} style={styles.createLibraryFAB}/>
    )
}

const styles = {
    createLibraryFAB: {
        marginBottom: Margins.xl
    }
}