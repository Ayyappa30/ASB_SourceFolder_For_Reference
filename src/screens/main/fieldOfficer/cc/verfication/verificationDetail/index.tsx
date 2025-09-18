import {useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {moderateScale} from 'react-native-size-matters';
import RightArrow from '../../../../../../assets/svg/cc/verification/arrow_right.svg';
import DesktopVerification from '../../../../../../assets/svg/cc/verification/desktop_verification.svg';
import FieldVerification from '../../../../../../assets/svg/cc/verification/field_verification.svg';
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import {NavigationProp} from '../../../../../../routes';
import {COLORS, FONTS} from '../../../../../../themes';
import {formatString, getInitials} from '../../../../../../utility/common';
import {styles} from './styles';

type Props = {};
const RenderProfile = ({participantDetails}: {participantDetails: any}) => {
  return (
    <View style={styles.nameContainer}>
      <View style={styles.profileInnerContainer}>
        {participantDetails?.profileImage ? (
          <FastImage
            source={{
              uri: participantDetails?.profileImage,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
            style={styles.farmerImage}
          />
        ) : (
          <View style={[styles.farmerImage, styles.letterStyle]}>
            <Text style={styles.letterTxt}>{getInitials('John Doe')}</Text>
          </View>
        )}
        <View style={styles.farmerDetailsContainer}>
          <Text numberOfLines={1} style={styles.farmerName}>
            {'John Doe'}
          </Text>
          <Text style={styles.farmerId}>{`Participant ID#00222`}</Text>
        </View>
      </View>
      <View style={styles.status}>
        <Text style={[FONTS.txtStyleFuturaMedium(12, COLORS.green_7)]}>
          Eligible
        </Text>
      </View>
    </View>
  );
};
const RenderDetails = ({
  label_1,
  value_1,
  label_2,
  value_2,
  customValueStyle,
  touchable = true,
  onPress_1,
  onPress_2,
  customValue2Style,
}: {
  label_1?: string;
  value_1?: string;
  label_2?: string;
  value_2?: string;
  customValueStyle?: object;
  touchable?: boolean;
  onPress_1?: () => void;
  onPress_2?: () => void;
  customValue2Style?: object;
}) => {
  return (
    <View style={styles.infoContainer_1}>
      {/* left part */}
      {label_1 && (
        <View style={styles.infoContainer_2}>
          <View style={styles.infoContainer_3}>
            <Text style={styles.labelStyle}>{label_1}</Text>
            <TouchableOpacity disabled={touchable} onPress={onPress_1}>
              <Text style={[styles.valueStyle, customValueStyle]}>
                {formatString(value_1) ?? '-'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      {/* right part */}
      {label_2 && (
        <View style={styles.infoContainer_2}>
          <View style={styles.infoContainer_3}>
            <Text style={styles.labelStyle}>{label_2}</Text>
            <TouchableOpacity disabled={touchable} onPress={onPress_2}>
              <Text style={[styles.valueStyle, customValue2Style]}>
                {formatString(value_2) ?? '-'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};
const VerificationDetail: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [participantDetails] = useState<any>(null);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Participant" navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flex: 1}}>
            <View style={{flex: 1}}>
              <View style={styles.profileContainer}>
                <RenderProfile participantDetails={participantDetails} />
              </View>
              <View style={styles.space} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Mail ID'}
                  value_1={participantDetails?.emailId}
                  label_2={'Gender'}
                  value_2={participantDetails?.gender}
                />
                <RenderDetails
                  label_1={'Contact Number'}
                  value_1={participantDetails?.emailId}
                  label_2={'Participant Type'}
                  value_2={participantDetails?.gender}
                />
                <RenderDetails
                  label_1={'Lot Number'}
                  value_1={participantDetails?.emailId}
                  label_2={'Organisation'}
                  value_2={participantDetails?.gender}
                />
                <RenderDetails
                  label_1={'Participant IC Number'}
                  value_1={participantDetails?.emailId}
                  label_2={'Farm Location'}
                  value_2={'Farm Entrance Location'}
                  customValue2Style={[
                    FONTS.txtStyleFuturaSemiBold(12, COLORS.blue_4),
                    {textDecorationLine: 'underline'},
                  ]}
                />
              </View>
              <View style={styles.space} />

              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('cc_Iplan');
                }}
                style={styles.verficationButtons}>
                <DesktopVerification />
                <Text
                  style={[
                    FONTS.txtStyleFuturaMedium(16, COLORS.primary),
                    {flex: 1},
                  ]}>
                  Desktop Verification
                </Text>
                <RightArrow />
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.verficationButtons,
                  {marginTop: moderateScale(15)},
                ]}>
                <FieldVerification />
                <Text
                  style={[
                    FONTS.txtStyleFuturaMedium(16, COLORS.primary),
                    {flex: 1},
                  ]}>
                  Field Verification
                </Text>
                <RightArrow />
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default VerificationDetail;
