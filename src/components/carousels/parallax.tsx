import React, {useState, useRef, useEffect} from "react";
import { Dimensions, useWindowDimensions, View } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import Carousel, {
  ICarouselInstance,
  Pagination,
} from "react-native-reanimated-carousel";
import HomeBanner from "../cards/banner";
import { TColorObject } from "../ui/colors";
import { TBannerDetail } from "../../types/bannerDetail";
import { more_banner_subtitle, more_banner_title, new_features_banner_subtitle, new_features_banner_title, special_offer_banner_subtitle, special_offer_banner_title, upgrade_banner_subtitle, upgrade_banner_title } from "../others/strings";
import { Margins } from "../ui/styles/styles";
import delay from "../utils/delay";
import { useTranslation } from "react-i18next";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";



// const colors = [
//   "#26292E",
//   "#899F9C",
//   "#B3C680",
//   "#5C6265",
//   "#F5D399",
//   "#F1F1F1",
// ];


function ParallaxBanner() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const banners: TBannerDetail[] = [
      {
          title: t("banners.upgrade_title"),
          subtitle: t("banners.upgrade_subtitle"),
          color: "#00637C",
          imageLink: require("../../assets/images/bannerImage3.png")
      },
      {
          title: t("banners.new_features_title"),
          subtitle: t("banners.new_features_subtitle"),
          color: "#0A7E8C",
          imageLink: require("../../assets/images/bannerImage4.png")
      },
      {
          title: t("banners.special_offer_title"),
          subtitle: t("banners.special_offer_subtitle"),
          color: "#008080",
          imageLink: require("../../assets/images/bannerImage4.png")
      },
      {
          title: t("banners.more_title"),
          subtitle: t("banners.more_subtitle"),
          color: "#014D4E",
          imageLink: require("../../assets/images/bannerImage4.png")
      },
  ]
  const PAGE_WIDTH = useWindowDimensions().width;
  const [isVertical, setIsVertical] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [pagingEnabled, setPagingEnabled] = useState<boolean>(true);
  const [snapEnabled, setSnapEnabled] = useState<boolean>(true);
  const [loop, setLoop] = useState<boolean>(false);
  const progress = useSharedValue<number>(0);
  const baseOptions = isVertical
    ? ({
        vertical: true,
        width: PAGE_WIDTH * 0.86,
        height: PAGE_WIDTH * 0.6,
      } as const)
    : ({
        vertical: false,
        width: PAGE_WIDTH,
        // height: PAGE_WIDTH * 0.6,
        height: 185,
      } as const);

  const ref = useRef<ICarouselInstance>(null);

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

  function enableLoop() {
    delay(500).then(()=>{
      setLoop(true);
      setAutoPlay(true);
    })
  }

  useEffect(()=>{
    enableLoop()
  }, [])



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
        loop={loop}
        pagingEnabled={pagingEnabled}
        snapEnabled={snapEnabled}
        autoPlay={autoPlay}
        autoPlayInterval={2000}
        onProgressChange={progress}
        mode="parallax"
        modeConfig={{
          parallaxScrollingScale: 0.9,
          parallaxScrollingOffset: 43,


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
          backgroundColor: colors.cardBackground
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
            marginBottom: Margins.xl,
            marginTop: -Margins.xxl
          },
        ]}
        horizontal={!isVertical}
        onPress={onPressPagination}
      />

      
    </View>
  );
}

export default ParallaxBanner;