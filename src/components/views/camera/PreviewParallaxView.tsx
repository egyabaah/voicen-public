import React, { useRef } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { TColorObject } from '../../ui/colors';
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel';
import { PreviewParallaxViewProps } from '../../../types/props';
import CustomPagination from './CustomPagination';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { useTheme } from '@/src/contexts/ThemeContext';

const { width: PAGE_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const CAROUSEL_HEIGHT = SCREEN_HEIGHT * 0.7; // 70% of screen height

const PreviewParallaxView: React.FC<PreviewParallaxViewProps> = ({
    scannedImages,
    onUpdateImages,
    onCameraMode,
    onProcess,
    onCropImage,
    onRemoveImage,
    progress
}) => {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const ref = useRef<ICarouselInstance>(null);

    const onPressPagination = (index: number) => {
        ref.current?.scrollTo({
            count: index - progress.value,
            animated: true,
        });
    };

    return (
        <View style={styles.container}>
            <View style={styles.carouselContainer}>
                <Carousel
                    ref={ref}
                    width={PAGE_WIDTH}
                    // height={CAROUSEL_HEIGHT}
                    loop={false}
                    pagingEnabled={true}
                    snapEnabled={true}
                    onProgressChange={progress}
                    overscrollEnabled={false}
                    mode="parallax"
                    modeConfig={{
                        parallaxScrollingScale: 0.9,
                        parallaxScrollingOffset: 43,
                    }}
                    data={scannedImages}
                    renderItem={({ item }) => (
                        <View style={styles.imageContainer}>
                            <Image
                                source={{ uri: item.uri }}
                                style={styles.image}
                                contentFit="contain"
                            />
                        </View>
                    )}
                    withAnimation={{
                        type: 'timing',
                        config: {
                            duration: 100,
                        },
                    }}
                />
            </View>

            <View style={styles.bottomSection}>
                <CustomPagination
                    progress={progress}
                    data={scannedImages}
                    size={10}
                    dotStyle={{
                        borderRadius: 100,
                        backgroundColor: "rgba(0,0,0,0.2)",
                    }}
                    activeDotStyle={{
                        borderRadius: 100,
                        overflow: "hidden",
                        backgroundColor: colors.primaryColor
                    }}
                    containerStyle={styles.pagination}
                    horizontal={true}
                    onPress={onPressPagination}
                />
            </View>
        </View>
    );
};

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: Colors.light.primaryBackground,
        backgroundColor: colors.cardBackground,
    },
    carouselContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageContainer: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    bottomSection: {
        // backgroundColor: Colors.light.primaryBackground,
        backgroundColor: colors.cardBackground,
        borderTopWidth: 1,
        borderTopColor: colors.inactiveBorder,
        paddingVertical: 10,
    },
    pagination: {
        gap: 5,
        marginHorizontal: 20,
    },
    controlBar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderTopWidth: 1,
        borderTopColor: colors.inactiveBorder,
    },
    controlButton: {
        padding: 10,
    },
});

export default PreviewParallaxView; 