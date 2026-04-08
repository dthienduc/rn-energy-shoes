import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Control, Controller, FieldErrors } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { TextInput } from '../../components';
import { px, pxH } from '../../utils';
import { formatCardNumber, formatExpiryDate } from './utils';

interface CreditCardFormProps {
  control: Control<any>;
  errors: FieldErrors<any>;
}

const CreditCardForm = ({ control, errors }: CreditCardFormProps) => {
  const { t } = useTranslation();

  return (
    <Animated.View entering={FadeInDown.springify()} style={styles.cardDetails}>
      <Controller
        control={control}
        name="cardNumber"
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder={t('cardNumber')}
            value={value}
            onValueChange={val => onChange(formatCardNumber(val))}
            keyboardType="number-pad"
            maxLength={19}
            errorMessage={errors.cardNumber?.message as string}
          />
        )}
      />

      <View style={styles.row}>
        <View style={styles.expiryDateContainer}>
          <Controller
            control={control}
            name="expiryDate"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder={t('expiryDate')}
                value={value}
                onValueChange={text => onChange(formatExpiryDate(text))}
                keyboardType="number-pad"
                maxLength={5}
                errorMessage={errors.expiryDate?.message as string}
              />
            )}
          />
        </View>

        <View style={styles.cvvContainer}>
          <Controller
            control={control}
            name="cvv"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder={t('cvv')}
                value={value}
                onValueChange={onChange}
                keyboardType="number-pad"
                maxLength={4}
                secureTextEntry
                errorMessage={errors.cvv?.message as string}
              />
            )}
          />
        </View>
      </View>

      <Controller
        control={control}
        name="cardName"
        render={({ field: { onChange, value } }) => (
          <TextInput
            placeholder={t('cardholderName')}
            value={value}
            onValueChange={onChange}
            errorMessage={errors.cardName?.message as string}
          />
        )}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  cardDetails: {
    marginTop: pxH(16),
    gap: pxH(8),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  expiryDateContainer: {
    flex: 1,
    marginEnd: px(8),
  },
  cvvContainer: {
    flex: 1,
  },
});

export default CreditCardForm;
