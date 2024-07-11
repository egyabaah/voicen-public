import * as React from "react";
import { Dimensions, useWindowDimensions, View } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import Carousel, {
  ICarouselInstance,
  Pagination,
} from "react-native-reanimated-carousel";
import HomeBanner from "../cards/banner";
import Colors from "../ui/colors";
import { TBannerDetail } from "../types/bannerDetail";



const colors = [
  "#26292E",
  "#899F9C",
  "#B3C680",
  "#5C6265",
  "#F5D399",
  "#F1F1F1",
];

const banners: TBannerDetail[] = [
    {
        title: "Upgrade to Premium",
        subtitle: "Enjoy unlimited access to all features",
        color: "#00637C",
        imageLink: ""
    },
    // {
    //     title: "Upgrade to Premium",
    //     subtitle: "Enjoy unlimited access to all features",
    //     color: "#008080",
    //     imageLink: ""
    // },
    {
        title: "New Features",
        subtitle: "",
        color: "#0A7E8C",
        imageLink: ""
    },
    {
        title: "Special Offers",
        subtitle: "",
        color: "#008080",
        imageLink: ""
    },
    {
        title: "More To Come1",
        subtitle: "",
        color: "#014D4E",
        imageLink: ""
    },
    // {
    //     title: "More To Come",
    //     subtitle: "",
    //     color: "#0A7E8C",
    //     imageLink: ""
    // },
    // {
    //     title: "More To Come",
    //     subtitle: "",
    //     color: "#014D4E",
    //     imageLink: ""
    // },
]

function ParallaxBanner() {
const PAGE_WIDTH = useWindowDimensions().width;
  const [isVertical, setIsVertical] = React.useState(false);
  const [autoPlay, setAutoPlay] = React.useState(false);
  const [pagingEnabled, setPagingEnabled] = React.useState<boolean>(true);
  const [snapEnabled, setSnapEnabled] = React.useState<boolean>(true);
  const progress = useSharedValue<number>(0);
  const baseOptions = isVertical
    ? ({
        vertical: true,
        width: PAGE_WIDTH * 0.86,
        height: PAGE_WIDTH * 0.6,
      } as const)
    : ({
        vertical: false,
        width: PAGE_WIDTH - 10,
        // height: PAGE_WIDTH * 0.6,
        height: 200,
      } as const);

  const ref = React.useRef<ICarouselInstance>(null);

  const onPressPagination = (index: number) => {
    ref.current?.scrollTo({
      /**
       * Calculate the difference between the current index and the target index
       * to ensure that the carousel scrolls to the nearest index
       */
      count: index - progress.value,
      animated: true,
    });
  };



  return (
    <View
      style={{
        alignItems: "center",
      }}
    >
      <Carousel
        ref={ref}
        {...baseOptions}
        style={{
          width: PAGE_WIDTH,
        //   marginLeft: 0
        }}
        loop
        pagingEnabled={pagingEnabled}
        snapEnabled={snapEnabled}
        autoPlay={false}
        autoPlayInterval={1500}
        onProgressChange={progress}
        mode="parallax"
        modeConfig={{
          parallaxScrollingScale: 0.8,
          parallaxScrollingOffset: 90,


        }}
        data={banners}
        renderItem={({index, item}) => <HomeBanner {...item}/>}
        overscrollEnabled={false}
      />

      <Pagination.Basic<{ color: string }>
        progress={progress}
        data={banners.map((banner) => ({ color: banner.title }))}
        size={10}
        dotStyle={{
          borderRadius: 100,
          backgroundColor: "rgba(0,0,0,0.2)",
        }}
        activeDotStyle={{
          borderRadius: 100,
          overflow: "hidden",
          backgroundColor: Colors.general.white
        }}
        containerStyle={[
          isVertical
            ? {
                position: "absolute",
                width: 20,
                right: 5,
                top: 40,
              }
            : undefined,
          {
            gap: 5,
            marginBottom: 20,
            marginTop: -50
          },
        ]}
        horizontal={!isVertical}
        onPress={onPressPagination}
      />

      
    </View>
  );
}

export default ParallaxBanner;