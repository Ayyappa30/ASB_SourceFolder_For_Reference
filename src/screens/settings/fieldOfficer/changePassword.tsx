import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Text, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS} from '../../../themes';
import {styles} from './styles';

// utility
import {validateConfirmPassword} from '../../../utility/inputValidations';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../routes';

// redux
import {useAppDispatch} from '../../../redux/hooks';
import {
  changePasswordRequest,
  resetAuthStates,
  updateInitialRouteName,
} from '../../../redux/slices/authSlice';
import {resetTraceData} from '../../../redux/slices/main/fieldOfficer/trace/ttpDataSlice';

// svg icons
import Lock from '../../../assets/svg/login/lock.svg';

// custom components
import BaseContainer from '../../../components/baseContainer';
import Button from '../../../components/button';
import {NavigationHeader} from '../../../components/header';
import InputField from '../../../components/inputField';
import IntimationText from '../../../components/intimationText';
import {showToast} from '../../../components/toastMessage';

const FieldOfficerChangePassword: React.FC = () => {
  const {t} = useTranslation();
  const dispatch = useAppDispatch();

  const navigation = useNavigation<NavigationProp>();

  // states
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [oldPasswordError, setOldPasswordError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  const handleChangePassword = () => {
    if (!oldPassword.trim()) {
      setOldPasswordError('Old Passwword is required.');
    }

    const {passwordError, confirmPasswordError} = validateConfirmPassword(
      newPassword,
      confirmPassword,
      t,
    );

    setPasswordError(passwordError);
    setConfirmPasswordError(confirmPasswordError);

    if (!oldPasswordError && !passwordError && !confirmPasswordError) {
      dispatch(
        changePasswordRequest({
          data: {
            password: newPassword,
            confirmPassword: confirmPassword,
            oldPassword: oldPassword,
          },
          async callBack(response: any) {
            showToast('success', response?.message, '');
            dispatch(updateInitialRouteName('role_selection'));
            dispatch(resetAuthStates(false));
            dispatch(resetTraceData(true));
            navigation.reset({
              index: 0,
              routes: [{name: 'login_fieldOfficer'}],
            });
          },
          async errCallBack(response: any) {
            if (response == 'Incorrect password. Please Try Again.') {
              setOldPasswordError(response);
            } else {
              showToast('error', response, '');
            }
          },
        }),
      );
    }
  };

  const handleOldPasswordChange = (value: string) => {
    const trimmedValue = value.replace(/\s/g, '');
    setOldPassword(trimmedValue);
    if (trimmedValue.length >= 30) {
      setOldPasswordError('Maximum of 30 characters reached');
    } else if (trimmedValue.length < 8) {
      setOldPasswordError('Password must be at least 8 characters long.');
    } else {
      setOldPasswordError('');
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
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Change Password" navigation={navigation} />
      }
      bodyChildren={
        <View style={{flex: 1}}>
          <KeyboardAwareScrollView
            style={styles.container}
            contentContainerStyle={styles.bodyContentContainer}
            extraScrollHeight={0}
            keyboardShouldPersistTaps="handled"
            enableOnAndroid={true}>
            <View>
              <Text style={[styles.subHeading]}>
                You can change your password by entering a new password below
              </Text>

              <InputField
                label="Old Password"
                maxLength={30}
                secureTextEntry={true}
                placeholder="Enter Old Password"
                inputBoxStyle={
                  oldPasswordError ? {borderColor: COLORS.primary} : {}
                }
                placeholderTextColor={COLORS.gray_1}
                value={oldPassword}
                onChange={handleOldPasswordChange}
                labelStyle={styles.labelStyle}
                leftIcon={<Lock />}
              />
              <IntimationText message={oldPasswordError} type={'error'} />

              <InputField
                label="New Password"
                maxLength={30}
                secureTextEntry={true}
                placeholder="New Password"
                inputBoxStyle={
                  passwordError ? {borderColor: COLORS.primary} : {}
                }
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
            </View>
          </KeyboardAwareScrollView>
          <View style={styles.btnContainer}>
            <Button
              label="Change Password"
              onPress={() => handleChangePassword()}
            />
          </View>
        </View>
      }
    />
  );
};

export default FieldOfficerChangePassword;
