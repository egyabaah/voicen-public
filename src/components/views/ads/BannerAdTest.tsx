import React, { useState, useRef } from 'react';
import { Platform, View } from 'react-native';
import { BannerAd, BannerAdSize, TestIds, useForeground } from 'react-native-google-mobile-ads';
import { AdmobIds } from '../../others/admobIds';

// const adUnitId = __DEV__ ? TestIds.ADAPTIVE_BANNER : 'ca-app-pub-xxxxxxxxxxxxx/yyyyyyyyyyyyyy';
const adUnitId = __DEV__ ? TestIds.ADAPTIVE_BANNER : AdmobIds.BANNER;

export default function BannerTestAd() {
  const bannerRef = useRef<BannerAd>(null);

  // (iOS) WKWebView can terminate if app is in a "suspended state", resulting in an empty banner when app returns to foreground.
  // Therefore it's advised to "manually" request a new ad when the app is foregrounded (https://groups.google.com/g/google-admob-ads-sdk/c/rwBpqOUr8m8).
  useForeground(() => {
    Platform.OS === 'ios' && bannerRef.current?.load();
  })

  return (
    <View style={{width: "100%", height: 50}}>

        <BannerAd 
          ref={bannerRef} 
          unitId={adUnitId} 
          size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER} 
          // requestOptions={{
          //   networkExtras: {
          //     collapsible: 'bottom',
          //   },
          // }}
        />
    </View>
  );
}
