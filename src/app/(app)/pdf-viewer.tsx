import PDFViewerScreen from "@/src/components/screens/PDFViewerScreen";
import { supabase } from "@/src/services/supabase/supabase";
import { useEffect } from "react";

export default function PDFViewer(): React.JSX.Element {
    useEffect(()=>{
        async function signOutAsync(){
            console.log("SIGNING OUT.............")
            const {error} = await supabase.auth.signOut();
            console.log(error)
            console.log("SIGNING OUT.............")
        }
        // signOutAsync();
        // console.log("Hello");
    }, [])
    return <PDFViewerScreen/>;
}