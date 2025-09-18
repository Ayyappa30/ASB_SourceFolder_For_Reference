import React, {useCallback, useEffect, useState} from 'react';
import {Keyboard, Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS, FONTS} from '../../../../themes';
import {styles} from './styles';

// svg icons
import LeftChevron from '../../../../assets/svg/common/leftChevron.svg';
import AppLogo1 from '../../../../assets/svg/logo/appLogo_1.svg';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  CodeVerificationFieldOfficerRouteProp,
  NavigationProp,
} from '../../../../routes';

// custom components
import BaseContainer from '../../../../components/baseContainer';
import Button from '../../../../components/button';
import OtpInput from '../../../../components/otpInput';
import {showToast} from '../../../../components/toastMessage';
import {useAppDispatch} from '../../../../redux/hooks';
import {
  resendOtpRequest,
  verifyOtpRequest,
} from '../../../../redux/slices/authSlice';
import {maskEmail} from '../../../../utility/inputValidations';

const CodeVerification: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CodeVerificationFieldOfficerRouteProp>();
  const {email} = route?.params?.data ?? {};

  const dispatch = useAppDispatch();

  // states

  const [resend, setResend] = useState(true);
  const [resendTime, setResendTime] = useState(60);
  const [otp, setOtp] = useState(''); // To store each OTP digit
  const [isValid, setIsValid] = useState(true);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [errMessage, setErrMessage] = useState('');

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

  useEffect(() => {
    if (resendTime > 0) {
      const timer = setInterval(() => {
        setResendTime(pre => pre - 1);
      }, 1000);

      return () => clearInterval(timer);
    } else {
      setResend(false);
    }
  }, [resendTime]);

  const verifyCode = useCallback(() => {
    if (otp.length !== 4) {
      setIsValid(false);
      setErrMessage('Otp is Required');
      return;
    }
    setIsValid(true);
    dispatch(
      verifyOtpRequest({
        data: [
          {
            type: 'email',
            value: email,
            code: parseInt(otp),
            isFirstTimeVerification: false,
            isUpdateVerification: true,
          },
        ],
        async callBack(response: any) {
          showToast('success', 'Code Verified', 'Code Verified successfully');
          navigation?.replace('resetPassword_fieldOfficer');
        },
        async errCallBack(response: any) {
          setIsValid(false);
          setErrMessage('Incorrect code. Please try again.');
        },
      }),
    );
  }, [otp]);

  const resendOtp = useCallback(() => {
    dispatch(
      resendOtpRequest({
        data: {
          type: 'email',
          value: email,
        },
        async callBack(response: any) {
          setOtp('');
          showToast('success', 'OTP sent!', '');
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
    setResend(true);
    setOtp('');
    setIsValid(true);
    setResetTrigger(prev => prev + 1);
    setResendTime(60);
  }, [resendTime]);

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
          <Text numberOfLines={1} style={[styles.welcomeText]}>
            Code Verification
          </Text>
          <Text style={[styles.subHeading]}>
            Please enter the 4-digit code sent to your{' '}
            <Text style={[FONTS.txtStyleFuturaSemiBold(15, COLORS.primary)]}>
              Email{' '}
            </Text>
            at {maskEmail(email)}
          </Text>
          <OtpInput
            customErrorText={styles.customErrTxt}
            otpValue={setOtp}
            error={isValid}
            resetTrigger={resetTrigger}
            errMessage={errMessage}
            setErrMessage={setErrMessage}
          />
          <TouchableOpacity disabled={resend} onPress={resendOtp}>
            <Text
              style={[
                styles.resendTitle,
                {color: resend ? COLORS.gray_35 : COLORS.primary},
              ]}>
              Resend Code{' '}
              {resend && (
                <Text style={[styles.resendTimer]}>{`in ${resendTime}s`}</Text>
              )}
            </Text>
          </TouchableOpacity>
          <Button
            buttonStyle={styles.button}
            label="Verify Code"
            onPress={verifyCode}
          />
        </KeyboardAwareScrollView>
      }
    />
  );
};

export default CodeVerification;
