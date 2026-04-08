//using react.memo with the rendering item of a flatList is good
import { View, ImageBackground, Pressable, StyleSheet } from 'react-native';
import React, { useCallback } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { BlurView } from '@react-native-community/blur';
import { useAppTheme } from '../../theme';
import styles from './styles';
import Text from '../Text';
import Icon from '../Icon';
import { appColors } from '../../theme/colors';
import Price from '../Price';
import { ProductDto, RootStackParamList, Routes } from '../../constants';
import IconButton from '../IconButton';
import NavigationAction from '../NavigationAction';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SheetManager } from 'react-native-actions-sheet';
import { applyDiscount, moderateScale } from '../../utils';

type CardProps = {
  product: ProductDto;
  isShowDetails?: boolean;
  testID?: string;
};

const Card = ({ product, isShowDetails, testID }: CardProps) => {
  const { theme, isDarkMode } = useAppTheme();
  const { name, imageURL, price, average_rating, discount, description } =
    product;

  const scale = useSharedValue(1);
  const elevation = useSharedValue(2);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    elevation: elevation.value,
    shadowOpacity: withTiming(scale.value === 1 ? 0.1 : 0.25),
  }));

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const handleAddToCart = useCallback(() => {
    SheetManager.show('add-to-cart-sheet', {
      payload: { product },
    });
  }, [product]);

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPressIn={() => {
          scale.value = withSpring(0.95);
          elevation.value = withTiming(8);
        }}
        onPressOut={() => {
          scale.value = withSpring(1);
          elevation.value = withTiming(2);
        }}
        style={styles(theme, isShowDetails, isDarkMode).container}
        onPress={() => navigation.push(Routes.PRODUCT_DETAILS, { product })}
      >
        <ImageBackground
          source={{ uri: imageURL }}
          resizeMode="cover"
          style={styles(theme).imageContainer}
        >
          {average_rating &&
            (isShowDetails ? (
              <View style={styles(theme).loveContainer}>
                <NavigationAction.LoveButton
                  product={product}
                  noBackground
                  iconSize="large"
                />
              </View>
            ) : (
              <View style={styles(theme).rateContainer}>
                <BlurView
                  style={StyleSheet.absoluteFill}
                  blurType={isDarkMode ? 'dark' : 'light'}
                  blurAmount={10}
                  reducedTransparencyFallbackColor="white"
                />
                <Icon
                  name="star-fill"
                  size={moderateScale(14)}
                  color={appColors.yellow}
                />
                <Text
                  fontWeight="semiBold"
                  fontSize={14}
                  color={isDarkMode ? appColors.white : appColors.black}
                >
                  {average_rating.toFixed(1)}
                </Text>
              </View>
            ))}
        </ImageBackground>
        <View style={styles(theme, isShowDetails).nameAndDescription}>
          <Text
            fontSize={isShowDetails ? 18 : 16}
            numberOfLines={1}
            style={styles(theme).productName}
          >
            {name}
          </Text>
          {isShowDetails && (
            <Text
              color={theme.secondaryText}
              fontSize={isShowDetails ? 14 : 12}
              numberOfLines={2}
            >
              {description}
            </Text>
          )}
        </View>

        <View style={styles(theme, isShowDetails).cardFooter}>
          <View style={styles(theme).priceContainer}>
            <Price
              price={discount ? applyDiscount(price, discount) : price}
              priceSize={isShowDetails ? 22 : 18}
            />
            {discount && (
              <Text
                style={styles(theme).strikethrough}
                color={appColors.gray100}
                fontSize={isShowDetails ? 18 : 14}
              >
                {price}
              </Text>
            )}
          </View>
          <IconButton
            onPress={handleAddToCart}
            testID={testID}
            iconName="plus-icon-2"
            backgroundColor={isDarkMode ? appColors.white : appColors.primary}
            iconColor={isDarkMode ? appColors.black : appColors.white}
            style={styles(theme).addButton}
            iconSize={isShowDetails ? 'large' : 'medium'}
          />
        </View>
      </Pressable>
    </Animated.View>
  );
};

export default React.memo(Card);
