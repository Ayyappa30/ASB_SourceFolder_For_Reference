// core
import React, {useEffect, useMemo, useState} from 'react';
import {FlatList, ScrollView, Text, TouchableOpacity, View} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_SurveyReportsDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {getParticipantbyEventIDRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/surveyModuleSlice';

import Docs from '../../../../../../assets/svg/reports/documents.svg';
import EventReports from '../../../../../../assets/svg/reports/eventReports.svg';
import RightChevron from '../../../../../../assets/svg/training/dashboard/rightChevron.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import CustomDropdown from '../../../../../../components/dropdown';
import {NavigationHeader} from '../../../../../../components/header';
const RenderProfile = ({eventDetails}: {eventDetails: any}) => {
  return (
    <View style={styles.nameContainer}>
      <EventReports />
      <View style={styles.participantDetailsContainer}>
        <Text numberOfLines={1} style={styles.participantName}>
          {eventDetails?.eventName ?? ''}
        </Text>
        <Text style={styles.participantId}>
          {`Event ID: ${eventDetails?.eventId ?? ''}`}
        </Text>
      </View>
    </View>
  );
};
const Diffusion_SurveyReportsDetails: React.FC = () => {
  const dispatch = useAppDispatch();

  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_SurveyReportsDetailsRouteProp>();
  const eventDetails = route?.params?.data;

  const [participantList, setParticipantList] = useState([]);
  const [selectedParticipant, setSelectedParticipant] = useState<any>(null);

  const menuList = useMemo(() => {
    const data = selectedParticipant?.data;
    const event = data?.event;

    if (!data || !event) return [];

    return [
      {
        id: 1,
        icon: <Docs />,
        title: 'Consent Of Survey',
        onPress: () =>
          navigation.navigate('diffusion_viewSurveyReport_fieldOfficer', {
            data,
            surveyId: event?.consentOfSurvey,
            title: 'Consent Of Survey',
          }),
      },
      {
        id: 2,
        icon: <Docs />,
        title: 'Demographic Survey',
        onPress: () =>
          navigation.navigate('diffusion_viewSurveyReport_fieldOfficer', {
            data,
            surveyId: event?.demographicSurvey,
            title: 'Demographic Survey',
          }),
      },
      {
        id: 3,
        icon: <Docs />,
        title: 'Pre Survey',
        onPress: () =>
          navigation.navigate('diffusion_viewSurveyReport_fieldOfficer', {
            data,
            surveyId: event?.preSurvey,
            title: 'Pre Survey',
          }),
      },
      {
        id: 4,
        icon: <Docs />,
        title: 'Post Survey',
        onPress: () =>
          navigation.navigate('diffusion_viewSurveyReport_fieldOfficer', {
            data,
            surveyId: event?.postSurvey,
            title: 'Post Survey',
          }),
      },
      {
        id: 5,
        icon: <Docs />,
        title: 'Post 3 Months Survey',
        onPress: () =>
          navigation.navigate('diffusion_viewSurveyReport_fieldOfficer', {
            data,
            surveyId: event?.post3MonthSurvey,
            title: 'Post 3 Months Survey',
          }),
      },
    ];
  }, [selectedParticipant]);

  const getSurveyParticipantsList = () => {
    dispatch(
      getParticipantbyEventIDRequest({
        data: {eventId: eventDetails?.id},
        async callBack(response: any) {
          let list = Array.isArray(response?.data) ? response?.data : [];
          list = list?.map((item: any) => ({
            label: item?.participantName,
            value: item?.id,
            data: item,
          }));
          setParticipantList(list);
        },
        async errCallBack(error: any) {
          console.error('Error fetching participants', error);
        },
      }),
    );
  };

  useEffect(() => {
    getSurveyParticipantsList();
  }, []);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Survey Report" navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          nestedScrollEnabled={true}
          style={styles.container_1}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flex: 1}}>
            <View style={{flex: 1}}>
              <RenderProfile eventDetails={eventDetails} />
              <View style={styles.space} />

              <CustomDropdown
                label="Participant Name"
                isRequired
                search
                placeholder="Select Participant Name"
                data={participantList}
                value={selectedParticipant?.id}
                onChange={item => {
                  setSelectedParticipant(item);
                }}
              />

              {menuList?.length > 0 && (
                <FlatList
                  data={menuList}
                  style={styles.space_1}
                  keyExtractor={item => item.id.toString()}
                  contentContainerStyle={{marginTop: moderateScale(25)}}
                  renderItem={({item}) => (
                    <TouchableOpacity
                      activeOpacity={0.5}
                      onPress={item?.onPress}
                      style={styles.optionContainer_3}>
                      <View style={styles.optionTextContainer}>
                        {item?.icon}
                        <View style={styles.optionTextContainer_1}>
                          <Text
                            style={FONTS.txtStyleFuturaMedium(
                              16,
                              COLORS.primary,
                            )}
                            numberOfLines={1}>
                            {item?.title}
                          </Text>
                        </View>
                      </View>
                      <RightChevron />
                    </TouchableOpacity>
                  )}
                />
              )}
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default Diffusion_SurveyReportsDetails;
