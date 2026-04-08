import {Pressable, View} from 'react-native';
import React from 'react';
import Text from '../Text';
import {appColors} from '../../theme/colors';
import styles from './styles';
import {useTranslation} from 'react-i18next';
import {useAppTheme} from '../../theme';
interface SectionHeaderProps {
  sectionTitle: string;
  onViewAllPress?: () => void;
  noViewAll?: boolean;
}
const SectionHeader = ({
  sectionTitle,
  onViewAllPress,
  noViewAll,
}: SectionHeaderProps) => {
  const {t} = useTranslation();
  const {theme} = useAppTheme();
  return (
    <View style={styles().container}>
      <Text fontSize={20} fontWeight='semiBold' color={theme?.primaryText}>
        {sectionTitle}
      </Text>
      {!noViewAll && (
        <Pressable 
          onPress={onViewAllPress}
          style={styles().viewAllButton}
        >
          <Text fontSize={14} fontWeight='medium' color={appColors.primary}>
            {t('viewAll')}
          </Text>
        </Pressable>
      )}
    </View>
  );
};

export default SectionHeader;
