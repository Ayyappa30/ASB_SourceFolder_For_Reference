import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';

// styles and themes
import {styles} from './styles';

// svg icons
import {useNavigation} from '@react-navigation/native';
import Notification from '../../../../../../assets/svg/farmerHomeScreen/notification.svg';
import Button from '../../../../../../components/button';
import {showToast} from '../../../../../../components/toastMessage';
import {useAppDispatch, useAppSelector} from '../../../../../../redux/hooks';
import {
  resetAuthStates,
  updateInitialRouteName,
} from '../../../../../../redux/slices/authSlice';
import {resetTraceData} from '../../../../../../redux/slices/main/fieldOfficer/trace/ttpDataSlice';
import {NavigationProp} from '../../../../../../routes';
import {COLORS, FONTS} from '../../../../../../themes';
import Phone from '../../../../../../assets/svg/profile/phone.svg';
import RightChevron from '../../../../../../assets/svg/training/dashboard/rightChevron.svg';

const More: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  const dispatch = useAppDispatch();

  const {userDetails} = useAppSelector(state => state?.auth);

  return (
    <BaseContainer
      headerChild={
        <View style={styles.headerContainer}>
          <View style={styles.container_1}>
            <Text style={FONTS.txtStyleFuturaSemiBold(23, COLORS.white)}>
              Hi {userDetails?.name}!
            </Text>
            <Text
              style={[
                FONTS.txtStyleFuturaRegular(14, COLORS.white),
                styles.welcomeText,
              ]}>
              Welcome to the{' '}
              <Text style={FONTS.txtStyleFuturaSemiBold(14, COLORS.white)}>
                Center for Sustainable Small-owners
              </Text>
            </Text>
          </View>
          <Notification />
        </View>
      }
      headerChildStyle={{flex: 0.2}}
      bodyChildrenStyle={{flex: 0.8}}
      bodyChildren={
        <>
          <View style={styles.body}>
            <TouchableOpacity
              style={styles.profileRow}
              onPress={() => navigation.navigate('farmer_profile')}>
              {/* <Phone /> */}
              <Text style={styles.profileText}>Profile</Text>
              <RightChevron />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.settingsRow}
              onPress={() => navigation.navigate('farmer_settings')}>
              {/* <Phone /> */}
              <Text style={styles.settingsText}>Settings</Text>
              <RightChevron />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.supportRow}
              onPress={() => navigation.navigate('farmer_support')}>
              {/* <Phone /> */}
              <Text style={styles.supportText}>Support</Text>
              <RightChevron />
            </TouchableOpacity>
          </View>
        </>
      }
    />
  );
};

export default More;
