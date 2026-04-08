import { StyleSheet } from 'react-native';
import { gutters, layout } from '../../constants';

export const styles = () =>
  StyleSheet.create({
    container: {
      ...layout.justifyBetween,
      ...layout.itemsCenter,
      ...layout.row,
      ...gutters.mb_24,
      ...gutters.px_24,
      ...gutters.pt_12,
    },
    viewAllButton: {
      paddingBottom: 2,
    },
  });

export default styles;
