import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {FlatList, Text, View} from 'react-native';
import FastImage from 'react-native-fast-image';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_FarmerJourneyDetailsRouteProp,
  NavigationProp,
} from '../../../../../routes';

// Custom components
import BaseContainer from '../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../components/header';

// Styles
import {COLORS, FONTS} from '../../../../../themes';
import {styles} from './styles';

// SVG Icons
import Tick from '../../../../../assets/svg/farmerJourneyDetails/tick.svg';
import {formatString, getInitials} from '../../../../../utility/common';

const Diffusion_FarmerJourneyDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_FarmerJourneyDetailsRouteProp>();
  const data = route?.params?.data;

  // States
  const [steps, setSteps] = useState([
    {
      id: 'Farmer_Registered',
      name: 'Participant Registered',
      date: '',
      completed: false,
    },
    {
      id: 'Registration_Approval',
      name: 'Registration Approval',
      date: '',
      completed: false,
    },
    {
      id: 'Event_Invite_Sent',
      name: 'Event Invite Sent',
      date: '',
      completed: false,
    },
    {
      id: 'Farmer_Registered_to_the_Event',
      name: 'Participant Registered To The Event',
      date: '',
      completed: false,
    },
    {
      id: 'Complete_Pre_Survey',
      name: 'Complete Pre Survey',
      date: '',
      completed: false,
    },
    {
      id: 'Attended_Training',
      name: 'Attended Training',
      date: '',
      completed: false,
    },
    {
      id: 'Completed_Post_Survey',
      name: 'Completed Post Survey',
      date: '',
      completed: false,
    },
    {
      id: 'Completed_Training_Material',
      name: 'Complete Training Material ',
      date: '',
      completed: false,
    },
    {
      id: 'Attendance_Marked',
      name: 'Attendance Marked',
      date: '',
      completed: false,
    },
    {
      id: 'Training_Completion_Verification',
      name: 'Training Completion Verification',
      date: '',
      completed: false,
    },
  ]);
  const [completedPercentage, setCompletedPercentage] = useState<any>('');

  useEffect(() => {
    const updatedSteps = steps?.map(step => {
      const matchingSteps = data?.farmerjourney.find(
        (farmerJourney: any) => farmerJourney?.status == step?.id,
      );
      return {
        ...step,
        completed: !!matchingSteps,
        date: matchingSteps
          ? moment(matchingSteps?.createdAt).format('DD MMM YYYY')
          : '',
      };
    });

    const totalSteps = updatedSteps.length;
    const completedSteps = updatedSteps.filter(
      (item: any) => item.completed,
    ).length;
    const percentage = (completedSteps / totalSteps) * 100;

    setCompletedPercentage(percentage);
    setSteps(updatedSteps);
  }, [data]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <View style={styles.navContainer}>
          <NavigationHeader
            title={formatString(data?.participantName)}
            navigation={navigation}
          />
        </View>
      }
      bodyChildren={
        <View style={[styles.container, {flex: 1}]}>
          <View style={styles.profileContainer}>
            <View style={styles.profileInnerContainer}>
              {data?.profileImage ? (
                <FastImage
                  source={{
                    uri: data?.profileImage,
                    priority: FastImage.priority.high,
                    cache: FastImage.cacheControl.immutable,
                  }}
                  style={styles.farmerImage}
                />
              ) : (
                <View style={[styles.farmerImage, styles.letterStyle]}>
                  <Text style={styles.letterTxt}>
                    {getInitials(data?.participantName)}
                  </Text>
                </View>
              )}
              <View style={{gap: 5}}>
                <Text
                  style={[FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3)]}>
                  {formatString(data?.participantName)}
                </Text>

                <Text style={[FONTS.txtStyleFuturaRegular(14, COLORS.gray_6)]}>
                  {`Participant ID#${data?.id ?? ''}`}
                </Text>
              </View>
            </View>
            <View style={[styles.hr, {marginVertical: 20}]} />

            <View style={styles.progressContainer}>
              <View style={styles.progressTopContainer}>
                <Text
                  style={[FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3)]}>
                  Phase: Diffusion
                </Text>
                <Text style={[FONTS.txtStyleFuturaMedium(10, COLORS.gray_6)]}>
                  Attending Training - {completedPercentage}%
                </Text>
              </View>
              <View>
                <Text
                  style={[FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3)]}>
                  T&V
                </Text>
              </View>
            </View>

            <View style={styles.progressBarContainer}>
              <View style={styles.grayBarContainer}>
                <View
                  style={[
                    {
                      width: completedPercentage
                        ? `${completedPercentage}%`
                        : 0,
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
                        width: 0,
                      },
                      styles.orangeBarContainer,
                    ]}
                  />
                </View>
              </View>
            </View>
          </View>

          <FlatList
            data={steps}
            keyExtractor={item => item.id.toString()}
            renderItem={({item, index}) => (
              <View style={styles.row}>
                <View style={styles.circleContainer}>
                  {index !== 0 && (
                    <View
                      style={[
                        styles.line,
                        {
                          backgroundColor: COLORS.gray_4,
                        },
                      ]}
                    />
                  )}
                  {item.completed ? (
                    <View>
                      <Tick />
                    </View>
                  ) : (
                    <View
                      style={[
                        styles.circle,
                        {
                          backgroundColor: COLORS.gray_4,
                        },
                      ]}
                    />
                  )}
                </View>
                {/* Right side: Name and Date */}
                <View style={styles.textContainer}>
                  <Text
                    style={[
                      FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
                      {marginBottom: 5},
                    ]}>
                    {item.name}
                  </Text>
                  {!!item.date && (
                    <Text
                      style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                      {item.date}
                    </Text>
                  )}
                </View>
              </View>
            )}
          />
        </View>
      }
    />
  );
};

export default Diffusion_FarmerJourneyDetails;
