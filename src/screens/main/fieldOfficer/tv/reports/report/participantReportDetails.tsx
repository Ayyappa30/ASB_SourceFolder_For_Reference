// core
import React, {ReactNode} from 'react';
import {ScrollView, Text, View} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  NavigationProp,
  TV_ParticipantReportDetailsRouteProp,
} from '../../../../../../routes';

// svg icons
import Close from '../../../../../../assets/svg/approvals/close.svg';
import Tick from '../../../../../../assets/svg/participantsJourney/tick.svg';

// custom components
import FastImage from 'react-native-fast-image';
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import {formatString, getInitials} from '../../../../../../utility/common';
const RenderProfile = ({data}: {data: any}) => {
  let backgroundColor;
  if (data?.farmerDetails?.approvalStatus == 'rejected') {
    backgroundColor = COLORS.red_15;
  } else if (data?.farmerDetails?.approvalStatus == 'pending') {
    backgroundColor = COLORS.yellow_6;
  } else {
    backgroundColor = COLORS.green_2;
  }

  let textColor;
  if (data?.farmerDetails?.approvalStatus == 'rejected') {
    textColor = COLORS.red_22;
  } else if (data?.farmerDetails?.approvalStatus == 'pending') {
    textColor = COLORS.yellow_5;
  } else {
    textColor = COLORS.green_1;
  }
  return (
    <View style={styles.nameContainer}>
      {data?.farmerDetails?.profilePicUrl ? (
        <FastImage
          source={{
            uri: data?.farmerDetails?.profilePicUrl,
            priority: FastImage.priority.high,
            cache: FastImage.cacheControl.immutable,
          }}
          style={styles.participantImage}
        />
      ) : (
        <View style={[styles.participantImage, styles.farmerLetterStyle]}>
          <Text style={styles.farmerLetterTxt}>
            {getInitials(data?.farmerDetails?.participant?.participantName)}
          </Text>
        </View>
      )}
      <View style={styles.participantDetailsContainer}>
        <Text numberOfLines={1} style={styles.participantName}>
          {formatString(data?.farmerDetails?.participant?.participantName)}
        </Text>
        <Text style={styles.participantId}>{`IC Number: ${
          data?.farmerDetails?.participant?.participantICNumber ?? '-'
        }`}</Text>
      </View>
      {data?.farmerDetails?.approvalStatus && (
        <View
          style={[
            styles.statusContainer_1,
            {
              backgroundColor: backgroundColor,
            },
          ]}>
          <Text style={FONTS.txtStyleFuturaMedium(12, textColor)}>
            {formatString(data?.farmerDetails?.approvalStatus)}
          </Text>
        </View>
      )}
    </View>
  );
};
const RenderDetails = ({
  label_1,
  value_1,
  label_2,
  value_2,
}: {
  label_1?: string;
  value_1?: string | ReactNode;
  label_2?: string;
  value_2?: string | ReactNode;
}) => {
  return (
    <View style={styles.infoContainer_1}>
      {/* left part */}
      <View style={styles.infoContainer_2}>
        <View style={styles.infoContainer_3}>
          <Text style={styles.labelStyle}>{label_1}</Text>
          {typeof value_1 === 'string' ? (
            <Text style={styles.valueStyle}>{formatString(value_1)}</Text>
          ) : (
            value_1
          )}
        </View>
      </View>
      {/* right part */}
      <View style={styles.infoContainer_2}>
        <View style={styles.infoContainer_3}>
          <Text style={styles.labelStyle}>{label_2}</Text>
          {typeof value_2 === 'string' ? (
            <Text style={styles.valueStyle}>{formatString(value_2)}</Text>
          ) : (
            value_2
          )}
        </View>
      </View>
    </View>
  );
};
const TV_ParticipantReportDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<TV_ParticipantReportDetailsRouteProp>();
  const data: any = route?.params?.data;

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Particpants Report" navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          style={styles.container_1}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flex: 1}}>
            <View style={{flex: 1}}>
              <RenderProfile data={data} />
              <View style={styles.space} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Collection Center'}
                  value_1={data?.collectionCenterName ?? '-'}
                  label_2={'Farm ID'}
                  value_2={data?.farmID ?? '-'}
                />

                <RenderDetails
                  label_1={'Organization'}
                  value_1={data?.organisation ?? '-'}
                  label_2={'Farm Area'}
                  value_2={data?.registeredArea ?? '-'}
                />

                <RenderDetails
                  label_1={'Location'}
                  value_1={data?.farmAddress?.cityTown?.name ?? '-'}
                  label_2={'MSPO Status'}
                  value_2={data?.mspoStatus ? <Tick /> : <Close />}
                />

                <RenderDetails
                  label_1={'MPOB Status'}
                  value_1={data?.mpobStatus ? <Tick /> : <Close />}
                  // label_2={'Score Card'}
                  // value_2={'5'}
                />

                <RenderDetails
                  label_1={'RSPO Status'}
                  value_1={data?.rspoStatus ? <Tick /> : <Close />}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default TV_ParticipantReportDetails;
