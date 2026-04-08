import { View, FlatList, StyleSheet, Pressable } from 'react-native';
import React, { useCallback, useState, useMemo } from 'react';
import { useGetProducts } from '../../hooks/useGetProducts';
import { Card, Icon, SectionHeader, Text } from '../../components';
import { gutters, layout } from '../../constants';
import LoaderKitView from 'react-native-loader-kit';
import { appColors } from '../../theme/colors';
import { useTranslation } from 'react-i18next';
import { getData, storeData } from '../../utils/mmkvStorage';
import { px, pxH } from '../../utils';
import { useAppTheme } from '../../theme';

const LOADER_SIZE = 50;
const FEATURED_PRODUCTS_START = 15;
const FEATURED_PRODUCTS_END = 25;
const SEARCH_HISTORY_KEY = 'search_history';

const LoadingIndicator = () => (
  <View style={styles.loaderContainer}>
    <LoaderKitView
      style={{ width: LOADER_SIZE, height: LOADER_SIZE }}
      name={'BallPulse'}
      animationSpeedMultiplier={1.0}
      color={appColors.primary}
    />
  </View>
);

const EmptySearchInput = ({
  onSelectHistory,
}: {
  onSelectHistory: (term: string) => void;
}) => {
  const { products, isLoading } = useGetProducts();
  const { t } = useTranslation();
  const { theme } = useAppTheme();

  const [history, setHistory] = useState<string[]>(() => {
    const historyJson = getData(SEARCH_HISTORY_KEY);
    return historyJson ? JSON.parse(historyJson) : [];
  });

  const featuredProducts = useMemo(() => {
    const data = (products || []) as any[];
    return data.slice(FEATURED_PRODUCTS_START, FEATURED_PRODUCTS_END);
  }, [products]);

  const clearHistory = useCallback(() => {
    storeData(SEARCH_HISTORY_KEY, JSON.stringify([]));
    setHistory([]);
  }, []);

  const removeHistoryItem = useCallback(
    (term: string) => {
      const newHistory = history.filter(h => h !== term);
      storeData(SEARCH_HISTORY_KEY, JSON.stringify(newHistory));
      setHistory(newHistory);
    },
    [history],
  );

  return (
    <View style={styles.emptyListContainer}>
      {history.length > 0 && (
        <View style={gutters.mb_24}>
          <View style={styles.historyHeader}>
            <Text fontWeight="bold" fontSize={18}>
              {t('recentSearches')}
            </Text>
            <Pressable onPress={clearHistory}>
              <Text color={appColors.primary} fontSize={14}>
                {t('clearAll')}
              </Text>
            </Pressable>
          </View>
          <View style={styles.historyList}>
            {history.map((item, index) => (
              <View key={index} style={styles.historyItem}>
                <Pressable
                  style={layout.flex_1}
                  onPress={() => onSelectHistory(item)}
                >
                  <Text color={theme.secondaryText} fontSize={14}>
                    {item}
                  </Text>
                </Pressable>
                <Pressable onPress={() => removeHistoryItem(item)}>
                  <Icon
                    name="close"
                    size={px(14)}
                    color={theme.secondaryText}
                  />
                </Pressable>
              </View>
            ))}
          </View>
        </View>
      )}

      <SectionHeader sectionTitle={t('featuredProducts')} noViewAll />
      {isLoading ? (
        <LoadingIndicator />
      ) : (
        <FlatList
          data={featuredProducts}
          renderItem={({ item }) => <Card product={item} />}
          contentContainerStyle={styles.productsContainer}
          keyExtractor={item =>
            item.id ? item.id.toString() : Math.random().toString()
          }
          horizontal
          ListEmptyComponent={() => (
            <Text textAlign="center">No Data Found</Text>
          )}
          showsHorizontalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  emptyListContainer: {
    ...gutters.mt_24,
  },
  loaderContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  productsContainer: {
    ...gutters.gap_32,
    ...gutters.p_4,
    ...gutters.px_24,
  },
  historyHeader: {
    ...layout.row,
    ...layout.justifyBetween,
    ...layout.itemsCenter,
    ...gutters.px_24,
    ...gutters.mb_12,
  },
  historyList: {
    ...gutters.px_24,
    ...layout.row,
    ...layout.wrap,
    gap: px(8),
  },
  historyItem: {
    backgroundColor: 'rgba(174, 174, 174, 0.1)',
    borderRadius: px(20),
    paddingHorizontal: px(12),
    paddingVertical: pxH(6),
    ...layout.row,
    ...layout.itemsCenter,
    gap: px(8),
  },
});

export default EmptySearchInput;
