import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { SvgXml } from 'react-native-svg'; // Assuming you're using SvgXml from react-native-svg
import MaterialCommunityIcon, { FA6Icon } from '../icons/DefMaterialCommunityIcon';
import Colors, { TColorObject } from '../ui/colors';
import { Margins } from '../ui/styles/styles';
import { TMaterialCommunityIconName, TMaterialIconName, TMemoizedFileIconProps } from '@/src/types/props';
import { TIconTypes } from '@/src/types/types';
import MaterialIcon from '../icons/DefMaterialIcon';
import { ImageBackground } from 'expo-image';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';


// Icon cache to store pre-rendered icons
const iconCache: { [key: string]: JSX.Element } = {};

// Function to generate or retrieve cached icons
const getCachedIcon = (iconName: string, iconType: TIconTypes, iconSize?: number, primaryColor?: string) => {
  if (!iconCache[`${iconName}_${iconSize}`]) {
    // Example SVG generation (replace with your actual SVG content)
    switch (iconType) {
        case "FA6":
            iconCache[`${iconName}_${iconSize}`] = <FA6Icon name={iconName} size={iconSize ?? 30} style={{padding: 0, margin: Margins.zero}} iconColor={primaryColor ?? Colors.light.primaryColor}/>;
            break;
        case "MaterialCommunityIcons":
            iconCache[`${iconName}_${iconSize}`] = <MaterialCommunityIcon name={iconName as TMaterialCommunityIconName} size={iconSize ?? 30} style={{padding: 0, margin: Margins.zero}} iconColor={primaryColor ?? Colors.light.primaryColor}/>;
            break;
        case "MaterialIcons":
            iconCache[`${iconName}_${iconSize}`] = <MaterialIcon name={iconName as TMaterialIconName} size={iconSize ?? 30} style={{padding: 0, margin: Margins.zero}} iconColor={primaryColor ?? Colors.light.primaryColor}/>;
            break;
        default:
            break;
    }
  }
  return iconCache[`${iconName}_${iconSize}`];
};

// Memoized component
const MemoizedFileIcon = memo(({ iconName, iconType, iconSize }: TMemoizedFileIconProps) => {
  const styles = useThemedStyles(makeStyles);
  return (
    <ImageBackground
      contentFit="fill"
      source={require('../../assets/images/pdf_background.png')}
      style={[styles.imageView, iconSize? {width: "100%", height: "100%"}: null]}
      imageStyle={styles.image}
    >
      <View style={styles.iconView}>
        {getCachedIcon(iconName || 'file-pdf', iconType || "FA6", iconSize)}
      </View>
    </ImageBackground>
  );
});

const makeStyles = (colors: TColorObject) => StyleSheet.create({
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
        // width: 65,
        // height: 65,
        width: "100%",
        height: "100%",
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
