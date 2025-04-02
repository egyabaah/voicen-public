// import React, { useCallback } from "react";
// import DownloadProgressItemCard from "../cards/DownloadItemCard";
// import storage from "@/src/data/rnmmkv/storage";
// import { useMMKVObject } from "react-native-mmkv";
// import { FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY } from "../others/constants";
// import { TDownloadQueueItem } from "@/src/types/props";
// import { FlashList, ListRenderItem } from "@shopify/flash-list";

// export default function DownloadSheetView(): React.JSX.Element {
//     const [idsToBeUploaded] = useMMKVObject<TDownloadQueueItem[]>(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, storage);
//     const [idsToBeDownloaded] = useMMKVObject<TDownloadQueueItem[]>(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, storage);

//     // Merge the two lists
//     const queueItems = [
//         ...(idsToBeUploaded || []),
//         ...(idsToBeDownloaded || [])
//     ];

//     const renderItem : ListRenderItem<TDownloadQueueItem> = useCallback(({ item }) => (
//         <DownloadProgressItemCard
//             bookId={item.id}
//             type={item.type}
//             isActive={false} // You can manage active state as needed
//         />
//     ), []);

//     return (
//         <FlashList
//             data={queueItems}
//             renderItem={renderItem}
//             estimatedItemSize={40}
//             // keyExtractor={item => `${item.type}-${item.id}`}
//         />
//     );
// }