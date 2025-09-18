// core
import moment from 'moment';
import React from 'react';
import {ScrollView, Text, View} from 'react-native';

// styles and themes
import {styles} from './styles';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_EventReportDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// svg icons
import EventReports from '../../../../../../assets/svg/reports/eventReports.svg';

// utility
import {formatString} from '../../../../../../utility/common';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import {COLORS, FONTS} from '../../../../../../themes';

const RenderProfile = ({eventDetails}: {eventDetails: any}) => {
  return (
    <View style={styles.nameContainer}>
      <EventReports />
      <View style={styles.participantDetailsContainer}>
        <Text numberOfLines={1} style={styles.participantName}>
          {eventDetails?.eventName ?? ''}
        </Text>
        <Text style={styles.participantId}>
          {eventDetails?.eventId ? `Event ID: ${eventDetails.eventId}` : ''}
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
type StatusBadgeProps = {
  status?: string;
};

const StatusBadge: React.FC<StatusBadgeProps> = ({status}) => {
  let statusBgColor = COLORS.yellow_2;
  if (status === 'completed') {
    statusBgColor = COLORS.green_6;
  } else if (status === 'upcoming') {
    statusBgColor = COLORS.orange_6;
  } else if (status === 'ongoing') {
    statusBgColor = COLORS.orange_11;
  } else if (status === 'postponed') {
    statusBgColor = COLORS.blue_19;
  }
  return (
    <View
      style={[
        styles.statusContainer_1,
        {
          backgroundColor: statusBgColor,
        },
      ]}>
      <Text style={FONTS.txtStyleFuturaRegular(12, COLORS.white)}>
        {formatString(status)}
      </Text>
    </View>
  );
};
const Diffusion_EventReportDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_EventReportDetailsRouteProp>();
  const eventDetails = route?.params?.data;
  const startTime = new Date(eventDetails?.createdAt);
  const endTime = new Date(eventDetails?.updatedAt);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Event Report" navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          style={styles.container_1}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flex: 1}}>
            <View style={{flex: 1}}>
              <RenderProfile eventDetails={eventDetails} />
              <View style={styles.space} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Event Name'}
                  value_1={eventDetails?.eventName}
                  label_2={'Event ID'}
                  value_2={eventDetails?.eventId}
                />

                <RenderDetails
                  label_1={'Start Date'}
                  value_1={moment(eventDetails?.createdAt).format('MM/DD/YYYY')}
                  label_2={'End Date'}
                  value_2={moment(eventDetails?.createdAt).format('MM/DD/YYYY')}
                />

                <RenderDetails
                  label_1={'Start Time'}
                  value_1={startTime
                    .toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: true,
                    })
                    .toLowerCase()}
                  label_2={'End Time'}
                  value_2={endTime
                    .toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: true,
                    })
                    .toLowerCase()}
                />

                <RenderDetails
                  label_1={'Location'}
                  value_1={eventDetails?.location}
                  label_2={'Total Participants Attended'}
                  value_2={eventDetails?.numberOfParticipant}
                />

                <RenderDetails
                  label_1={'Event Mode'}
                  value_1={eventDetails?.eventMode}
                  label_2={'Total Registered Participants'}
                  value_2={eventDetails?.numberOfParticipant}
                />

                <RenderDetails
                  label_1={'Training Mode'}
                  value_1={eventDetails?.trainingMode
                    ?.map((item: string) => item)
                    .join(', ')}
                  label_2={'Attendance Rate'}
                  value_2={eventDetails?.attendancePercentage}
                />
                <View style={styles.infoContainer_1}>
                  {/* left part */}
                  {/* <View style={styles.infoContainer_2}>
                    <View style={styles.infoContainer_3}>
                      <Text style={styles.labelStyle}>{'Event Cost'}</Text>
                      <Text style={styles.valueStyle}>
                        {formatString(eventDetails?.eventCost) ?? '-'}
                      </Text>
                    </View>
                  </View> */}
                  {/* right part */}
                  <View style={styles.infoContainer_2}>
                    <View style={styles.infoContainer_3}>
                      <Text style={styles.labelStyle}>{'Status'}</Text>
                      <View style={{flexDirection: 'row'}}>
                        <StatusBadge status={eventDetails?.status} />
                      </View>
                      {/* <Text style={styles.valueStyle}>
                        {formatString(eventDetails?.status)}
                      </Text> */}
                    </View>
                  </View>
                </View>

                <RenderDetails
                  label_1={'Pre Survey Responses'}
                  value_1={eventDetails?.preSurveyResponse}
                  label_2={'Post Survey Responses'}
                  value_2={eventDetails?.postSurveyResponse}
                />

                <RenderDetails
                  label_1={'Post 3 Months Survey Responses'}
                  value_1={eventDetails?.post3MonthSurveyResponse}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default Diffusion_EventReportDetails;
