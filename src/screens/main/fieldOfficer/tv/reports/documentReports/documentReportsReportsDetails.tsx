// core
import React from 'react';
import {ScrollView, Text, View} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  NavigationProp,
  TV_DocumentReportsDetailsRouteProp,
} from '../../../../../../routes';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// custom components
import FastImage from 'react-native-fast-image';
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';

const RenderProfile = ({data}: {data: any}) => {
  let statusBgColor = COLORS.green_2;
  let statusTextColor = COLORS.green_1;
  if (data?.approvalStatus === 'rejected') {
    statusBgColor = COLORS.red_15;
    statusTextColor = COLORS.red_22;
  } else if (data?.approvalStatus === 'pending') {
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
            {getInitials(data?.participant?.participantName)}
          </Text>
        </View>
      )}
      <View style={styles.participantDetailsContainer}>
        <Text numberOfLines={1} style={styles.participantName}>
          {formatString(data?.participant?.participantName)}
        </Text>
        <Text style={styles.participantId}>{`IC Number: ${
          data?.participant?.participantICNumber ?? '-'
        }`}</Text>
      </View>
      {data?.approvalStatus && (
        <View
          style={[
            styles.statusContainer_1,
            {
              backgroundColor: statusBgColor,
            },
          ]}>
          <Text style={FONTS.txtStyleFuturaMedium(12, statusTextColor)}>
            {formatString(data?.approvalStatus)}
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
            <Text
              style={
                label_2 != 'Documentation Status'
                  ? styles.valueStyle
                  : styles.valueStyle_1
              }>
              {formatString(value_2) ?? '-'}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const TV_DocumentReportsDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<TV_DocumentReportsDetailsRouteProp>();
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
                  value_1={data?.participant?.collectionCenter}
                  label_2={'Farm ID'}
                  value_2={
                    Array.isArray(data?.farmDetails) &&
                    data?.farmDetails?.length > 0
                      ? data?.farmDetails?.[0]?.farmID
                      : '-'
                  }
                />

                <RenderDetails
                  label_1={'Organization'}
                  value_1={data?.participant?.organisation}
                  label_2={'Farm Area'}
                  value_2={
                    Array.isArray(data?.farmDetails) &&
                    data?.farmDetails?.length > 0
                      ? data?.farmDetails?.[0]?.registeredArea
                      : '-'
                  }
                />

                <RenderDetails
                  label_1={'Location'}
                  value_1={data?.homeAddress?.cityTown?.name}
                  label_2={'Documentation Status'}
                  value_2={data?.documentCompletion ? `${data?.documentCompletion}%` : '-'}
                />

                {/* <RenderDetails label_1={'Farm Count'} value_1={''} /> */}
              </View>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default TV_DocumentReportsDetails;
