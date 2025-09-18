// core
import moment from 'moment';
import React from 'react';
import {ScrollView, Text, View} from 'react-native';
import FastImage from 'react-native-fast-image';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  NavigationProp,
  TV_ApprovedReportsDetailsRouteProp,
} from '../../../../../../routes';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';

// render profile component
const RenderProfile = ({data}: {data: any}) => {
  let statusBgColor = COLORS.green_2;
  let statusTextColor = COLORS.green_1;
  if (data?.status === 'rejected') {
    statusBgColor = COLORS.red_15;
    statusTextColor = COLORS.red_22;
  } else if (data?.status === 'pending') {
    statusBgColor = COLORS.yellow_6;
    statusTextColor = COLORS.yellow_5;
  }

  return (
    <View style={styles.nameContainer}>
      {data?.profilePicUrl ? (
        <FastImage
          source={{
            uri: data?.profilePicUrl,
            priority: FastImage.priority.high,
            cache: FastImage.cacheControl.immutable,
          }}
          style={styles.participantImage}
        />
      ) : (
        <View style={[styles.participantImage, styles.farmerLetterStyle]}>
          <Text style={styles.farmerLetterTxt}>
            {getInitials(data?.participantName)}
          </Text>
        </View>
      )}
      <View style={styles.participantDetailsContainer}>
        <Text numberOfLines={1} style={styles.participantName}>
          {formatString(data?.participantName)}
        </Text>
        <Text style={styles.participantId}>{`IC Number: ${
          data?.participant?.participantICNumber ?? '-'
        }`}</Text>
      </View>
      {data?.status && (
        <View
          style={[
            styles.statusContainer_1,
            {
              backgroundColor: statusBgColor,
            },
          ]}>
          <Text style={FONTS.txtStyleFuturaMedium(12, statusTextColor)}>
            {formatString(data?.status)}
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
  value_1?: string;
  label_2?: string;
  value_2?: string;
}) => {
  return (
    <View style={styles.infoContainer_1}>
      {/* left part */}
      {label_1 && (
        <View style={styles.infoContainer_2}>
          <View style={styles.infoContainer_3}>
            <Text style={styles.labelStyle}>{label_1}</Text>
            <Text style={styles.valueStyle}>
              {formatString(value_1) ?? '-'}
            </Text>
          </View>
        </View>
      )}
      {/* right part */}
      {label_2 && (
        <View style={styles.infoContainer_2}>
          <View style={styles.infoContainer_3}>
            <Text style={styles.labelStyle}>{label_2}</Text>
            <Text style={styles.valueStyle}>
              {formatString(value_2) ?? '-'}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};
const TV_ApprovedReportsDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<TV_ApprovedReportsDetailsRouteProp>();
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
                  value_1={data?.farms[0]?.collectionCenterName}
                  label_2={'Farm ID'}
                  value_2={data?.farms[0]?.farmID}
                />

                <RenderDetails
                  label_1={'Organization'}
                  value_1={data?.farms[0]?.organisation}
                  label_2={'Farm Area'}
                  value_2={data?.farms[0]?.registeredArea}
                />

                <RenderDetails
                  label_1={'Location'}
                  value_1={data?.farms[0]?.farmAddress?.cityTown?.name}
                  label_2={'Farm Count'}
                  value_2={data?.farmCount}
                />

                <RenderDetails
                  // label_1={'Score Card'}
                  // value_1={'43'}
                  label_2={'Data Verification'}
                  value_2={data?.dataVerification}
                />

                {data?.actionTakenBy && (
                  <RenderDetails
                    label_1={'Action taken by'}
                    value_1={data?.actionTakenBy}
                    label_2={'Action taken on'}
                    value_2={moment(data?.actionTakenOn).format('DD-MM-YYYY')}
                  />
                )}
              </View>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default TV_ApprovedReportsDetails;
