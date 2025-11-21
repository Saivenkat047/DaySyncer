import React from 'react';
import { View } from 'react-native';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';

const BannerAds = () => {
  return (
    <View>

      {/* Banner Ad */}
      <BannerAd
        unitId={TestIds.BANNER} // Use your real Ad Unit ID here
        size={BannerAdSize.BANNER}
        onAdFailedToLoad={(error) => console.error('Banner Ad failed to load', error)}
      />
    </View>
  );
};

export default BannerAds;
