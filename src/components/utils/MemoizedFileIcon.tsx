import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { SvgXml } from 'react-native-svg'; // Assuming you're using SvgXml from react-native-svg
import MaterialCommunityIcon, { FA6Icon } from '../icons/DefMaterialCommunityIcon';
import Colors from '../ui/colors';
import { Margins } from '../ui/styles/styles';
import { TMemoizedFileIconProps } from '@/src/types/props';
import { TIconTypes } from '@/src/types/types';
import MaterialIcon from '../icons/DefMaterialIcon';
import { ImageBackground } from 'expo-image';


// Icon cache to store pre-rendered icons
const iconCache: { [key: string]: JSX.Element } = {};

// Function to generate or retrieve cached icons
const getCachedIcon = (iconName: string, iconType: TIconTypes) => {
  if (!iconCache[iconName]) {
    // Example SVG generation (replace with your actual SVG content)
    switch (iconType) {
        case "FA6":
            iconCache[iconName] = <FA6Icon name={iconName} size={30} style={styles.documentIcon} iconColor={Colors.light.primaryColor}/>;
            break;
        case "MaterialCommunityIcons":
            iconCache[iconName] = <MaterialCommunityIcon name={iconName} size={30} style={styles.documentIcon} iconColor={Colors.light.primaryColor}/>;
            break;
        case "MaterialIcons":
            iconCache[iconName] = <MaterialIcon name={iconName} size={30} style={styles.documentIcon} iconColor={Colors.light.primaryColor}/>;
            break;
        default:
            break;
    }
  }
  return iconCache[iconName];
};

// Memoized component
const MemoizedFileIcon = memo(({ iconName, iconType }: TMemoizedFileIconProps) => {
  return (
    <ImageBackground
      contentFit="fill"
      source={require('../../assets/images/pdf_background.png')}
      style={styles.imageView}
      imageStyle={styles.image}
    >
      <View style={styles.iconView}>
        {getCachedIcon(iconName || 'file-pdf', iconType || "FA6")}
      </View>
    </ImageBackground>
  );
});

const styles = StyleSheet.create({
    imageView: {
        width: 65,
        height: 65,
        marginTop: "auto",
        marginBottom: "auto",
        marginRight: Margins.l,
        borderRadius: 10,
        // alignContent: "center",
        justifyContent: "center",

    },
    image: {
        width: 65,
        height: 65,
        borderRadius: 10
    },
    iconView: {
        alignItems: "center",
        // backgroundColor: "red"
    },
    documentIcon: {
        // backgroundColor: "green",
        // alignSelf: "center",
        // marginLeft: "auto"
        padding: 0,
        margin: Margins.zero
    }
})

export default MemoizedFileIcon;
