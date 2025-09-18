import React, {useEffect, useState} from 'react';
import {Keyboard, Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS, FONTS} from '../../../../themes';
import {styles} from './styles';

// svg icons
import LeftChevron from '../../../../assets/svg/common/leftChevron.svg';
import Lock from '../../../../assets/svg/login/lock.svg';
import AppLogo1 from '../../../../assets/svg/logo/appLogo_1.svg';

// utility
import {validateConfirmPassword} from '../../../../utility/inputValidations';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../routes';

// custom components
import {useTranslation} from 'react-i18next';
import BaseContainer from '../../../../components/baseContainer';
import Button from '../../../../components/button';
import InputField from '../../../../components/inputField';
import IntimationText from '../../../../components/intimationText';
import {showToast} from '../../../../components/toastMessage';
import {useAppDispatch, useAppSelector} from '../../../../redux/hooks';
import {
  createOrResetPasswordRequest,
  updateInitialRouteName,
} from '../../../../redux/slices/authSlice';

const ResetPassword: React.FC = () => {
  const {t} = useTranslation();

  const dispatch = useAppDispatch();

  const {accessToken} = useAppSelector(state => state?.auth);

  const navigation = useNavigation<NavigationProp>();

  // states
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  // Keyboard visibility state
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setIsKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setIsKeyboardVisible(false);
      },
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const reset = () => {
    const {passwordError, confirmPasswordError} = validateConfirmPassword(
      newPassword,
      confirmPassword,
      t,
    );

    setPasswordError(passwordError);
    setConfirmPasswordError(confirmPasswordError);

    if (!passwordError && !confirmPasswordError) {
      dispatch(
        createOrResetPasswordRequest({
          data: {
            password: newPassword,
            confirmPassword: confirmPassword,
            token: accessToken,
            isFirstTimePasswordCreation: false,
          },
          async callBack(response: any) {
            showToast('success', response?.message, '');
            dispatch(updateInitialRouteName('login_fieldOfficer'));
            navigation.reset({
              index: 0,
              routes: [{name: 'login_fieldOfficer'}],
            });
          },
          async errCallBack(response: any) {
            if (
              response ==
              'This is your previous password. Please try a new one.'
            ) {
              setPasswordError(`${t('This_is_your_previous_Password')}`);
            }
          },
        }),
      );
    }
  };

  const handleNewPasswordChange = (value: string) => {
    const trimmedValue = value.replace(/\s/g, '');
    setNewPassword(trimmedValue);
    if (trimmedValue.length >= 30) {
      setPasswordError('Maximum of 30 characters reached');
    } else if (trimmedValue.length < 8) {
      setPasswordError('Password must be at least 8 characters long.');
    } else {
      setPasswordError('');
    }
  };

  const handleConfirmPasswordChange = (value: string) => {
    const trimmedValue = value.replace(/\s/g, '');
    setConfirmPassword(trimmedValue);
    if (trimmedValue.length >= 30) {
      setConfirmPasswordError('Maximum of 30 characters reached');
    } else if (trimmedValue.length < 8) {
      setConfirmPasswordError('Password must be at least 8 characters long.');
    } else {
      setConfirmPasswordError('');
    }
  };

  return (
    <BaseContainer
      headerChild={
        <View style={styles.headerContainer}>
          <TouchableOpacity
            style={styles.backButton}
            hitSlop={15}
            activeOpacity={0.5}
            onPress={() => {
              navigation?.goBack();
            }}>
            <LeftChevron />
          </TouchableOpacity>
          <View style={styles.appLogoContainer}>
            <AppLogo1 />
          </View>
        </View>
      }
      headerChildStyle={{flex: isKeyboardVisible ? 0.3 : 0.4}}
      bodyChildrenStyle={{flex: isKeyboardVisible ? 0.7 : 0.6}}
      bodyChildren={
        <KeyboardAwareScrollView
          style={styles.bodyContainer}
          contentContainerStyle={styles.bodyContentContainer}
          extraScrollHeight={0}
          keyboardShouldPersistTaps="handled"
          enableOnAndroid={true}>
          <Text
            numberOfLines={1}
            style={[
              styles.welcomeText,
              FONTS.txtStyleFuturaSemiBold(24, COLORS.black_1),
            ]}>
            Create New Password
          </Text>
          <Text
            style={[
              styles.subHeading,
              FONTS.txtStyleFuturaRegular(15, COLORS.black_1),
            ]}>
            You can reset your password by entering a new password below
          </Text>

          <InputField
            label="New Password"
            maxLength={30}
            secureTextEntry={true}
            placeholder="New Password"
            inputBoxStyle={passwordError ? {borderColor: COLORS.primary} : {}}
            placeholderTextColor={COLORS.gray_1}
            value={newPassword}
            onChange={handleNewPasswordChange}
            leftIcon={<Lock />}
          />
          <IntimationText message={passwordError} type={'error'} />
          <View style={styles.spacer_1} />
          <InputField
            label="Confirm Password"
            maxLength={30}
            secureTextEntry={true}
            placeholder="Confirm Password"
            inputBoxStyle={
              confirmPasswordError ? {borderColor: COLORS.primary} : {}
            }
            placeholderTextColor={COLORS.gray_1}
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
            leftIcon={<Lock />}
          />
          <IntimationText message={confirmPasswordError} type={'error'} />
          <View style={styles.spacer_2} />
          <Button label="Confirm" onPress={reset} />
          <View style={styles.spacer_2} />
        </KeyboardAwareScrollView>
      }
    />
  );
};

export default ResetPassword;
