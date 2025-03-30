import React from 'react';
import { View } from 'react-native';
import { useAd } from '../contexts/AdContext';
import BannerTestAd from './ads/BannerAdTest';


const DefaultBanner: React.FC = () => {
    const { mobileAdsReady } = useAd();

    // console.log("MOBILE ADS READY: ", mobileAdsReady)

    // if (!mobileAdsReady){

    //     return <View />;
    // }
    // return <BannerTestAd/>
    return (
        <>
            {
                mobileAdsReady ? <BannerTestAd/> : <View/>
            }
        </>
    )
};

export default DefaultBanner;
