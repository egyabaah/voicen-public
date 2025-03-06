import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import mobileAds, { AdsConsent, AdsConsentInfo, BannerAd, MaxAdContentRating } from 'react-native-google-mobile-ads';
import { useTrackingPermissions, PermissionStatus } from 'expo-tracking-transparency';
import useIsUserInEU from '../utils/checkIfUserInEU';
import BannerTestAd from './ads/BannerAdTest';

type AdsUserConsentProps = {
    isPremium: boolean;
    isEUUser: boolean;
};

const AdsUserConsent: React.FC = () => {
    const [isMobileAdsStartCalled, setMobileAdsStartCalled] = useState<boolean>(false);
    const [permission, requestPermission] = useTrackingPermissions();
    const isEUUser = useIsUserInEU();
    const isPremium = false;
    const [adLoaded, setAdLoaded] = useState(false)

    useEffect(() => {
        const disableTrackingAndClearData = async (): Promise<void> => {
        //     // Disable ad-related logic and clear data if user is premium
        //     await mobileAds().disableSDK();
        //     console.log('Ads and tracking disabled for premium user.');
        };

        const startGoogleMobileAdsSDK = async (): Promise<void> => {
            if (isMobileAdsStartCalled || isPremium) return;

            setMobileAdsStartCalled(true);

            // Request transparency tracking
            if (permission?.status === PermissionStatus.UNDETERMINED) {
                await requestPermission();
            }
            await mobileAds().setRequestConfiguration({
                // // Update all future requests suitable for parental guidance
                // maxAdContentRating: MaxAdContentRating.PG,
            
                // Indicates that you want your content treated as child-directed for purposes of COPPA.
                tagForChildDirectedTreatment: false,
            
                // Indicates that you want the ad request to be handled in a
                // manner suitable for users under the age of consent.
                tagForUnderAgeOfConsent: permission?.status === PermissionStatus.GRANTED || false,
            
                // An array of test device IDs to allow.
                testDeviceIdentifiers: ['EMULATOR'],
                
            })

            await mobileAds().initialize();
            setAdLoaded(true);
        };

        const handleConsent = async (): Promise<void> => {
            if (isPremium) {
                await disableTrackingAndClearData();
                return;
            }

            // if (!AdsConsent.lo) {
            //     startGoogleMobileAdsSDK();
            //     return;
            // }

            try {
                await AdsConsent.requestInfoUpdate();

                const adsConsentInfo: AdsConsentInfo = await AdsConsent.loadAndShowConsentFormIfRequired();

                if (adsConsentInfo.canRequestAds) {
                    startGoogleMobileAdsSDK();
                    //Delete from mmkv
                } else {
                    // console.log('User denied consent for ads.');
                    //TODO: Display dialog that user needs premium to use app
                    // Store in mmkv
                }
            } catch (error) {
                console.error('Error handling ads consent:', error);
            }
        };

        handleConsent();
    }, [isMobileAdsStartCalled, isPremium, isEUUser, permission]);

    if (!adLoaded){

        return <View />;
    }
    return <BannerTestAd/>
};

export default AdsUserConsent;
