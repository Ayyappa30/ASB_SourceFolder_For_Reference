import React, {useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS, FONTS} from '../../../../themes';
import {styles} from './styles';

// svg icons
import Email from '../../../../assets/svg/login/email.svg';
import EmployeeId from '../../../../assets/svg/login/employeeId.svg';
import Group from '../../../../assets/svg/login/group.svg';
import Lock from '../../../../assets/svg/login/lock.svg';
import AppLogo1 from '../../../../assets/svg/logo/appLogo_1.svg';

// utility
import {
  validateEmailOrEmployeeId,
  validatePassword,
} from '../../../../utility/inputValidations';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../routes';

// locales
import {useTranslation} from 'react-i18next';

// custom components
import BaseContainer from '../../../../components/baseContainer';
import Button from '../../../../components/button';
import InputField from '../../../../components/inputField';
import IntimationText from '../../../../components/intimationText';
import {STRINGS} from '../../../../constants/strings';
import {useAppDispatch, useAppSelector} from '../../../../redux/hooks';
import {
  loginRequest,
  updateInitialRouteName,
} from '../../../../redux/slices/authSlice';
import {updateRole} from '../../../../redux/slices/commonSlice';
import {checkBiometricAvailability} from '../../../../utility/biometrics';

const Login: React.FC = () => {
  const {t} = useTranslation();

  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const {isAppLockEnabled} = useAppSelector(state => state.common);
  // states
  const [emailorEmployeeId, setEmailorEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [emailorEmployeeIdError, setEmailorEmployeeIdError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // dynamically Choose Icon
  const getLeftIcon = () => {
    if (emailorEmployeeId.includes('@')) {
      return <Email />;
    } else if (/^[A-Za-z0-9]{6,10}$/.test(emailorEmployeeId)) {
      return <EmployeeId />;
    }
    return <Email />;
  };

  const handleContinueAsParticipant = () => {
    dispatch(updateRole(STRINGS.farmer));
    navigation?.navigate('onboarding');

    // Delay clearing state a bit so user doesn't see it
    setTimeout(() => {
      setEmailorEmployeeIdError('');
      setPasswordError('');
      setEmailorEmployeeId('');
      setPassword('');
    }, 150);
  };

  const handleLogin = async () => {
    const emailValidation = validateEmailOrEmployeeId(emailorEmployeeId, t);
    const passwordValidation = validatePassword(password, t);

    setEmailorEmployeeIdError(emailValidation);
    setPasswordError(passwordValidation);

    if (!emailValidation && !passwordValidation) {
      dispatch(
        loginRequest({
          data: {
            username: emailorEmployeeId,
            password: password,
            role: 'field_officer',
          },
          async callBack(response: any) {
            const availableBiometry = await checkBiometricAvailability();
            if (availableBiometry && !isAppLockEnabled) {
              navigation?.navigate('biometrics', {screenType: 'fieldOfficer'});
            } else {
              dispatch(updateInitialRouteName('home'));
              navigation.reset({
                index: 0,
                routes: [{name: 'home'}],
              });
            }
          },
          async errCallBack(response: any) {
            if (response) {
              if (response === 'Invalid Password.') {
                setPasswordError(`${t('Incorrect_Password')}`);
              } else if (response === 'Invalid Email.') {
                setEmailorEmployeeIdError(`${t('We_couldnt_find_Email')}`);
              } else {
                setEmailorEmployeeIdError(`${t('We_couldnt_find_Employee')}`);
              }
            }
          },
        }),
      );
    }
  };

  return (
    <BaseContainer
      headerChild={
        <View style={styles.appLogoContainer}>
          <AppLogo1 />
        </View>
      }
      headerChildStyle={{flex: 0.12}}
      bodyChildrenStyle={{flex: 0.81}}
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
              {marginTop: 35},
              FONTS.txtStyleFuturaSemiBold(24, COLORS.black_1),
            ]}>
            {t('hello_welcome_to_ASB')}
          </Text>
          <Text
            style={[
              styles.subHeading,
              FONTS.txtStyleFuturaRegular(15, COLORS.gray_1),
            ]}>
            {t('login_prompt')}
          </Text>
          <View style={styles.spacer_2} />
          <InputField
            label={t('email_employeeId')}
            placeholder={t('email_employeeId')}
            inputBoxStyle={
              emailorEmployeeIdError ? {borderColor: COLORS.primary} : {}
            }
            autoCapitalize="none"
            placeholderTextColor={COLORS.gray_1}
            value={emailorEmployeeId}
            onChange={value => {
              setEmailorEmployeeId(value);
              setEmailorEmployeeIdError(validateEmailOrEmployeeId(value, t));
            }}
            labelStyle={[FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1)]}
            leftIcon={emailorEmployeeId ? getLeftIcon() : <Group />} // Dynamically set icon
          />
          <IntimationText
            fontSize={12}
            message={emailorEmployeeIdError}
            type={'error'}
          />
          <View style={styles.spacer_1} />

          <InputField
            maxLength={30}
            label={t('password')}
            inputBoxStyle={passwordError ? {borderColor: COLORS.primary} : {}}
            secureTextEntry={true}
            placeholder={t('password')}
            placeholderTextColor={COLORS.gray_1}
            value={password}
            onChange={value => {
              setPassword(value);
              setPasswordError(validatePassword(value, t));
            }}
            labelStyle={[FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1)]}
            leftIcon={<Lock />}
          />
          {!!passwordError && (
            <View style={styles.passErrContainer}>
              <IntimationText
                fontSize={12}
                message={passwordError}
                type={'error'}
              />
            </View>
          )}

          <TouchableOpacity
            onPress={() => {
              navigation?.navigate('forgotPassword_fieldOfficer');
            }}
            hitSlop={15}
            style={styles.forgotPasswordContainer}>
            <Text style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.primary)]}>
              {t('forgot_password')}
            </Text>
          </TouchableOpacity>

          <Button label={t('login')} onPress={handleLogin} />
          <View style={styles.continueAsParticipantContainer}>
            <TouchableOpacity onPress={handleContinueAsParticipant}>
              <Text style={styles.continueAsParticipantTxt}>
                {t('Continue_as_Participant')}
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAwareScrollView>
      }
    />
  );
};

export default Login;
