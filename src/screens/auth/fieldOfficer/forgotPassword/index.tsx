import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Keyboard, Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {useAppDispatch} from '../../../../redux/hooks';
import {forgotPasswordRequest} from '../../../../redux/slices/authSlice';
import {COLORS, FONTS} from '../../../../themes';
import {styles} from './styles';

// svg icons
import LeftChevron from '../../../../assets/svg/common/leftChevron.svg';
import Email from '../../../../assets/svg/login/email.svg';
import AppLogo1 from '../../../../assets/svg/logo/appLogo_1.svg';

// utility
import {validateEmail} from '../../../../utility/inputValidations';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../routes';

// custom components
import BaseContainer from '../../../../components/baseContainer';
import Button from '../../../../components/button';
import InputField from '../../../../components/inputField';
import IntimationText from '../../../../components/intimationText';
import {showToast} from '../../../../components/toastMessage';

const ForgotPassword: React.FC = () => {
  const {t} = useTranslation();

  const dispatch = useAppDispatch();

  const navigation = useNavigation<NavigationProp>();

  // states
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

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

  const forgotPassword = () => {
    const emailValidation = validateEmail(email, t);
    setEmailError(emailValidation);
    if (!emailValidation) {
      dispatch(
        forgotPasswordRequest({
          data: {
            type: 'email',
            value: email,
          },
          async callBack(response: any) {
            showToast('success', 'Code Sent', response?.message);
            navigation?.navigate('codeVerification_fieldOfficer', {
              data: {email},
            });
          },
          async errCallBack(response: any) {
            setEmailError(response);
          },
        }),
      );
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
      headerChildStyle={{flex: isKeyboardVisible ? 0.3 : 0.5}}
      bodyChildrenStyle={{flex: isKeyboardVisible ? 0.7 : 0.5}}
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
            {t('forgot_your_password')}
          </Text>
          <Text
            style={[
              styles.subHeading,
              FONTS.txtStyleFuturaRegular(15, COLORS.gray_1),
            ]}>
            {t('enter_email_prompt')}
          </Text>

          <InputField
            label={t('email')}
            placeholder={t('email')}
            inputBoxStyle={emailError ? {borderColor: COLORS.primary} : {}}
            placeholderTextColor={COLORS.gray_1}
            value={email}
            onChange={value => {
              setEmail(value?.toLowerCase());
              setEmailError(validateEmail(value, t));
            }}
            labelStyle={[FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1)]}
            leftIcon={<Email />}
          />
          <IntimationText message={emailError} type={'error'} />

          <Button
            buttonStyle={styles.button}
            label={t('send_code')}
            onPress={forgotPassword}
          />
        </KeyboardAwareScrollView>
      }
    />
  );
};

export default ForgotPassword;
