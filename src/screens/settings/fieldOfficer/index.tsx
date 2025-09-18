// core
import React, {useCallback, useState} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';

// styles and themes
import {styles} from './styles';

// routes
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../routes';

// redux
import {useAppDispatch} from '../../../redux/hooks';
import {
  getSettingsRequest,
  updateSettingsRequest,
} from '../../../redux/slices/commonSlice';

// svg icons
import RightArrow from '../../../assets/svg/common/rightArrow.svg';

// custom components
import BaseContainer from '../../../components/baseContainer';
import {NavigationHeader} from '../../../components/header';
import RadioButton from '../../../components/radioButton';
import ToggleSwitch from '../../../components/switch';
import {showToast} from '../../../components/toastMessage';

const SettingsBlock = ({
  label,
  navigativeTo,
  rotate,
}: {
  label: string;
  navigativeTo: () => void;
  rotate?: boolean;
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.5}
      onPress={navigativeTo}
      style={styles.optionContainer}>
      <Text style={styles.titleStyle}>{label}</Text>
      <View style={{transform: [{rotate: rotate ? '90deg' : '0deg'}]}}>
        <RightArrow />
      </View>
    </TouchableOpacity>
  );
};

const RenderSwitch = ({
  label,
  switchBtn,
}: {
  label: string;
  switchBtn: any;
}) => {
  return (
    <View style={styles.switchContainer}>
      <Text style={styles.titleStyle}>{label}</Text>
      {switchBtn}
    </View>
  );
};

const FieldOfficerSettings: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  const [toggleLanguage, setToggleLanguage] = useState(false);
  const [language, setLanguage] = useState('');
  const [allowEmail, setAllowEmail] = useState(false);
  const [allowNotification, setAllowNotification] = useState(false);
  const [allowBiometric, setAllowBiometric] = useState(false);
  const data = [
    {id: 'english', label: 'English'},
    {id: 'malay', label: 'Malay'},
  ];

  const getSettingsDetails = () => {
    dispatch(
      getSettingsRequest({
        data: {},
        async callBack(response: any) {
          setLanguage(response?.settings?.language);
          setAllowEmail(response?.settings?.isEmailEnabled);
          setAllowNotification(response?.settings?.isNotificationEnabled);
          setAllowBiometric(response?.settings?.isBiometricEnabled);
        },
        async errCallBack(response: any) {
          console.log('errr', response);
        },
      }),
    );
  };

  const updateSettings = (data: any) => {
    const payload = data;
    dispatch(
      updateSettingsRequest({
        data: payload,
        async callBack(response: any) {
          getSettingsDetails();
        },
        async errCallBack(response: any) {
          if (typeof response === 'string') {
            showToast('error', response, '');
          }
          console.log('errr', response);
        },
      }),
    );
  };

  useFocusEffect(
    useCallback(() => {
      getSettingsDetails();
    }, []),
  );

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title={'Settings'} navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.bodyContentContainer}>
          {/* Language */}
          <SettingsBlock
            label="Language"
            rotate={toggleLanguage}
            navigativeTo={() => setToggleLanguage(pre => !pre)}
          />
          {toggleLanguage && (
            <View style={{marginVertical: -15}}>
              <RadioButton
                data={data}
                value={language}
                onChangeValue={(item: any) =>
                  updateSettings({language: item?.id})
                }
              />
            </View>
          )}

          {/* Change passwords */}
          <SettingsBlock
            label="Change password"
            navigativeTo={() => navigation.navigate('fieldOfficer_changePassword')}
          />

          {/* Emails */}
          <RenderSwitch
            label="Emails"
            switchBtn={
              <ToggleSwitch
                value={allowEmail}
                onPress={() => setAllowEmail(!allowEmail)}
              />
            }
          />

          {/* Notifications */}
          <RenderSwitch
            label="Notifications"
            switchBtn={
              <ToggleSwitch
                value={allowNotification}
                onPress={() =>
                  updateSettings({isNotificationEnabled: !allowNotification})
                }
              />
            }
          />

          {/* Biometric */}
          <RenderSwitch
            label="Enable Biometric"
            switchBtn={
              <ToggleSwitch
                value={allowBiometric}
                onPress={() =>
                  updateSettings({isBiometricEnabled: !allowBiometric})
                }
              />
            }
          />

          <View style={styles.separator} />

          {/* About As */}
          <SettingsBlock label="About us" navigativeTo={() => {}} />

          {/* Privacy policy */}
          <SettingsBlock label="Privacy policy" navigativeTo={() => {}} />

          {/* T&C */}
          <SettingsBlock label="Terms and conditions" navigativeTo={() => {}} />
        </ScrollView>
      }
    />
  );
};

export default FieldOfficerSettings;
