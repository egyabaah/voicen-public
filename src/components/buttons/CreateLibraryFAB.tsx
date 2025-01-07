import React from "react";
import ExtendedFAB from "./ExtendedFAB";
import { create_libray_fab_text } from "../others/strings";
import { Margins } from "../ui/styles/styles";
import { useTranslation } from "react-i18next";

export default function CreateLibraryFAB() : React.JSX.Element {
    const { t } = useTranslation();
    return (
        <ExtendedFAB title={t("library.create_fab_text")} style={styles.createLibraryFAB}/>
    )
}

const styles = {
    createLibraryFAB: {
        // marginBottom: Margins.xl
        // marginBottom: 60
    }
}