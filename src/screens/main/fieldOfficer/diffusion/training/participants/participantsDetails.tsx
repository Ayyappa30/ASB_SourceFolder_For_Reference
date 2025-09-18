import React, {useCallback, useEffect, useState} from 'react';
import {ScrollView, Text, View} from 'react-native';
import FastImage from 'react-native-fast-image';

// Styles
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_TrainingParticipantsDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// Redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  getTrainingParticipantDetailsRequest,
  SendSurveysToParticipant,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/trainingModuleSlice';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// Custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {NavigationHeader} from '../../../../../../components/header';
import {showToast} from '../../../../../../components/toastMessage';

const RenderProfile = ({
  route,
  participantDetails,
}: {
  route: any;
  participantDetails: any;
}) => {
  return (
    <View style={styles.profileContainer_1}>
      <View style={styles.profileInnerContainer}>
        {route?.params?.data?.profileImageUrl ? (
          <FastImage
            source={{
              uri: route?.params?.data?.profileImageUrl,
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
        <View style={{gap: 5, flex: 1}}>
          <Text style={[FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3)]}>
            {formatString(participantDetails?.participantName)}
          </Text>

          {participantDetails?.id && (
            <Text style={[FONTS.txtStyleFuturaRegular(14, COLORS.gray_6)]}>
              {`Participant ID#${participantDetails?.id}`}
            </Text>
          )}
        </View>
        <View
          style={[
            styles.statusContainer,
            {
              backgroundColor: COLORS.red_8,
            },
          ]}>
          <Text style={FONTS.txtStyleFuturaSemiBold(10, COLORS.primary)}>
            {formatString(participantDetails?.eventParticipationMode)}
          </Text>
        </View>
      </View>
      <View style={styles.hr} />

      <View style={styles.progressContainer}>
        <View style={styles.progressTopContainer}>
          <Text style={[FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3)]}>
            Phase: Diffusion
          </Text>
          <Text style={[FONTS.txtStyleFuturaMedium(10, COLORS.gray_6)]}>
            {`${participantDetails?.diffusionCompletionPercentage ?? 0}%`}
          </Text>
        </View>
        <View>
          <Text style={[FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3)]}>
            T&V
          </Text>
        </View>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={styles.grayBarContainer}>
          <View
            style={[
              {
                width: `${
                  participantDetails?.diffusionCompletionPercentage ?? 0
                }%`,
              },
              styles.orangeBarContainer,
            ]}
          />
        </View>
        <View style={{flex: 0.1}}>
          <View style={styles.grayBarContainer}>
            <View
              style={[
                {
                  width: '0%',
                },
                styles.orangeBarContainer,
              ]}
            />
          </View>
        </View>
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
    <View style={styles.infoContainer_2}>
      {/* left part */}
      {label_1 && (
        <View style={styles.infoContainer_3}>
          <View style={styles.infoContainer_4}>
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
        <View style={styles.infoContainer_3}>
          <View style={styles.infoContainer_4}>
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

const Diffusion_TrainingParticipantsDetails: React.FC = () => {
  const dispatch = useAppDispatch();

  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_TrainingParticipantsDetailsRouteProp>();
  const id = route?.params?.data?.id;

  const [participantDetails, setParticipantDetails] = useState<any>('');

  const fetchTrainingParticipantDetails = async () => {
    dispatch(
      getTrainingParticipantDetailsRequest({
        data: id,
        async callBack(response: any) {
          setParticipantDetails(response);
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    ).finally(() => {});
  };
  const sendSurveyToParticipant = (surveyID: string) => {
    const body = {
      surveyId: Number(surveyID),
      eventId: Number(route?.params?.data?.event?.id),
      participantData: [
        {
          Participantname: route?.params?.data?.participantName,
          ParticipantId: route?.params?.data?.id,
          Contact: route?.params?.data?.participantMobileNumber,
        },
      ],
    };
    dispatch(
      SendSurveysToParticipant({
        body: body,
        async callBack(response: any) {
          fetchTrainingParticipantDetails();
          showToast('success', response?.message, '');
        },
        async errCallBack(response: any) {
          if (typeof response === 'string') {
            showToast('error', response, '');
          }
        },
      }),
    );
  };

  useEffect(() => {
    fetchTrainingParticipantDetails();
  }, []);

  const getSurveyStatus = (surveyId: string) => {
    const surveyHistory = participantDetails?.surveyhistory;
    const surveyEntry = surveyHistory?.find(
      (item: any) => item.survey?.id == Number(surveyId),
    );

    return surveyEntry?.status ?? null;
  };

  const renderSurveyButton = useCallback(() => {
    const {
      preSurvey = '',
      postSurvey = '',
      post3MonthSurvey = '',
      consentOfSurvey = '',
      demographicSurvey = '',
    } = participantDetails?.event ?? {};

    if (getSurveyStatus('74') !== 'submitted') {
      return (
        <Button
          label="Send Consent of Survey"
          disabled={getSurveyStatus('74') === 'sent'}
          onPress={() => sendSurveyToParticipant('74')}
        />
      );
    }

    if (getSurveyStatus(demographicSurvey) !== 'submitted') {
      return (
        <>
          <Button
            label="View Consent of Survey"
            type="outlined"
            onPress={() =>
              navigation.navigate(
                'diffusion_training_surveyResponse_fieldOfficer',
                {data: route?.params?.data, activeTabIndex: 0},
              )
            }
          />
          <Button
            label="Send Demographic Survey"
            disabled={getSurveyStatus(demographicSurvey) === 'sent'}
            onPress={() => sendSurveyToParticipant(demographicSurvey)}
          />
        </>
      );
    }

    if (getSurveyStatus(preSurvey) !== 'submitted') {
      return (
        <>
          <Button
            label="View Demographic Survey"
            type="outlined"
            onPress={() =>
              navigation.navigate(
                'diffusion_training_surveyResponse_fieldOfficer',
                {data: route?.params?.data, activeTabIndex: 1},
              )
            }
          />
          <Button
            label="Send Pre Survey"
            disabled={getSurveyStatus(preSurvey) === 'sent'}
            onPress={() => sendSurveyToParticipant(preSurvey)}
          />
        </>
      );
    }

    if (getSurveyStatus(postSurvey) !== 'submitted') {
      return (
        <>
          <Button
            label="View Pre Survey"
            type="outlined"
            onPress={() =>
              navigation.navigate(
                'diffusion_training_surveyResponse_fieldOfficer',
                {data: route?.params?.data, activeTabIndex: 2},
              )
            }
          />
          <Button
            label="Send Post Survey"
            disabled={getSurveyStatus(postSurvey) === 'sent'}
            onPress={() => sendSurveyToParticipant(postSurvey)}
          />
        </>
      );
    }

    if (getSurveyStatus(post3MonthSurvey) !== 'submitted') {
      return (
        <>
          <Button
            label="View Post Survey"
            type="outlined"
            onPress={() =>
              navigation.navigate(
                'diffusion_training_surveyResponse_fieldOfficer',
                {data: route?.params?.data, activeTabIndex: 3},
              )
            }
          />
          <Button
            label="Send Post 3 Months Survey"
            disabled={getSurveyStatus(post3MonthSurvey) === 'sent'}
            onPress={() => sendSurveyToParticipant(post3MonthSurvey)}
          />
        </>
      );
    }

    return (
      <Button
        label="View Survey"
        type="outlined"
        onPress={() =>
          navigation.navigate(
            'diffusion_training_surveyResponse_fieldOfficer',
            {data: route?.params?.data, activeTabIndex: 0},
          )
        }
      />
    );
  }, [participantDetails]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Participant" navigation={navigation} />
      }
      bodyChildren={
        <View style={styles.container_1}>
          <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contentContainer}>
            <View style={styles.flex1}>
              <RenderProfile
                route={route}
                participantDetails={participantDetails}
              />
              <View style={styles.space} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Mail ID'}
                  value_1={participantDetails?.email}
                  label_2={'Gender'}
                  value_2={participantDetails?.gender}
                />

                <RenderDetails
                  label_1={'Contact Number'}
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
                  label_2={'Organisation'}
                  value_2={participantDetails?.organisation}
                />

                <RenderDetails
                  label_1={'Collection Center'}
                  value_1={participantDetails?.collectionCenter}
                />
              </View>
            </View>
          </ScrollView>
          <View style={styles.buttonContainer_1}>
            {participantDetails?.event?.id && renderSurveyButton()}
          </View>
        </View>
      }
    />
  );
};

export default Diffusion_TrainingParticipantsDetails;
