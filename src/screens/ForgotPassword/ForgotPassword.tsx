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

import { resetPassword, confirmResetPassword } from 'aws-amplify/auth';
import { toast } from '../../utils/common';

const ForgotPassword = () => {
  const { theme } = useAppTheme();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'forgotPassword'>>();

  // Optionally pre-fill email if passed from Login screen
  React.useEffect(() => {
    if (route.params?.email) {
      setEmail(route.params.email);
    }
  }, [route.params?.email]);

  const handleSendCode = useCallback(async () => {
    if (!email) {
      toast(t('emailRequired'), 'error');
      return;
    }
    setLoading(true);
    try {
      const output = await resetPassword({ username: email });
      if (output.nextStep.resetPasswordStep === 'CONFIRM_RESET_PASSWORD_WITH_CODE') {
        toast(t('sendCode') + ' ' + 'Success', 'success');
        setStep(2);
      } else if (output.nextStep.resetPasswordStep === 'DONE') {
        toast('Password reset complete', 'success');
        navigation.navigate('login');
      }
    } catch (error: any) {
      toast(error.message || 'Failed to send code', 'error');
      console.error('Error resetting password', error);
    } finally {
      setLoading(false);
    }
  }, [email, navigation, t]);

  const handleConfirmReset = useCallback(async () => {
    if (!code || !newPassword) {
      toast('Code and new password are required', 'error');
      return;
    }
    setLoading(true);
    try {
      await confirmResetPassword({
        username: email,
        confirmationCode: code,
        newPassword,
      });
      toast(t('resetPassword') + ' ' + 'Success', 'success');
      navigation.navigate('login');
    } catch (error: any) {
      toast(error.message || 'Failed to reset password', 'error');
      console.error('Error confirming reset password', error);
    } finally {
      setLoading(false);
    }
  }, [code, email, navigation, newPassword, t]);

  return (
    <MainLayout hideBottomTabs statusBarBackgroundColor={appColors.primary}>
      <View style={styles(theme).mainContainer}>
        <View style={styles(theme).container}>
          <View style={styles(theme).headerTextContainer}>
            <Text fontWeight="bold" fontSize={24} lineHeight={32}>
              {t('forgotPasswordTitle')}
            </Text>
            <Text fontWeight="medium" color={theme.secondaryText}>
              {step === 1 ? t('forgotPasswordDesc') : t('confirmSignUpDesc')}
            </Text>
          </View>

          {step === 1 ? (
            <>
              <TextInput
                label={t('emailLabel')}
                keyboardType="email-address"
                placeholder={t('enterYourEmail')}
                onValueChange={setEmail}
                value={email}
                required
              />
              <Button
                isDisabled={!email}
                isLoading={loading}
                title={t('sendCode')}
                alignSelf="stretch"
                size="large"
                onPress={handleSendCode}
              />
            </>
          ) : (
            <>
              <TextInput
                label={t('verificationCode')}
                keyboardType="number-pad"
                placeholder={t('enterCode')}
                onValueChange={setCode}
                value={code}
                required
              />
              <TextInput
                label={t('newPassword')}
                isPassword
                placeholder={t('enterYourPassword')}
                onValueChange={setNewPassword}
                value={newPassword}
                required
              />
              <Button
                isDisabled={!code || !newPassword}
                isLoading={loading}
                title={t('resetPassword')}
                alignSelf="stretch"
                size="large"
                onPress={handleConfirmReset}
              />
            </>
          )}
        </View>
      </View>
    </MainLayout>
  );
};

export default ForgotPassword;
