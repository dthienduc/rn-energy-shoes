import { StyleSheet, FlatList, View, Pressable, Image } from 'react-native';
import React, { useState, useMemo, useCallback } from 'react';
import { Icon, MainLayout, SearchBar, Text } from '../../components';
import { isArabic } from '../../localization/i18next';
import { gutters, RootStackParamList, Routes, Theme } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { px, pxH } from '../../utils';
import { useAppTheme } from '../../theme';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import NoProductsFound from './NoProductsFound';
import { useGetProducts } from '../../hooks/useGetProducts';
import { appColors } from '../../theme/colors';
import LoaderKitView from 'react-native-loader-kit';
import EmptySearchInput from './EmptySearchInput';
import { useDebounce } from '../../hooks/useDebounce';
import { getData, storeData } from '../../utils/mmkvStorage';
import Price from '../../components/Price';

const SEARCH_HISTORY_KEY = 'search_history';

const SearchForProduct = () => {
  const { products, isLoading } = useGetProducts();
  const data = useMemo(() => (products || []) as any[], [products]);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { theme } = useAppTheme();
  const [search, setSearch] = useState<string>('');
  const debouncedSearch = useDebounce(search, 300);
  const isSearchEmpty = search === '';

  const saveSearchHistory = (term: string) => {
    if (!term.trim()) return;
    const historyJson = getData(SEARCH_HISTORY_KEY) || '[]';
    let history: string[] = JSON.parse(historyJson);
    history = [term, ...history.filter(h => h !== term)].slice(0, 10);
    storeData(SEARCH_HISTORY_KEY, JSON.stringify(history));
  };

  const filteredData = useMemo(() => {
    return data.filter(product =>
      debouncedSearch === ''
        ? undefined
        : product.name.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );
  }, [data, debouncedSearch]);

  const handleItemPress = useCallback(
    (item: any) => {
      saveSearchHistory(item.name);
      navigation.navigate(Routes.PRODUCT_DETAILS, { product: item });
    },
    [navigation],
  );

  return (
    <MainLayout isFixedHeader hideBottomTabs>
      <View style={styles(theme).container}>
        <View style={styles().header}>
          <Pressable onPress={() => navigation.goBack()}>
            <Icon
              name={isArabic ? 'arrow-right-2' : 'arrow-left-2'}
              size={px(16)}
              color={theme.primaryText}
            />
          </Pressable>
          <View style={styles().searchBarContainer}>
            <SearchBar isAutoFocus onSearch={val => setSearch(val)} />
          </View>
        </View>
        {isLoading ? (
          <View
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
          >
            <LoaderKitView
              style={{ width: 50, height: 50 }}
              name={'BallPulse'}
              animationSpeedMultiplier={1}
              color={appColors.primary}
            />
          </View>
        ) : (
          <FlatList
            data={filteredData}
            ListEmptyComponent={
              isSearchEmpty ? (
                <EmptySearchInput onSelectHistory={setSearch} />
              ) : (
                <NoProductsFound />
              )
            }
            showsVerticalScrollIndicator={false}
            keyExtractor={item => item.id.toString()}
            contentContainerStyle={gutters.pb_24}
            renderItem={({ item }) => (
              <Pressable
                style={styles(theme).item}
                onPress={() => handleItemPress(item)}
              >
                <Image
                  source={{ uri: item.imageURL }}
                  style={styles().image}
                  resizeMode="cover"
                />
                <View style={styles().itemInfo}>
                  <Text
                    color={theme.secondaryText}
                    fontSize={12}
                    numberOfLines={1}
                  >
                    {item.brand}
                  </Text>
                  <Text
                    color={theme.primaryText}
                    fontSize={14}
                    fontWeight="semiBold"
                    numberOfLines={1}
                  >
                    {item.name}
                  </Text>
                  <Price price={item.price} priceSize={12} />
                </View>
                <Icon
                  name={isArabic ? 'arrow-left-2' : 'arrow-right-2'}
                  size={px(12)}
                  color={theme.secondaryText}
                />
              </Pressable>
            )}
          />
        )}
      </View>
    </MainLayout>
  );
};

const styles = (theme?: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme?.backgroundColor,
      ...gutters.mt_24,
    },
    header: {
      paddingHorizontal: px(24),
      flexDirection: 'row',
      alignItems: 'center',
      gap: px(16),
      ...gutters.mb_16,
    },
    searchBarContainer: {
      flex: 1,
    },
    item: {
      flexDirection: 'row',
      paddingVertical: pxH(12),
      borderColor: theme?.infoBorder,
      borderBottomWidth: px(1),
      paddingHorizontal: px(24),
      alignItems: 'center',
      gap: px(12),
    },
    image: {
      width: px(56),
      height: px(56),
      borderRadius: px(12),
      backgroundColor: theme?.bottomSheetBackground,
    },
    itemInfo: {
      flex: 1,
      justifyContent: 'center',
    },
  });

export default SearchForProduct;
