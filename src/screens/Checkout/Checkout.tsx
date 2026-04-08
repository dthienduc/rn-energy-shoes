import React, { useState } from 'react';
import {
  View,
  Pressable,
  StyleSheet,
  Modal,
  ScrollView,
  Image,
} from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import LottieView from 'lottie-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  MainLayout,
  NavigationHeader,
  NavigationAction,
  Text,
  TextInput,
  Button,
  Price,
  Icon,
} from '../../components';
import { useAppTheme } from '../../theme';
import { RootState } from '../../store/store';
import { clearCart } from '../../store/slices/cart.slice';
import { addOrder } from '../../store/slices/orders.slice';
import { appColors } from '../../theme/colors';
import { createCheckoutSchema } from './schema';
import { Theme } from '../../constants';
import DropdownMenu from '../../components/DropDownMenu';
import { px, pxH } from '../../utils';
import CreditCardForm from './CreditCardForm';

import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../constants/types';

const Checkout = () => {
  const { theme } = useAppTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const cartStore = useSelector((state: RootState) => state.cart);
  const route = useRoute<RouteProp<RootStackParamList, 'checkout'>>();
  const buyNowProduct = route.params?.buyNowProduct || null;

  const countries = [
    { label: t('egypt'), value: 'egypt' },
    { label: t('saudiArabia'), value: 'saudi' },
    { label: t('uae'), value: 'uae' },
  ];
  const cities = {
    egypt: [t('cairo'), t('alexandria'), t('giza'), t('aswan')],
    saudi: [t('riyadh'), t('jeddah'), t('mecca'), t('medina')],
    uae: [t('dubai'), t('abuDhabi'), t('sharjah'), t('ajman')],
  };

  const [selectedCountry, setSelectedCountry] = useState('egypt');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const items = buyNowProduct ? [buyNowProduct] : cartStore;
  const subtotal = items.reduce(
    (acc, current) => acc + current.price * (current.quantity || 1),
    0,
  );
  const shippingCost = 50;
  const total = subtotal + shippingCost;

  const {
    control,
    formState: { errors, isValid },
    watch,
    setValue,
  } = useForm({
    resolver: yupResolver(createCheckoutSchema(t)),
    mode: 'onChange',
    defaultValues: {
      paymentMethod: 'cod',
    },
  });

  const paymentMethod = watch('paymentMethod');

  const onSubmit = () => {
    const formData = watch();

    const order = {
      id: Date.now().toString(),
      items,
      subtotal,
      shippingCost,
      total,
      date: new Date().toISOString(),
      contactInfo: {
        email: formData.email,
        phone: formData.phone,
      },
      deliveryAddress: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        address: formData.address,
        apartment: formData.apartment || '',
        city: formData.city,
        country: formData.country,
        postalCode: formData.postalCode || '',
      },
      paymentMethod: formData.paymentMethod,
      status: 'completed' as const,
    };

    dispatch(addOrder(order));

    if (!buyNowProduct) {
      dispatch(clearCart());
    }

    setShowSuccessModal(true);

    setTimeout(() => {
      setShowSuccessModal(false);
      navigation.navigate('homeBottomTabs' as never);
    }, 3000);
  };

  const PaymentOption = ({
    value,
    label,
    iconName,
  }: {
    value: string;
    label: string;
    iconName?: string;
  }) => {
    const isSelected = paymentMethod === value;
    return (
      <Pressable
        style={[
          styles(theme).paymentOption,
          isSelected && styles(theme).paymentOptionSelected,
        ]}
        onPress={() => setValue('paymentMethod', value as any)}
      >
        <View style={styles(theme).paymentOptionLeft}>
          <View
            style={[
              styles(theme).radio,
              isSelected && styles(theme).radioSelected,
            ]}
          >
            {isSelected && <View style={styles(theme).radioDot} />}
          </View>
          <Text fontSize={15} fontWeight="medium">
            {label}
          </Text>
        </View>
        {iconName === 'card' && (
          <View style={styles(theme).paymentIcons}>
            <Icon name="visa" size={32} color={theme.primaryText} />
            <Icon
              name="chip"
              size={24}
              color={theme.primaryText}
              style={styles(theme).chipIcon}
            />
          </View>
        )}
      </Pressable>
    );
  };

  return (
    <MainLayout
      isFixedHeader
      hideBottomTabs
      header={
        <NavigationHeader
          title={t('checkout')}
          startAction={<NavigationAction.BackButton />}
        />
      }
    >
      <ScrollView contentContainerStyle={styles(theme).container}>
        <Animated.View
          entering={FadeInDown.delay(100).springify()}
          style={styles(theme).section}
        >
          <Text
            fontSize={18}
            fontWeight="semiBold"
            style={styles(theme).sectionTitle}
          >
            {t('orderSummary')}
          </Text>
          <View style={styles(theme).summaryCard}>
            <View style={{ gap: pxH(8), marginBottom: pxH(16) }}>
              {items.map(item => (
                <View
                  key={String(item.id)}
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: px(12),
                    }}
                  >
                    <Image
                      source={{ uri: item.imageURL }}
                      width={40}
                      height={40}
                      style={{ borderRadius: px(8) }}
                    />
                    <Text numberOfLines={1}>{item.name}</Text>
                  </View>
                  <Text fontWeight="bold">x{item.quantity || 1}</Text>
                </View>
              ))}
            </View>
            <View style={styles(theme).summaryRow}>
              <Text fontSize={14}>{t('subtotal')}</Text>
              <Price priceSize={14} price={subtotal} />
            </View>
            <View style={styles(theme).summaryRow}>
              <Text fontSize={14}>{t('shipping')}</Text>
              <Price priceSize={14} price={shippingCost} />
            </View>
            <View style={styles(theme).divider} />
            <View style={styles(theme).summaryRow}>
              <Text fontSize={16} fontWeight="semiBold">
                {t('total')}
              </Text>
              <Price price={total} priceSize={18} />
            </View>
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(200).springify()}
          style={styles(theme).section}
        >
          <Text
            fontSize={18}
            fontWeight="semiBold"
            style={styles(theme).sectionTitle}
          >
            {t('contactInformation')}
          </Text>

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder={t('email')}
                value={value}
                onValueChange={onChange}
                keyboardType="email-address"
                autoCapitalize="none"
                errorMessage={errors.email?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="phone"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder={t('phone')}
                value={value}
                onValueChange={onChange}
                keyboardType="phone-pad"
                errorMessage={errors.phone?.message}
                maxLength={11}
              />
            )}
          />
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(300).springify()}
          style={styles(theme).section}
        >
          <Text
            fontSize={18}
            fontWeight="semiBold"
            style={styles(theme).sectionTitle}
          >
            {t('deliveryAddress')}
          </Text>

          <Controller
            control={control}
            name="country"
            render={({ field: { onChange, value } }) => (
              <DropdownMenu
                data={[...countries]}
                value={value}
                setValue={val => {
                  setSelectedCountry(val);
                  onChange(val);
                }}
                placeholder={t('selectCountry')}
              />
            )}
          />

          <Controller
            control={control}
            name="city"
            render={({ field: { onChange, value } }) => (
              <DropdownMenu
                data={cities[selectedCountry as keyof typeof cities]?.map(
                  city => ({
                    label: city,
                    value: city,
                  }),
                )}
                value={value}
                setValue={onChange}
                placeholder={t('selectCity')}
              />
            )}
          />

          <Controller
            control={control}
            name="firstName"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder={t('firstName')}
                value={value}
                onValueChange={onChange}
                errorMessage={errors.firstName?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="lastName"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder={t('lastName')}
                value={value}
                onValueChange={onChange}
                errorMessage={errors.lastName?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="address"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder={t('address')}
                value={value}
                onValueChange={onChange}
                errorMessage={errors.address?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="apartment"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder={t('apartment')}
                value={value || ''}
                onValueChange={onChange}
              />
            )}
          />

          <Controller
            control={control}
            name="postalCode"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder={t('postalCode')}
                value={value || ''}
                onValueChange={onChange}
                keyboardType="number-pad"
                errorMessage={errors.postalCode?.message}
              />
            )}
          />
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(400).springify()}
          style={styles(theme).section}
        >
          <Text
            fontSize={18}
            fontWeight="semiBold"
            style={styles(theme).sectionTitle}
          >
            {t('paymentMethod')}
          </Text>

          <Controller
            control={control}
            name="paymentMethod"
            render={() => (
              <View style={styles(theme).paymentMethods}>
                <PaymentOption value="cod" label={t('cashOnDelivery')} />
                <PaymentOption
                  value="card"
                  label={t('creditCard')}
                  iconName="card"
                />
              </View>
            )}
          />

          {paymentMethod === 'card' && (
            <CreditCardForm control={control} errors={errors} />
          )}
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(500).springify()}
          style={styles(theme).submitSection}
        >
          <Button
            title={t('pay')}
            size="large"
            onPress={onSubmit}
            isDisabled={!isValid}
          />
        </Animated.View>
      </ScrollView>

      <Modal transparent visible={showSuccessModal} animationType="fade">
        <View style={styles(theme).modalOverlay}>
          <LottieView
            source={require('../../assets/animations/successful.json')}
            autoPlay
            loop={false}
            style={styles(theme).lottieAnimation}
          />
          <Text color="white" fontSize={24} fontWeight="bold">
            {t('paymentSuccessful')}
          </Text>
        </View>
      </Modal>
    </MainLayout>
  );
};

const styles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: px(24),
      paddingBottom: pxH(24),
    },
    section: {
      marginTop: pxH(24),
      gap: pxH(16),
    },
    sectionTitle: {
      marginBottom: pxH(16),
    },
    summaryCard: {
      backgroundColor: theme.cardBackground,
      borderRadius: px(16),
      padding: px(16),
      shadowColor: '#000',
      shadowOffset: { width: 0, height: pxH(2) },
      shadowOpacity: 0.1,
      shadowRadius: px(8),
      elevation: 3,
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    divider: {
      height: 1,
      backgroundColor: theme.infoBorder,
      marginVertical: pxH(8),
    },
    paymentMethods: {
      gap: pxH(12),
    },
    paymentOption: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme.cardBackground,
      borderRadius: px(12),
      padding: px(16),
      borderWidth: 2,
      borderColor: 'transparent',
    },
    paymentOptionSelected: {
      borderColor: appColors.primary,
      backgroundColor: theme.cardBackground,
    },
    paymentOptionLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: px(12),
    },
    radio: {
      width: px(20),
      height: pxH(20),
      borderRadius: px(10),
      borderWidth: 2,
      borderColor: theme.secondaryText,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioSelected: {
      borderColor: appColors.primary,
    },
    radioDot: {
      width: px(10),
      height: pxH(10),
      borderRadius: px(5),
      backgroundColor: appColors.primary,
    },
    paymentIcons: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    chipIcon: {
      marginLeft: px(8),
    },
    submitSection: {
      marginTop: pxH(32),
      marginBottom: pxH(20),
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    lottieAnimation: {
      width: px(300),
      height: pxH(300),
    },
  });

export default Checkout;
