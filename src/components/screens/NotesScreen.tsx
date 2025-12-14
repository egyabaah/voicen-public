import React, { useEffect } from "react";
import { StyleSheet, View} from "react-native";
import Colors, { TColorObject } from "../ui/colors";
import NotesList from "../utils/NotesList";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";


export default function NotesScreen() : React.JSX.Element{
    const styles = useThemedStyles(makeStyles);
    useEffect(() => {

    }, [])
    return (
        <View style={styles.safeAreaView}>
            {/* <ScrollView style={styles.scrollView}> */}
                <NotesList />
                {/* TODO:
                    Add Scan Image
                */}
            {/* </ScrollView> */}
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    scrollView: {
        backgroundColor: colors.primaryBackground
    },
    safeAreaView: {
        flex: 1,
        backgroundColor: colors.primaryBackground
    },
})