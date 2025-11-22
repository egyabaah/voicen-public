import { TDefaultModalProps } from "@/src/types/props";
import { Modal, Pressable, StyleSheet, useWindowDimensions, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "../ui/colors";
import { FontStyles } from "../ui/styles/styles";


export default function BaseDialogModal({visible, changeVisibility, children, dismissModalOnOutsidePress}: TDefaultModalProps): React.JSX.Element {

    const {height} = useWindowDimensions();
    function dismissModal(){
        changeVisibility(false);
        return true; // Important to return true to prevent default behavior
    }
    const insets = useSafeAreaInsets();
    return (
        <View style={styles.outerContainer}>
            <Modal
                visible={visible}
                animationType="fade"
                transparent={true}
                onRequestClose={dismissModal}
            >
                <Pressable
                    onPress={dismissModalOnOutsidePress ? dismissModal : undefined}
                    style={{flex: 1}}
                >

                    <KeyboardAwareScrollView
                        style={[styles.container, {height: height, paddingTop: insets.top, paddingBottom: insets.bottom}]}
                        contentContainerStyle={{justifyContent: "center", marginVertical: "auto"}}
                        
                    >
                        {children}
                        {/* <View style={styles.container}> */}
                            
                        {/* </View> */}
                    </KeyboardAwareScrollView>
                </Pressable>

            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
    outerContainer:{
        display: "contents",
        // backgroundColor: "transparent",
        // width: "100%",
        // height: "100%"
    },
    container: {
        backgroundColor: "#00000099",
        width: "100%",
        height: "100%",
    },
    mainView: {
        backgroundColor: Colors.general.white, 
        // minWidth: 300, 
        // width: "100%",
        // maxWidth: 500, 
        width: 300,
        height: 450, 
        margin: "auto", 
        marginHorizontal: 20, 
        alignSelf: "center", 
        padding: 24,
        borderRadius: 28,
        borderColor: Colors.general.white,
        elevation: 2,
        shadowColor: Colors.general.white,
        // flexGrow: 1,
    },
    titleText: {

    },
    noteTitle: {
        marginVertical: 16
    },
    noteTitleText: {
        fontFamily: FontStyles.title.fontName,
        fontSize: 15,
        color: Colors.light.activeTabLabel
    },
    textInput: {
        // width: "100%",
        height: 50,
        backgroundColor: Colors.light.primaryBackground,
        borderRadius: 10,
        padding: 10,
        // flexShrink: 1,
        // minWidth: 0,
        // flexGrow:1, 
        // marginHorizontal: "auto",
        // flex: 1,
        maxWidth: 500    
    },
    colorsView: {
        marginVertical: 16
    },
    buttonsView: {
        flexDirection: "row",
        marginTop: 10
    },
    inputText: {
        fontFamily: FontStyles.inputText.fontName,
        fontSize: 15,
    },
    placeholder: {
        fontFamily: FontStyles.placeholder.fontName,
        fontSize: FontStyles.placeholder.fontSize,
    },
})