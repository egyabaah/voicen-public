import React, { useEffect, useState, useRef, createContext, useContext } from 'react';
import mobileAds, { AdsConsent, AdsConsentInfo, InterstitialAd, AdEventType, TestIds, RewardedAd, RewardedAdEventType } from 'react-native-google-mobile-ads';
// import { useTrackingPermissions, PermissionStatus } from 'expo-tracking-transparency';
import useIsUserInEU from '../utils/checkIfUserInEU';
import { AdmobIds } from '../others/admobIds';
import delay from '../utils/delay';
import { MobileAd } from 'react-native-google-mobile-ads/lib/typescript/ads/MobileAd';
import { TAdProviderProps } from '@/src/types/props';
import { useNetInfo } from '@react-native-community/netinfo';
import { useUser } from './UserContext';

// Define ad unit IDs
const INTERSTITIAL_AD_UNIT = __DEV__ ? TestIds.INTERSTITIAL : AdmobIds.INTERSTITIAL;
const REWARDED_AD_UNIT = __DEV__ ? TestIds.REWARDED : AdmobIds.REWARDED;

// Context to manage ads
const AdContext = createContext({
    showInterstitialAd: async () => {},
    showRewardedAd: async (callback?: () => void) => {},
    isInterstitialLoaded: false,
    isRewardedLoaded: false,
    mobileAdsReady: false
});

export const useAd = () => useContext(AdContext);



const AdProvider: React.FC<TAdProviderProps> = ({children}) => {
    const [mobileAdsReady, setMobileAdsReady] = useState(false);
    const [isMobileAdsStartCalled, setMobileAdsStartCalled] = useState<boolean>(false);
    // const [permission, requestPermission] = useTrackingPermissions();
    const isInterstitialAdShowing = useRef(false);
    const isEUUser = useIsUserInEU();
    const { isPremium: premium, isNew, isStandard } = useUser();
    // const isPremium = !shouldShowAds;
    // const isPremium = false;

    // console.log(isPremium)


    // Ad states
    const [interstitialAd, setInterstitialAd] = useState<InterstitialAd | null>(null);
    const [isInterstitialLoaded, setIsInterstitialLoaded] = useState(false);

    const [rewardedAd, setRewardedAd] = useState<RewardedAd | null>(null);
    const [isRewardedLoaded, setIsRewardedLoaded] = useState(false);
    const isConnected = useNetInfo().isConnected;

    const disableTrackingAndClearData = async (): Promise<void> => {
        //     // Disable ad-related logic and clear data if user is premium
        //     await mobileAds().disableSDK();
            // console.log('Ads and tracking disabled for premium user.');
        setMobileAdsReady(false);
    };

    // Helper Functions
    const startGoogleMobileAdsSDK = async (): Promise<void> => {
        if (isMobileAdsStartCalled || !isStandard) return;

        
        setMobileAdsStartCalled(true);

        
        await mobileAds().setRequestConfiguration({
            // // Update all future requests suitable for parental guidance
            // maxAdContentRating: MaxAdContentRating.PG,
        
            // Indicates that you want your content treated as child-directed for purposes of COPPA.
            tagForChildDirectedTreatment: false,
        
            // Indicates that you want the ad request to be handled in a
            // manner suitable for users under the age of consent.
            tagForUnderAgeOfConsent: false,

            // requ
        
            // An array of test device IDs to allow.
            // testDeviceIdentifiers: ['EMULATOR'],
            
        })

        await mobileAds().initialize();
        // const {
        //     storeAndAccessInformationOnDevice,
        //     selectBasicAds,
        //     createAPersonalisedAdsProfile,
        //     selectPersonalisedAds,
        //     measureAdPerformance,
        //     applyMarketResearchToGenerateAudienceInsights,
        //     developAndImproveProducts,
        // } = await AdsConsent.getUserChoices();
        // const {status} = await requestPermission();
        
        // // Check if all required permissions for personalized ads are granted
        // const isPersonalizedAdsAllowed = 
        // storeAndAccessInformationOnDevice &&
        // selectBasicAds &&
        // createAPersonalisedAdsProfile &&
        // selectPersonalisedAds &&
        // measureAdPerformance &&
        // applyMarketResearchToGenerateAudienceInsights &&
        // developAndImproveProducts &&
        // status === PermissionStatus.GRANTED ;

        // const isPersonalizedAdsAllowed = status === PermissionStatus.GRANTED ;
        
        // AdMob requires `requestNonPersonalizedAdsOnly`, so we negate `isPersonalizedAdsAllowed`
        // const requestNonPersonalizedAdsOnly = !isPersonalizedAdsAllowed;

        setMobileAdsReady(true);


        // Initialize Interstitial Ad
        const interstitial = InterstitialAd.createForAdRequest(INTERSTITIAL_AD_UNIT, {
            // requestNonPersonalizedAdsOnly: requestNonPersonalizedAdsOnly,
        });

        interstitial.addAdEventListener(AdEventType.LOADED, () => setIsInterstitialLoaded(true));
        interstitial.addAdEventListener(AdEventType.CLOSED, () => {
            setIsInterstitialLoaded(false);
            isInterstitialAdShowing.current = false;
            interstitial.load(); // Reload for next use
        });
        interstitial.addAdEventListener(AdEventType.OPENED, () => {
            isInterstitialAdShowing.current = true;
            // console.log("AD OPENED")
        });

        interstitial.load();
        setInterstitialAd(interstitial);

        // Initialize Rewarded Ad
        const rewarded = RewardedAd.createForAdRequest(REWARDED_AD_UNIT, {
            // requestNonPersonalizedAdsOnly: requestNonPersonalizedAdsOnly,
        });

        rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => setIsRewardedLoaded(true));
        rewarded.addAdEventListener(RewardedAdEventType.EARNED_REWARD, (reward) => {
            // console.log("User earned reward:", reward);
        });
        rewarded.addAdEventListener(AdEventType.CLOSED, () => {
            setIsRewardedLoaded(false);
            rewarded.load(); // Reload for next use
        });

        // rewarded.load();
        setRewardedAd(rewarded);
        // setAdLoaded(true);
    };

    const handleConsent = async (): Promise<void> => {
        if (!isStandard) {
            await disableTrackingAndClearData();
            return;
        }

        // Request transparency tracking
        // if (permission?.status === PermissionStatus.UNDETERMINED) {
        //     const {status} = await requestPermission();
        //     if (status === PermissionStatus.GRANTED){

        //     }
        // }
        try {
            await AdsConsent.requestInfoUpdate();

            const adsConsentInfo: AdsConsentInfo = await AdsConsent.loadAndShowConsentFormIfRequired();

            // Request transparency tracking
            // if (permission?.status === PermissionStatus.UNDETERMINED) {
            // const {status} = await requestPermission();
                // if (status === PermissionStatus.GRANTED){

                // }
            // }

            if (adsConsentInfo.canRequestAds) {
                await startGoogleMobileAdsSDK();
                //Delete from mmkv
            } else {
                // console.log('User denied consent for ads.');
                //TODO: Display dialog that user needs premium to use app
                // Store in mmkv
            }
        } catch (error) {
            // console.error('Error handling ads consent:', error);
            console.error('Ehalac:', error);
        }

        // if (!AdsConsent.lo) {
        //     startGoogleMobileAdsSDK();
        //     return;
        // }

    };

    useEffect(() => {
        // console.log("IT'S NOT PREMIUM", premium);
        if (isStandard) {
            handleConsent();
        } else {
            disableTrackingAndClearData()
        }
    }, [isMobileAdsStartCalled, isStandard, isEUUser, premium]);

    useEffect(()=>{
        if (!mobileAdsReady && isStandard ){
            // console.log("IT'S NOT PREMIUM");
            handleConsent();
        } else if (!isInterstitialLoaded){
            interstitialAd?.load();
        }
    }, [isConnected])



    const retryShowAd = async (adUnit: MobileAd, maxRetries: number = 3): Promise<void> => {
        let attempt = 0;
        let delayTime = 500; // Start with 500ms
    
        while (attempt < maxRetries) {
            try {
                await delay(delayTime); // Wait before showing
    
                // console.log(`Attempt ${attempt + 1}: Trying to show ad...`);
                await adUnit.show();
                // isInterstitialAdShowing.current = true;
                // console.log("Ad shown successfully!");
                return; // Exit function if the ad is shown successfully
            } catch (error) {
                // console.warn(`Attempt ${attempt + 1} failed:`, error);
                attempt++;
    
                if (attempt < maxRetries) {
                    delayTime *= 3; // Exponential backoff (500ms → 1000ms → 2000ms)
                    // await delay(delayTime);
                } else {
                    // console.error("Max retries reached. Failed to show ad.");
                }
            }
        }
    };

    // Function to show interstitial ad
    const showInterstitialAd = async (): Promise<void> => {
        return new Promise(async (resolve, reject) => {
            try {
                if (!isStandard) {
                    resolve()
                    return;
                }
                if (isInterstitialLoaded && interstitialAd) {
                    await interstitialAd.show();
                    // isInterstitialAdShowing.current = true;
                } else {
                    // console.log("Interstitial ad not loaded yet.");
                    if (interstitialAd){
                        interstitialAd.load();
                        await retryShowAd(interstitialAd);
                    }
                }
            } catch (error) {

            } finally {
                // console.log(isInterstitialAdShowing.current);
                do {
                    await delay(1000);
                } while (isInterstitialAdShowing.current);
                // console.log(isInterstitialAdShowing.current);
                resolve();
            }
        });
    };

    // Function to show rewarded ad (with optional callback when reward is given)
    const showRewardedAd = async (onReward?: () => void) => {
        try {

            // if (!isStandard) {
            //     resolve()
            //     return;
            // }

            if (isRewardedLoaded && rewardedAd) {
                await rewardedAd.show();
                rewardedAd.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => {
                    onReward?.();
                });
            } else {
                // console.log("Rewarded ad not loaded yet.");
                if (rewardedAd) {
                    rewardedAd.load
                    retryShowAd(rewardedAd);
                }
            }
        } catch (error) {
            
        }
    };

    return (
        <AdContext.Provider value={{ showInterstitialAd, showRewardedAd, isInterstitialLoaded, isRewardedLoaded, mobileAdsReady }}>
            {children}
        </AdContext.Provider>
    );
};

export default AdProvider;
