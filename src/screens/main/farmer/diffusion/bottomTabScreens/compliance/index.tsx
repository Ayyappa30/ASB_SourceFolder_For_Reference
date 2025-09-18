import React from 'react';
import {Text, View} from 'react-native';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';

// styles and themes
import {styles} from './styles';

// svg icons
import Notification from '../../../../../../assets/svg/farmerHomeScreen/notification.svg';
import IntimationText from '../../../../../../components/intimationText';
import {useAppSelector} from '../../../../../../redux/hooks';
import {COLORS, FONTS} from '../../../../../../themes';
import VerificationPending from '../../component/verificationPending';

const Compliance: React.FC = () => {
  const {userDetails} = useAppSelector(state => state?.auth);
  const {farmerHomePageDetails} = useAppSelector(state => state?.home);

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
          {!farmerHomePageDetails?.isVerified ? (
            <VerificationPending />
          ) : (
            <View style={{alignSelf: 'center', marginTop: '20%'}}>
              <IntimationText fontSize={16} message="No data" />
            </View>
          )}
        </>
      }
    />
  );
};

export default Compliance;
