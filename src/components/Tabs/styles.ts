import { StyleSheet } from 'react-native';
import { Theme } from '../../constants';
import { appColors } from '../../theme/colors';
import { px, pxH } from '../../utils';

export const styles = (theme: Theme, variant?: 'categories' | 'sizes') =>
  StyleSheet.create({
    tabsContainer: {
      flexGrow: variant === 'sizes' ? 1 : 0,
      gap: px(16),
      marginBottom: pxH(24),
      justifyContent: 'space-between',
    },
    tabContainer: {
      paddingHorizontal: px(20),
      paddingVertical: variant === 'categories' ? pxH(8) : pxH(12),
      borderRadius: px(30),
      justifyContent: 'center',
      alignItems: 'center',
    },
    activeTabContainer: {
      backgroundColor: appColors.primary,
      shadowColor: appColors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 6,
    },
    inactiveTabColor: {
      backgroundColor: theme.cardBackground,
      borderWidth: 1,
      borderColor: appColors.gray500,
    },
  });
export default styles;
