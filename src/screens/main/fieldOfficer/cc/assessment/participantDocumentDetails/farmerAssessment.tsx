// core
import React, {ReactNode} from 'react';
import {ScrollView, Text, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  CC_FarmerAssessmentRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// svg icons
import Tick from '../../../../../../assets/svg/cc/assessment/tick.svg';
import Close from '../../../../../../assets/svg/cc/assessment/close.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';

const RenderProfile = ({participantDetails}: {participantDetails: any}) => {
  return (
    <View style={styles.nameContainer}>
      {participantDetails?.profileImageUrl ? (
        <FastImage
          source={{
            uri: participantDetails?.profileImageUrl,
            priority: FastImage.priority.high,
            cache: FastImage.cacheControl.immutable,
          }}
          style={styles.farmerImage}
        />
      ) : (
        <View style={[styles.farmerImage, styles.letterStyle]}>
          <Text style={styles.letterTxt}>
            {getInitials(participantDetails?.participantName)}
          </Text>
        </View>
      )}
      <View style={styles.farmerDetailsContainer}>
        <Text numberOfLines={1} style={styles.farmerName}>
          {formatString(participantDetails?.participantName)}
        </Text>
        {participantDetails?.id && (
          <Text
            style={
              styles.farmerId
            }>{`Participant ID#${participantDetails?.id}`}</Text>
        )}
      </View>
      <View style={styles.statusContainer}>
        <Text
          style={[
            FONTS.txtStyleFuturaMedium(12, COLORS.green_7),
            {marginLeft: moderateScale(5)},
          ]}>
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
}: {
  label_1?: string | ReactNode;
  value_1?: string;
  label_2?: string | ReactNode;
  value_2?: string;
}) => {
  return (
    <View style={styles.infoContainer_1}>
      {/* left part */}
      {label_1 && (
        <View style={styles.infoContainer_2}>
          <View style={styles.infoContainer_4}>
            {typeof label_1 === 'string' ? (
              <Text style={styles.labelStyle}>{label_1}</Text>
            ) : (
              label_1
            )}
            <Text style={styles.valueStyle}>
              {formatString(value_1) ?? '-'}
            </Text>
          </View>
        </View>
      )}
      {/* right part */}
      {label_2 && (
        <View style={styles.infoContainer_2}>
          <View style={styles.infoContainer_4}>
            {typeof label_2 === 'string' ? (
              <Text style={styles.labelStyle}>{label_2}</Text>
            ) : (
              label_2
            )}
            <Text style={styles.valueStyle}>
              {formatString(value_2) ?? '-'}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const CC_FarmerAssessment: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_FarmerAssessmentRouteProp>();
  const participantDetails = route?.params?.participantDetails;
  const groupDetails = route?.params?.groupDetails;
  console.log(groupDetails);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Farmer Assessment" navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flex: 1}}>
            <View style={{flex: 1}}>
              <RenderProfile participantDetails={participantDetails} />
              <View style={styles.infoContainer_5}>
                <View style={{gap: scale(12)}}>
                  <Text style={FONTS.txtStyleFuturaSemiBold(18, COLORS.black)}>
                    Farmer Assessment Form
                  </Text>
                  <RenderDetails
                    label_1={'Penilai:'}
                    value_1={'0987-09-0987'}
                    label_2={'Tarik:'}
                    value_2={'0987-09-0987'}
                  />

                  <RenderDetails label_1={'Masa:'} value_1={'0987-09-0987'} />
                </View>

                <View style={styles.infoContainer_6}>
                  <Text style={FONTS.txtStyleFuturaMedium(14, COLORS.black)}>
                    Bahagian A) Berdasarkan aktiviti di bawah, tandakan / atau X
                    semasa menjalankan penilaian pekebun
                  </Text>

                  <View style={styles.infoContainer_7}>
                    <Text
                      style={FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3)}>
                      Penuaian
                    </Text>

                    <RenderDetails
                      label_1={true ? <Tick /> : <Close />}
                      value_1={'Topi keselamatan'}
                      label_2={false ? <Tick /> : <Close />}
                      value_2={'Sarung tangan'}
                    />

                    <RenderDetails
                      label_1={true ? <Tick /> : <Close />}
                      value_1={'Gogal'}
                      label_2={false ? <Tick /> : <Close />}
                      value_2={'But/ But keselamatan'}
                    />
                    <View>
                      <Text
                        style={FONTS.txtStyleFuturaMedium(12, COLORS.gray_6)}>
                        Catatan
                      </Text>
                      <Text>--</Text>
                    </View>
                  </View>

                  <View style={styles.infoContainer_7}>
                    <Text
                      style={FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3)}>
                      Pemangkasan
                    </Text>

                    <RenderDetails
                      label_1={true ? <Tick /> : <Close />}
                      value_1={'Topi keselamatan'}
                      label_2={false ? <Tick /> : <Close />}
                      value_2={'Sarung tangan'}
                    />

                    <RenderDetails
                      label_1={true ? <Tick /> : <Close />}
                      value_1={'Gogal'}
                      label_2={false ? <Tick /> : <Close />}
                      value_2={'But/ But keselamatan'}
                    />
                    <View>
                      <Text
                        style={FONTS.txtStyleFuturaMedium(12, COLORS.gray_6)}>
                        Catatan
                      </Text>
                      <Text>--</Text>
                    </View>
                  </View>

                  <View style={styles.infoContainer_7}>
                    <Text
                      style={FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3)}>
                      Pembajaan
                    </Text>

                    <RenderDetails
                      label_1={true ? <Tick /> : <Close />}
                      value_1={'Topi keselamatan'}
                      label_2={false ? <Tick /> : <Close />}
                      value_2={'Sarung tangan'}
                    />

                    <RenderDetails
                      label_1={true ? <Tick /> : <Close />}
                      value_1={'Gogal'}
                      label_2={false ? <Tick /> : <Close />}
                      value_2={'But/ But keselamatan'}
                    />
                    <View>
                      <Text
                        style={FONTS.txtStyleFuturaMedium(12, COLORS.gray_6)}>
                        Catatan
                      </Text>
                      <Text>--</Text>
                    </View>
                  </View>
                </View>
              </View>
              <View style={styles.space} />
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default CC_FarmerAssessment;
