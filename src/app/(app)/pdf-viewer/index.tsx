import PDFViewerScreen from "@/src/components/screens/PDFViewerScreen";
import { TDocumentViewerProps } from "@/src/types/props";

export default function PDFViewer(props: TDocumentViewerProps): React.JSX.Element {
    return <PDFViewerScreen {...props}/>;
}