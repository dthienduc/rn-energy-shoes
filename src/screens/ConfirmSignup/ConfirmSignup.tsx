import { View } from 'react-native';
import React, { useCallback, useState } from 'react';
import { Button, MainLayout, Text, TextInput } from '../../components';
import { styles } from '../Login/styles'; // Reusing Login styles for simplicity
import { useAppTheme } from '../../theme';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../constants';
import { appColors } from '../../theme/colors';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import { confirmSignUp } from 'aws-amplify/auth';
import { toast } from '../../utils/common';

const ConfirmSignup = () => {
  const { theme } = useAppTheme();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [code, setCode] = useState('');

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'confirmSignup'>>();
  const email = route.params?.email || '';

  const handleConfirm = useCallback(async () => {
    if (!code || code.length < 6) {
      toast(t('enterCode'), 'error');
      return;
    }
    setLoading(true);
    try {
      const { isSignUpComplete } = await confirmSignUp({
        username: email,
        confirmationCode: code,
      });

      if (isSignUpComplete) {
        toast(t('signupSuccess'), 'success');
        navigation.navigate('login');
      }
    } catch (error: any) {
      toast(error.message || t('verificationFailed'), 'error');
      console.error('Error confirming sign up', error);
    } finally {
      setLoading(false);
    }
  }, [code, email, navigation, t]);

  return (
    <MainLayout hideBottomTabs statusBarBackgroundColor={appColors.primary}>
      <View style={styles(theme).mainContainer}>
        <View style={styles(theme).container}>
          <View style={styles(theme).headerTextContainer}>
            <Text fontWeight="bold" fontSize={24} lineHeight={32}>
              {t('confirmSignUpTitle')}
            </Text>
            <Text fontWeight="medium" color={theme.secondaryText}>
              {t('confirmSignUpDesc')}
            </Text>
          </View>

          <TextInput
            label={t('verificationCode')}
            keyboardType="number-pad"
            placeholder={t('enterCode')}
            onValueChange={setCode}
            value={code}
            required
          />

          <Button
            isDisabled={!code || code.length < 6}
            isLoading={loading}
            title={t('verify')}
            alignSelf="stretch"
            size="large"
            onPress={handleConfirm}
          />
        </View>
      </View>
    </MainLayout>
  );
};

export default ConfirmSignup;
