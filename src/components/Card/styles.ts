import { Dimensions, StyleSheet } from 'react-native';
import { gutters, layout, Theme } from '../../constants';
import { moderateScale, px, pxH } from '../../utils';
const { width } = Dimensions.get('window');
export const styles = (
  theme: Theme,
  isFullWidth?: boolean,
  isDarkMode?: boolean,
) =>
  StyleSheet.create({
    container: {
      ...gutters.gapH_12,
      width: isFullWidth ? '100%' : width * 0.45,
      backgroundColor: theme.cardBackground,
      ...gutters.radius_24,
      ...layout.overflowHidden,
      shadowColor: isDarkMode ? '#fff' : '#000',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: isDarkMode ? 0.08 : 0.12,
      shadowRadius: 16,
      elevation: isDarkMode ? 0 : 8,
    },
    imageContainer: {
      ...layout.fullWidth,
      aspectRatio: 1.1,
      ...layout.overflowHidden,
      backgroundColor: isDarkMode ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)',
    },
    loveContainer: {
      ...layout.selfEnd,
      ...gutters.p_12,
    },
    rateContainer: {
      ...layout.row,
      ...layout.itemsCenter,
      ...gutters.gap_4,
      ...layout.selfEnd,
      backgroundColor: isDarkMode ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.65)',
      ...gutters.px_10,
      ...gutters.py_4,
      borderBottomLeftRadius: moderateScale(20),
      borderTopRightRadius: 0,
    },
    nameAndDescription: { paddingHorizontal: isFullWidth ? px(16) : px(8) },
    productName: { height: pxH(24) },
    cardFooter: {
      ...layout.row,
      ...layout.justifyBetween,
      ...layout.itemsCenter,
      ...gutters.gap_4,
      paddingStart: isFullWidth ? px(16) : px(8),
    },
    priceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: px(6),
    },
    strikethrough: {
      textDecorationLine: 'line-through',
    },
    addButton: {
      borderTopEndRadius: 0,
      borderTopStartRadius: moderateScale(16),
      borderBottomStartRadius: 0,
      ...gutters.p_12,
    },
  });
export default styles;
