// core
import React from 'react';
import {ScrollView, Text, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  CC_GanodermaCensusRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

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

const CC_GanodermaCensus: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_GanodermaCensusRouteProp>();
  const participantDetails = route?.params?.participantDetails;
  const groupDetails = route?.params?.groupDetails;

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Ganoderma Census" navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flex: 1}}>
            <View style={{flex: 1}}>
              <RenderProfile participantDetails={participantDetails} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Farm ID'}
                  value_1={groupDetails?.eventName}
                  label_2={'Date of census'}
                  value_2={groupDetails?.eventId}
                />

                <RenderDetails
                  label_1={'Total NO Of stand palm'}
                  value_1={groupDetails?.location}
                  label_2={'Total NO Of Abnormal palm'}
                  value_2={groupDetails?.numberOfParticipant}
                />

                <RenderDetails
                  label_1={'NO Of Supply palm'}
                  value_1={groupDetails?.eventMode}
                  label_2={'NO Of Dead palm'}
                  value_2={groupDetails?.numberOfParticipant}
                />

                <RenderDetails
                  label_1={'Palm with Ganoderma'}
                  value_1={groupDetails?.location}
                  label_2={'Rotten Bunches Up'}
                  value_2={groupDetails?.numberOfParticipant}
                />

                <RenderDetails
                  label_1={'Front 6080 Cm'}
                  value_1={groupDetails?.location}
                  label_2={'Front 80100 Cm'}
                  value_2={groupDetails?.numberOfParticipant}
                />

                <RenderDetails
                  label_1={'Rotten Bunches Down'}
                  value_1={groupDetails?.location}
                  label_2={'Loses Fruit Scoring 1 To 10'}
                  value_2={groupDetails?.numberOfParticipant}
                />

                <RenderDetails
                  label_1={'Loses Fruit Scoring more than 10'}
                  value_1={groupDetails?.location}
                  label_2={'Remarks'}
                  value_2={groupDetails?.numberOfParticipant}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default CC_GanodermaCensus;
