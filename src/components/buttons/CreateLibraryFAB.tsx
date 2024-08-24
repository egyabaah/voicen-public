import React from "react";
import ExtendedFAB from "./ExtendedFAB";
import { create_libray_fab_text } from "../others/strings";
import { Margins } from "../ui/styles/styles";

export default function CreateLibraryFAB() : React.JSX.Element {
    return (
        <ExtendedFAB title={create_libray_fab_text} style={styles.createLibraryFAB}/>
    )
}

const styles = {
    createLibraryFAB: {
        marginBottom: Margins.xl
    }
}