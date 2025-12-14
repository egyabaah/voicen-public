import React, { useEffect, useRef, useState } from "react";
import { TDocumentViewerProps, TMainPlayerRef, TReadAlongTextProps } from "@/src/types/props";
import * as FileSystem from 'expo-file-system';
import * as RNFS from '@dr.pogodin/react-native-fs';
import { TXT_CHUNK_SIZE } from "../others/constants";
import { ScrollView, StyleSheet, View, Text, Button, NativeScrollEvent, NativeSyntheticEvent, LayoutChangeEvent, FlatList, ListRenderItem as ListRenderItemType, ActivityIndicator} from "react-native";
import DocumentProcessor from "../pdf/DocumentProcessor";
import ServiceManager from "@/src/services/ServiceManager";
import { SupportedMimeTypes } from "@/src/types/mimeTypes";
import { TColorObject } from "../ui/colors";
import { FlashList, ViewToken, ListRenderItem} from "@shopify/flash-list";
import { text } from "@nozbe/watermelondb/decorators";
import PageManager from "@/src/services/processors/document/commons/PageManager";
import debounce from 'lodash/debounce';
import ReadAlongText from "../custom/ReadAlongText";
import MainPlayerView from "../views/MainPlayerView";
import { useDispatch, useSelector, } from "react-redux";
import { RootState } from "@/src/state/redux/store";
import { set } from "lodash";
import { setCurrentHighlightMarker } from "@/src/state/redux/highlightMarker/highlightMarkerSlice";
import { useDatabaseRows } from "@/src/hooks/useDatabaseRow";
import { TableNames } from "@/src/data/wmdb/enums/TableNames";
import { BookColumns } from "@/src/data/wmdb/enums/TableColumns";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";


const BATCH_SIZE = 5; // Example batch size, can be any global const

const MAX_PAGES = 30;
const INITIAL_BATCH_SIZE = 5;
// let pagesHeight = Array(MAX_PAGES);
// const flashlistHeight = 0;
// const RenderTextItem: ListRenderItem<string> = React.useCallback(({item, index})=>{
//   return(
//     <Text style={styles.text} selectable>
//       {`\n${index}\n`}{item}
//     </Text>
//   )
// }, [])

// function sumPagesHeight(){
//   let fullHeight = 0;
//   pagesHeight.forEach((height)=>{if(height) fullHeight += height});
//   return fullHeight;
// }

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    // Placeholder - styles will be added based on Colors.light references found in component
});

export default function TxtViewerScreen({ uri, bookId, pageCount }: TDocumentViewerProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
  // const [fileSize, setFileSize] = useState<number | null>(null);
  const [data, setData] = useState<string[]>([]);
  const [pagesData, setPagesData] = useState<(PageManager|null)[]>([]);
  const pagesHeight = useRef<Array<number>>([]);

  // const [pagesData, setPagesData] = useState<PageManager[]>([]);
  const scrollDirection = useRef<"down" | "up" | null>();
  const chunkEndOffset = useRef(0);
  const chunkStartOffset = useRef(0);
  const currentIndex = useRef<number>(0);
  const fileSize = useRef<number>(0);
  // const [pagesCount, setPageCount] = useState<number>(0);
  const previousFirstVisibleIndex = useRef<number>(0);
  const previousLastVisibleIndex = useRef<number>(0);
  const documentProcessor = ServiceManager.getService("DocumentProcessor");
  // Use useRef to store pages without causing unnecessary re-renders
  const pagesDataRef = useRef<PageManager[]>([]);
  const currentlyDisplayedPagesCount = useRef<number>(0);
  const flashListContentOffset = useRef<number>(0);
  const currentInitialIndex = useRef<number>(0);
  const flashListRef = useRef<FlashList<PageManager | null>>(null)
  const flatListRef = useRef<FlatList<PageManager | null>>(null)
  const flashListHeight = useRef<number>(0);
  const newScrollOffset = useRef<number>(0);
  const contentHeight = useRef<number>(0);
  const isLoadingRef = useRef<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [count, setCount] = useState(0)


  const MemoizedReadAlongView = React.memo(ReadAlongText);

  // const RenderPage: ListRenderItemType<PageManager | null> = React.useCallback(({item, index}) => {
  const RenderPage: ListRenderItemType<PageManager | null> = ({item, index}) => {
  // const RenderPage: ListRenderItem<PageManager | null> = ({item, index}) => {
    if (!item) return(
      <></>
    )
    return(
      // <View style={{width: "100%", position: "relative"}}>

        <View style={{}}>
        {/* <View style={{width: "100%", position: "relative", top: 0, left: 0}}> */}
          {/* {!item && <Text>Loading Page: {index}</Text>} */}

        {item &&
          (<Text  onLayout={(event) => {
            // console.log(event.nativeEvent.layout); 
            // pagesHeight.current[index] = event.nativeEvent.layout.height;
            // console.log("PAGESHEIGHT: ",pagesHeight);
          }}
          selectable
          // style={{backgroundColor: "red", width: "100%", flexDirection: "row", flexWrap: "wrap" }}
          >
            {/* <Text selectable  style={{backgroundColor: "white", marginTop: 10, }}>{`\nPage: ${item.getPageIndex()}\n`}</Text> */}
            {item.getSentences().map((sentence, sentenceIndex) => {
              return (
                <>
                    <MemoizedReadAlongView 
                      key={""+count+sentenceIndex}
                      text={sentence} 
                      // currentStartPosition={isActive ? currentHighlightMarker.currentWordStartIndex : -1} 
                      currentStartPosition={-1} 
                      currentEndPosition={-1} 
                      // currentEndPosition={isActive ? currentHighlightMarker.currentWordEndIndex : -1} 
                      isActive={count===sentenceIndex}
                      pageIndex={item.getPageIndex()}
                      sentenceIndex={sentenceIndex}
                      bookId={bookId}
                      // onPress={onPressHandler}
                    />
                </>
              )
            })}
          </Text>)}

            {/* <Text selectable key={index} style={{backgroundColor: "red", marginTop: 10}}>{`\nPage: ${item.getPageIndex()}\n`}</Text> */}
      
            {/* <FlashList
                data={item.getSentences()}
                estimatedItemSize={100}
                renderScrollComponent={Text}
                // renderItem={RenderTextItem}
                renderItem={({item}) => <Text selectable style={{backgroundColor: "yellow", marginTop: 10, flex:1}}>{item}</Text>}
                // onEndReachedThreshold={0.5}
                // onEndReached={async () => await loadNextChunk()}
                // onScroll={handleScroll}
                // onMomentumScrollEnd={handleScroll}
                // nestedScrollEnabled
              /> */}
        </View>
      // </View>
    )
  }
  // , [pagesData])
  
  // Use useState for re-rendering control
  const [_, forceUpdate] = useState(0);

  // Function to trigger a re-render manually
  const updateFlashList = () => {
    forceUpdate(prev => prev + 1);
  };


  
  async function loadFileAsync(){
    // await loadFileSize();
    documentProcessor.setTotalPageCount(pageCount);
    setPagesData(Array(pageCount).fill(null));
    documentProcessor.setBookId(bookId);
    documentProcessor.setFileType(SupportedMimeTypes.TXT);
    documentProcessor.setDocumentUrl(uri);
    loadInitialData();
    // await documentProcessor.getPageText(chunkEndOffset.current)
    // console.log(documentProcessor.getPageManager(chunkEndOffset.current))
    // setData(documentProcessor.getPageManager(chunkEndOffset.current)?.getSentences() || [])
  }
  async function loadInitialData() {
    const batchSize = Math.min(INITIAL_BATCH_SIZE, pageCount);
    const initialPages = await Promise.all(
      Array.from({ length: batchSize }, (_, i) => 
        documentProcessor.getPageText(i).then(() => documentProcessor.getPageManager(i))
      )
    );
    setPagesData(initialPages);
    chunkEndOffset.current = batchSize;
  }
  useEffect(() => {
    
    loadFileAsync();
  }, []);

  function flattenMap() {
    const newData: string[] = pagesDataRef.current.flatMap((page: PageManager) => page.getSentences());
    setData(newData)
  }
async function preloadPages(startingIndex: number) {
  const batchEnd = Math.min(startingIndex + BATCH_SIZE, fileSize.current);

        // Load all pages in the batch
        const batchPages = await Promise.all(
            Array.from({ length: batchEnd - startingIndex }, (_, i) => 
                documentProcessor.getPageText(startingIndex + i)
            .then(
              () => 
                    documentProcessor.getPageManager(chunkEndOffset.current + i)
                )
            )
        );
}

async function loadNextBatch() {
    if (chunkEndOffset.current < (pageCount || 0) && !isLoadingRef.current) {
        isLoadingRef.current = true;
        // setIsLoading(true);

        // if  

        // Calculate the batch range
        const batchEnd = Math.min(chunkEndOffset.current + BATCH_SIZE, pageCount);

        // Load all pages in the batch
        const batchPages = await Promise.all(
            Array.from({ length: batchEnd - chunkEndOffset.current }, (_, i) => 
                documentProcessor.getPageText(chunkEndOffset.current + i).then(() => 
                    documentProcessor.getPageManager(chunkEndOffset.current + i)
                )
            )
        );

        // Filter null values in case any pages failed to load
        const validPages = batchPages.filter(page => page);
        let pagesHeightIndex = chunkStartOffset.current;
        let newSH = newScrollOffset.current;

        if (validPages.length > 0) {
            setPagesData(prev => {
                const updatedPages = [...prev];

                // Insert new pages in the correct positions
                validPages.forEach((page, i) => {
                    const index = chunkEndOffset.current + i;
                    updatedPages[index] = page;

                    // Update counters if new pages exceed current max
                    if (currentlyDisplayedPagesCount.current >= MAX_PAGES) {
                        const oldPageIndex = chunkStartOffset.current++;
                        updatedPages[oldPageIndex] = null; // Free memory
                        currentlyDisplayedPagesCount.current--;
                        console.log("OLD PAGE HEIGHT: ", pagesHeight.current[oldPageIndex])
                        newSH -= pagesHeight.current[oldPageIndex];
                        console.log("CURRENT SCROLL: ", newSH)
                        newScrollOffset.current -= pagesHeight.current[oldPageIndex] || 0; // Adjust scroll if needed
                    }
                    currentlyDisplayedPagesCount.current++;
                });

                // Update offset for the next batch
                chunkEndOffset.current = batchEnd;

                newScrollOffset.current = newSH;
                // setIsLoading(false);
                console.log("UPDATED PAGES: ", updatedPages)
                return updatedPages;
            });
        }
    }
}



  async function loadPreviousBatch() {
    if (chunkStartOffset.current > 0 && !isLoadingRef.current) {
        isLoadingRef.current = true;
        setIsLoading(true);
        
        
        // Calculate the batch start position
        const batchStart = Math.max(chunkStartOffset.current - BATCH_SIZE, 0);
        console.log(batchStart)
        
        // Load all pages in the batch in reverse order
        const batchPages = await Promise.all(
            Array.from({ length: chunkStartOffset.current - batchStart }, (_, i) => 
                documentProcessor.getPageText(batchStart + i).then(() => 
                    documentProcessor.getPageManager(batchStart + i)
                )
            )
        );

        // Filter out any null pages (failed to load)
        const validPages = batchPages.filter(page => page); //[1, 2]


        // console.log("validPages: ", batchPages)

        if (validPages.length > 0) {
            setPagesData(prev => {
                const updatedPages = [...prev];

                // Insert new pages at the start position
                validPages.forEach((page, i) => {
                    const index = batchStart + i;
                    updatedPages[index] = page;

                    // Remove pages from the end if we're over `MAX_PAGES`
                    if (currentlyDisplayedPagesCount.current >= MAX_PAGES) {
                        const oldPageIndex = chunkEndOffset.current--;
                        updatedPages[oldPageIndex] = null; // Free memory
                        currentlyDisplayedPagesCount.current--;
                        contentHeight.current -= pagesHeight.current[oldPageIndex] || 0;
                    }
                    currentlyDisplayedPagesCount.current++;
                });

                // Update start offset for the next batch
                chunkStartOffset.current = batchStart;
                

                return updatedPages;
            });
        }
    }
  }
  async function loadPreviousChunk() {
    if (chunkStartOffset.current > 0 && !isLoadingRef.current) {
      isLoadingRef.current = true;
      setIsLoading(true);
      console.log("slicing")
      console.log(chunkStartOffset.current)

      chunkStartOffset.current -= 1;
      await documentProcessor.getPageText(chunkStartOffset.current)
      // console.log(documentProcessor.getPageManager(chunkStartOffset.current))
      // const newData = documentProcessor.getPageManager(chunkStartOffset.current)?.getSentences() || [];
      const page = documentProcessor.getPageManager(chunkStartOffset.current);
      if (!page){
        return;
      }
      setPagesData(prev=>{
        // chunkStartOffset.current += 1;
        // chunkEndOffset.current += 1;
        if (currentlyDisplayedPagesCount.current >= MAX_PAGES){
          chunkEndOffset.current -= 1;
          // currentInitialIndex.current = MAX_PAGES - 2;
        }
        console.log("CHUNK START: ", chunkStartOffset.current)
        // Update pages array
        const oldChunkEndIndex = chunkEndOffset.current + 1;
        const newPageIndex = chunkStartOffset.current;
        // const nam = [...prev];
        const updatedPages = prev.map((oldPage, index) => {
          // console.log(oldChunkStartIndex, index, newPageIndex)
          if (index === oldChunkEndIndex) {
            currentlyDisplayedPagesCount.current -= 1;
            contentHeight.current -= pagesHeight.current[index] || 0;
            // newScrollOffset.current -=

            return null; // Set the old page to null to free up memory or clean data
          } 
          else if (index === newPageIndex) {
            currentlyDisplayedPagesCount.current += 1;
            return page; // Insert the new page at the correct position
          } 
          else {
            return oldPage; // Keep the rest of the pages as they are
          }
        });
        // console.log(updatedPages);
        setIsLoading(false);
        return updatedPages;
      })
    }
  }

  useEffect(() => {
    isLoadingRef.current = false;
    // setIsLoading(false);
    return;
    
  }, [pagesData])

  

  async function handleScrollEnd(event: NativeSyntheticEvent<NativeScrollEvent>) {
    event.persist()
    const contentSize = event.nativeEvent.contentSize;
    const contentOffsetY = event.nativeEvent.contentOffset.y;
    const currentBottom = contentOffsetY + event.nativeEvent.layoutMeasurement.height;
    contentHeight.current = contentSize.height;
 
    // Check if we're near the top or bottom before checking if offset changed
    const atBottomBoundary = contentSize.height - currentBottom < 40;
    const atTopBoundary = contentOffsetY < 40;
    // Set an early trigger threshold (e.g., 200px from the end)
    const bottomThreshold = 200; 
    const nearBottom = contentSize.height - currentBottom < bottomThreshold;
    const nearTop = contentOffsetY < 40;
 
    // Check if offset has changed or we're at a boundary
    if (contentOffsetY !== flashListContentOffset.current || atTopBoundary || nearBottom) {
       const diff = contentOffsetY - flashListContentOffset.current;
 
       if (diff > 0 || nearBottom) {
          scrollDirection.current = "down";
          if (nearBottom) {
             newScrollOffset.current = contentOffsetY;
             setIsLoading(true);
             await loadNextBatch();
            //  await loadNextChunk();
          }
       } else if (diff < 0 || atTopBoundary) {
          scrollDirection.current = "up";
          if (atTopBoundary) {
             newScrollOffset.current = contentOffsetY;
            //  await loadPreviousChunk();
            await loadPreviousBatch();
          }
       }
 
       console.log("SCROLLING: ", scrollDirection.current);
       flashListContentOffset.current = contentOffsetY;
    }
  }

  const debounceHandleScrollEnd = debounce(handleScrollEnd, 200)

  function handleScroll(event: NativeSyntheticEvent<NativeScrollEvent>){
    console.log(event.nativeEvent)
    if (event.nativeEvent.velocity &&event.nativeEvent.velocity?.y < 0) {
      scrollDirection.current = "up";
    } else if (event.nativeEvent.velocity &&event.nativeEvent.velocity?.y > 0) {
      scrollDirection.current = "down";
    }
    console.log("SCROLLING: ", scrollDirection.current)
  }

  function setLoadingState(value: boolean){
    setIsLoading(value);
    isLoadingRef.current = value;
  }

  async function withLoadingState(task: () => Promise<void>) {
    setLoadingState(true);
    isLoadingRef.current = true;

    try {
        await task();
    } finally {
        // setIsLoading(false);
        setLoadingState(false);
    }
  }

  

  const mainPlayerRef = useRef<TMainPlayerRef>(null)

  const [isModalVisible, setModalVisible] = useState(true);
  function handleModalVisible(value: boolean){
      setModalVisible(value);
  }
  
  return (
    <View style={styles.mainView}>
      {/* <FlashList
        data={data}
        estimatedItemSize={20}
        renderItem={RenderTextItem}
        onEndReachedThreshold={0.5}
        onEndReached={async () => await loadNextChunk()}
        // onScroll={handleScroll}
        onMomentumScrollEnd={handleScroll}
        nestedScrollEnabled
      /> */}
      {/* <Text style={[styles.text, {flex: 1, backgroundColor: "red"}]}> */}
        {/* <View style={{minHeight: 2, flexGrow: 1, marginBottom: 10}}> */}

          <FlatList
            data={pagesData}
            
            // data={data}
            // estimatedItemSize={200}
            keyExtractor={(item, index) => index.toString()}
            renderItem={RenderPage}
            // maintainVisibleContentPosition={true}
            maintainVisibleContentPosition={{minIndexForVisible: 0, autoscrollToTopThreshold: 0}}
            
            // renderItem={}
            // preserveVisiblePosition={true}
            
            // renderItem={RenderTextItem}
            // initialScrollIndex={currentInitialIndex.current}
            // initialScrollIndex={chunkEndOffset.current - 4}
            // contentOffset={{ y: newScrollOffset.current, x: 0 }}
            ref={flatListRef}
            // ref={flatListRef}
            onEndReachedThreshold={0.3}
            onEndReached={async () => await withLoadingState(loadNextBatch)}
            // onScrollEndDrag={handleScrollEnd}
            onScrollEndDrag={(event)=>{
              console.log("ON SCROLL END DRAG")
              event.persist()
              // debounceHandleScrollEnd(event)
            }}
            // maintainVisibleContentPosition={{minIndexForVisible: 0, autoscrollToTopThreshold: 0}}
            // onScroll={handleScroll}
            // onMomentumScrollEnd={handleScrollEnd}
            // onViewableItemsChanged={onViewableItemsChanged}
            contentContainerStyle={{
              paddingVertical: 20,
              // width: "100%",
              // height:"100%"
            }}
            style={{flex:1}}
            onLayout={(event: LayoutChangeEvent) => {
              console.log("FLASHLIST LAYOUT", event.nativeEvent.layout.height);
              flashListHeight.current = event.nativeEvent.layout.height;
            }}
            onContentSizeChange={(w, h) => {
              // console.log("FLASHLIST CONTENTSIZECHANGE", w, h);
              // console.log("NEW SCROLL OFFSET: ", scrollDirection.current)
              // if ((chunkStartOffset.current === 0 && chunkEndOffset.current >= MAX_PAGES || chunkStartOffset.current > 0) && scrollDirection.current === "up") {
              //   const offSet = (pagesHeight.current[chunkStartOffset.current] || 0) - flashListHeight.current;
              //   // flashListRef.current?.scrollToIndex({index: chunkStartOffset.current + BATCH_SIZE, animated: false, viewOffset: offSet > 0 ? offSet : undefined});
              //   flashListRef.current?.scrollToIndex({index: chunkStartOffset.current + 1, animated: false, viewOffset: offSet > 0 ? offSet : undefined});
              // }
              // else if ((chunkStartOffset.current === 0 && chunkEndOffset.current >= MAX_PAGES || chunkStartOffset.current > 0) && scrollDirection.current === "down"){
              //   const adjustedBatchSize = chunkEndOffset.current % BATCH_SIZE === 0 ? BATCH_SIZE : chunkEndOffset.current % BATCH_SIZE;
              //   const offSet = (pagesHeight.current[chunkEndOffset.current - BATCH_SIZE - 1] || 0) - flashListHeight.current;
              //   console.log("INDEX: ", chunkEndOffset.current - adjustedBatchSize - 1)
              //   flashListRef.current?.scrollToIndex({index: chunkEndOffset.current - adjustedBatchSize - 1, animated: false, viewOffset: offSet > 0 ? -offSet-20 : undefined});
              //   // flashListRef.current?.scrollToIndex({index: chunkEndOffset.current - BATCH_SIZE - 1, animated: false, viewOffset: offSet > 0 ? -offSet-20 : undefined});
              //   // flashListRef.current?.scrollToIndex({index: Math.min((chunkStartOffset.current + BATCH_SIZE), fileSize.current - 1), animated: false, viewOffset: offSet > 0 ? -offSet-20 : undefined});
              //   // flashListRef.current?.scrollToOffset({offset: newScrollOffset.current, animated: false});
              // }
            }}
            
            // on
            nestedScrollEnabled={true }
            // maximumZoomScale={3.0}
            // zoomScale={2.0}
            // collapsable={true}
          />
          {/* <FlashList
            data={pagesData}
            // data={data}
            estimatedItemSize={200}
            renderItem={RenderPage}
            // renderItem={}
            preserveVisiblePosition={true}
            
            // renderItem={RenderTextItem}
            // initialScrollIndex={currentInitialIndex.current}
            // initialScrollIndex={chunkEndOffset.current - 4}
            // contentOffset={{ y: newScrollOffset.current, x: 0 }}
            ref={flashListRef}
            // ref={flatListRef}
            onEndReachedThreshold={0.3}
            onEndReached={async () => await loadNextBatch()}
            // onScrollEndDrag={handleScrollEnd}
            onScrollEndDrag={(event)=>{
              console.log("ON SCROLL END DRAG")
              event.persist()
              debounceHandleScrollEnd(event)
            }}
            // maintainVisibleContentPosition={{minIndexForVisible: 0, autoscrollToTopThreshold: 0}}
            // onScroll={handleScroll}
            // onMomentumScrollEnd={handleScrollEnd}
            // onViewableItemsChanged={onViewableItemsChanged}
            contentContainerStyle={{
              paddingVertical: 20
            }}
            onLayout={(event: LayoutChangeEvent) => {
              console.log("FLASHLIST LAYOUT", event.nativeEvent.layout.height);
              flashListHeight.current = event.nativeEvent.layout.height;
            }}
            onContentSizeChange={(w, h) => {
              // console.log("FLASHLIST CONTENTSIZECHANGE", w, h);
              // console.log("NEW SCROLL OFFSET: ", scrollDirection.current)
              // if ((chunkStartOffset.current === 0 && chunkEndOffset.current >= MAX_PAGES || chunkStartOffset.current > 0) && scrollDirection.current === "up") {
              //   const offSet = (pagesHeight.current[chunkStartOffset.current] || 0) - flashListHeight.current;
              //   // flashListRef.current?.scrollToIndex({index: chunkStartOffset.current + BATCH_SIZE, animated: false, viewOffset: offSet > 0 ? offSet : undefined});
              //   flashListRef.current?.scrollToIndex({index: chunkStartOffset.current + 1, animated: false, viewOffset: offSet > 0 ? offSet : undefined});
              // }
              // else if ((chunkStartOffset.current === 0 && chunkEndOffset.current >= MAX_PAGES || chunkStartOffset.current > 0) && scrollDirection.current === "down"){
              //   const adjustedBatchSize = chunkEndOffset.current % BATCH_SIZE === 0 ? BATCH_SIZE : chunkEndOffset.current % BATCH_SIZE;
              //   const offSet = (pagesHeight.current[chunkEndOffset.current - BATCH_SIZE - 1] || 0) - flashListHeight.current;
              //   console.log("INDEX: ", chunkEndOffset.current - adjustedBatchSize - 1)
              //   flashListRef.current?.scrollToIndex({index: chunkEndOffset.current - adjustedBatchSize - 1, animated: false, viewOffset: offSet > 0 ? -offSet-20 : undefined});
              //   // flashListRef.current?.scrollToIndex({index: chunkEndOffset.current - BATCH_SIZE - 1, animated: false, viewOffset: offSet > 0 ? -offSet-20 : undefined});
              //   // flashListRef.current?.scrollToIndex({index: Math.min((chunkStartOffset.current + BATCH_SIZE), fileSize.current - 1), animated: false, viewOffset: offSet > 0 ? -offSet-20 : undefined});
              //   // flashListRef.current?.scrollToOffset({offset: newScrollOffset.current, animated: false});
              // }
            }}
            // on
            nestedScrollEnabled={true }
            maximumZoomScale={3.0}
            zoomScale={2.0}
            // collapsable={true}
          /> */}
        {/* </View> */}
      {/* </Text> */}
      <View style={{marginBottom: 200}}>
        {isLoading && (<ActivityIndicator size="large" color={Colors.light.primaryColor}/>)}
        <Button title="Load More" onPress={loadNextBatch} />
      </View>
      <MainPlayerView ref={mainPlayerRef} setModalVisible={handleModalVisible} bookId={bookId}/>


    </View>
  )
}

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: Colors.general.white,
    flex: 1,
    paddingHorizontal: 10,
    height: "100%",
    width: "100%",

  },
  text: {
    marginBottom: 10,
    width: "100%",
    flexDirection: "row",
    // flex: 1
  }
})