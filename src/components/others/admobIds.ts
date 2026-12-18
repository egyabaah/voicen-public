import { Platform } from 'react-native';

// Configured with Google's official sample/test AdMob unit IDs for public builds.
// Replace these (and the App IDs in app.json) with your own AdMob IDs in production.

type TAdmobIds = {
    APP_OPEN: string;
    BANNER: string;
    INTERSTITIAL: string;
    REWARDED: string;
    REWARDED_INTERSTITIAL: string;
    GAM_APP_OPEN: string;
    GAM_BANNER: string;
    GAM_INTERSTITIAL: string;
    GAM_REWARDED: string;
    GAM_REWARDED_INTERSTITIAL: string;
    GAM_NATIVE: string;
    [key: string]: string | undefined; // To handle platform-specific properties
};

export const AdmobIds: TAdmobIds = {
    APP_OPEN: '',
    BANNER: '',
    INTERSTITIAL: '',
    REWARDED: '',
    REWARDED_INTERSTITIAL: '',
    GAM_APP_OPEN: '',
    GAM_BANNER: '',
    GAM_INTERSTITIAL: '',
    GAM_REWARDED: '',
    GAM_REWARDED_INTERSTITIAL: '',
    GAM_NATIVE: '',
    ...Platform.select<Partial<TAdmobIds>>({
        android: {
            APP_OPEN: 'ca-app-pub-3940256099942544/9257395921',
            BANNER: 'ca-app-pub-3940256099942544/6300978111',
            INTERSTITIAL: 'ca-app-pub-3940256099942544/1033173712',
            REWARDED: 'ca-app-pub-3940256099942544/5224354917',
            REWARDED_INTERSTITIAL: 'ca-app-pub-3940256099942544/5354046379',
            // REWARDED_INTERSTITIAL: 'ca-app-pub-3940256099942544/5354046379',
        },
        ios: {
            APP_OPEN: 'ca-app-pub-3940256099942544/5575463023',
            BANNER: 'ca-app-pub-3940256099942544/2934735716',
            INTERSTITIAL: 'ca-app-pub-3940256099942544/4411468910',
            REWARDED: 'ca-app-pub-3940256099942544/1712485313',
            REWARDED_INTERSTITIAL: 'ca-app-pub-3940256099942544/6978759866',
        },
    }),
};
