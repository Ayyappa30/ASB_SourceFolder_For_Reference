// core
import React from 'react';
import {ScrollView, Text, View} from 'react-native';
import FastImage from 'react-native-fast-image';

// styles and themes
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_ParticipantDataDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';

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
              {label_1 === 'Mail ID'
                ? value_1 ?? '-'
                : formatString(value_1) ?? '-'}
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

const RenderProfile = ({participantDetaills}: {participantDetaills: any}) => {
  return (
    <View style={styles.nameContainer}>
      {participantDetaills?.profileImageUrl ? (
        <FastImage
          source={{
            uri: participantDetaills?.profileImageUrl,
            priority: FastImage.priority.high,
            cache: FastImage.cacheControl.immutable,
          }}
          style={styles.participantImage}
        />
      ) : (
        <View style={[styles.participantImage, styles.letterStyle]}>
          <Text style={styles.letterTxt}>
            {getInitials(participantDetaills?.participantName)}
          </Text>
        </View>
      )}
      <View style={styles.participantDetailsContainer}>
        <Text numberOfLines={1} style={styles.participantName}>
          {formatString(participantDetaills?.participantName) || ''}
        </Text>
        <Text style={styles.participantId}>
          {`Participant ID#${participantDetaills?.id ?? '-'}`}
        </Text>
      </View>
    </View>
  );
};

const Diffusion_ParticipantDataDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_ParticipantDataDetailsRouteProp>();
  const participantDetaills = route?.params?.data;

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Participant Data" navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          style={styles.container_1}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flex: 1}}>
            <View style={{flex: 1}}>
              <RenderProfile participantDetaills={participantDetaills} />
              <View style={styles.space} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Mail ID'}
                  value_1={participantDetaills?.email}
                  label_2={'Gender'}
                  value_2={participantDetaills?.gender}
                />

                <RenderDetails
                  label_1={'Mobile Number'}
                  value_1={participantDetaills?.participantMobileNumber}
                  label_2={'Participant Type'}
                  value_2={participantDetaills?.typesOfParticipant}
                />

                <RenderDetails
                  label_1={'Participant Age'}
                  value_1={participantDetaills?.participantAge}
                  label_2={'Participant Status'}
                  value_2={participantDetaills?.participantStatus}
                />

                <RenderDetails
                  label_1={'Participant IC Number'}
                  value_1={participantDetaills?.participantICNumber}
                  label_2={'Organisation'}
                  value_2={participantDetaills?.organisation}
                />

                <RenderDetails
                  label_1={'Collection Center'}
                  value_1={participantDetaills?.collectionCenter}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default Diffusion_ParticipantDataDetails;
