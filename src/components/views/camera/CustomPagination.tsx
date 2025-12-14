import React from 'react';
import { View, StyleSheet, ScrollView, ViewStyle } from 'react-native';
import { SharedValue } from 'react-native-reanimated';
import { TColorObject } from '../../ui/colors';
import PaginationItem, { DotStyle } from './PaginationItem';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { useTheme } from '@/src/contexts/ThemeContext';

interface CustomPaginationProps<T> {
    progress: SharedValue<number>;
    data: Array<T>;
    renderItem?: (item: T, index: number) => React.ReactNode;
    containerStyle?: ViewStyle;
    dotStyle?: DotStyle;
    activeDotStyle?: DotStyle;
    size?: number;
    horizontal?: boolean;
    onPress?: (index: number) => void;
}

const CustomPagination = <T extends {}>(props: CustomPaginationProps<T>) => {
    const { colors } = useTheme();
    const {
        activeDotStyle,
        dotStyle,
        progress,
        horizontal = true,
        data,
        size,
        containerStyle,
        renderItem,
        onPress,
    } = props;

    if (
        typeof size === "string" ||
        typeof dotStyle?.width === "string" ||
        typeof dotStyle?.height === "string"
    )
        throw new Error("size/width/height must be a number");

    return (
        <ScrollView
            style={[
                {
                    alignSelf: "center",
                },
                horizontal
                    ? {
                        flexDirection: "row",
                    }
                    : {
                        flexDirection: "column",
                    },
                containerStyle,
            ]}
            horizontal
        >
            <View style={{ justifyContent: "space-between", flexDirection: "row", gap: 5 }}>
                {data.map((item, index) => (
                    <PaginationItem
                        key={index}
                        index={index}
                        size={size}
                        count={data.length}
                        dotStyle={dotStyle}
                        animValue={progress}
                        horizontal={!horizontal}
                        activeDotStyle={activeDotStyle}
                        onPress={() => onPress?.(index)}
                    >
                        {renderItem?.(item, index)}
                    </PaginationItem>
                ))}
            </View>
        </ScrollView>
    );
};

export default CustomPagination; 