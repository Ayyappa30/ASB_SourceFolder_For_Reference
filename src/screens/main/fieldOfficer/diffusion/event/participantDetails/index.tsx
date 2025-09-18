// core
import React, {useEffect, useState} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';

// styles and themes
import {styles} from './styles';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_Event_ParticipantDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// Redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {getParticipantDetailsRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import {formatString, getInitials} from '../../../../../../utility/common';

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
          {participantDetails?.participantName}
        </Text>
        {participantDetails?.id && (
          <Text
            style={
              styles.farmerId
            }>{`Participant ID#${participantDetails?.id}`}</Text>
        )}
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
}: {
  label_1?: string;
  value_1?: string;
  label_2?: string;
  value_2?: string;
  customValueStyle?: object;
  touchable?: boolean;
  onPress_1?: () => void;
  onPress_2?: () => void;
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
                {label_1 === 'Mail ID'
                  ? value_1 ?? '-'
                  : formatString(value_1) ?? '-'}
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
              <Text style={[styles.valueStyle, customValueStyle]}>
                {formatString(value_2) ?? '-'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const Diffusion_Event_ParticipantDetails: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_Event_ParticipantDetailsRouteProp>();
  const id = route?.params?.data?.id;

  // state
  const [participantDetails, setParticipantDetails] = useState<any>(null);

  const getParticipantDetails = () => {
    dispatch(
      getParticipantDetailsRequest({
        data: id,
        async callBack(response: any) {
          console.log('Res', response);
          setParticipantDetails({
            ...response,
            demographicSurveyId: response?.event?.demographicSurvey,
            preSurveyId: response?.event?.preSurvey,
            postSurveyId: response?.event?.postSurvey,
            post3MonthSurveyId: response?.event?.post3MonthSurvey,
          });
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  useEffect(() => {
    getParticipantDetails();
  }, []);

  const handleDemographicSurvey = () => {
    navigation.navigate('diffusion_event_participantDetails_surveyDocument', {
      title: 'Demographic Survey',
      eventId: participantDetails?.event?.id,
      id: id,
      surveyId: participantDetails?.demographicSurveyId,
    });
  };

  const handlePreSurvey = () => {
    navigation.navigate('diffusion_event_participantDetails_surveyDocument', {
      title: 'Pre Survey',
      eventId: participantDetails?.event?.id,
      id: id,
      surveyId: participantDetails?.preSurveyId,
    });
  };

  const handlePostSurvey = () => {
    navigation.navigate('diffusion_event_participantDetails_surveyDocument', {
      title: 'Post Survey',
      eventId: participantDetails?.event?.id,
      id: id,
      surveyId: participantDetails?.postSurveyId,
    });
  };

  const handlePost3Month = () => {
    navigation.navigate('diffusion_event_participantDetails_surveyDocument', {
      title: 'Post 3 Months Survey',
      eventId: participantDetails?.event?.id,
      id: id,
      surveyId: participantDetails?.post3MonthSurveyId,
    });
  };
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
                  value_1={participantDetails?.email}
                  label_2={'Gender'}
                  value_2={participantDetails?.gender}
                />

                <RenderDetails
                  label_1={'Mobile Number'}
                  value_1={participantDetails?.participantMobileNumber}
                  label_2={'Participant Type'}
                  value_2={participantDetails?.typesOfParticipant}
                />

                <RenderDetails
                  label_1={'Participant Age'}
                  value_1={participantDetails?.participantAge}
                  label_2={'Participant Status'}
                  value_2={participantDetails?.participantStatus}
                />

                <RenderDetails
                  label_1={'Participant IC Number'}
                  value_1={participantDetails?.participantICNumber}
                  label_2={'Approval Status'}
                  value_2={participantDetails?.status}
                />

                <RenderDetails
                  label_1={'Collection Center'}
                  value_1={participantDetails?.collectionCenter}
                  label_2={'Organisation'}
                  value_2={participantDetails?.organisation}
                />
              </View>
              {/*  */}
              <View style={styles.space} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  touchable={false}
                  customValueStyle={styles.customValueStyle}
                  label_1={'Demographic Survey'}
                  value_1={'Survey Link'}
                  label_2={'Pre Survey'}
                  value_2={'Survey Link'}
                  onPress_1={handleDemographicSurvey}
                  onPress_2={handlePreSurvey}
                />
                <RenderDetails
                  touchable={false}
                  customValueStyle={styles.customValueStyle}
                  label_1={'Post Survey'}
                  value_1={'Survey Link'}
                  onPress_1={handlePostSurvey}
                  label_2={'Post 3 Months Survey'}
                  value_2={'Survey Link'}
                  onPress_2={handlePost3Month}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default Diffusion_Event_ParticipantDetails;
