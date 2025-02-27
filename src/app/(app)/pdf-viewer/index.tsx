import PDFViewerScreen from "@/src/components/screens/PDFViewerScreen";
import { TBaseDocumentViewerProps } from "@/src/types/props";


export default function PDFViewer(props: TBaseDocumentViewerProps): React.JSX.Element {
    const pageCount = props.totalPageCount ?? -2;
    // console.log("INITIAL PAGE COUNT", pageCount)
    return <PDFViewerScreen {...props} pageCount={pageCount}/>;
}