import React from 'react';
import { View } from 'react-native';
import { useAd } from '../contexts/AdContext';
import BannerTestAd from './ads/BannerAdTest';


const DefaultBanner: React.FC = () => {
    const { mobileAdsReady } = useAd()

    if (!mobileAdsReady){

        return <View />;
    }
    return <BannerTestAd/>
};

export default DefaultBanner;
