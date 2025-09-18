// core
import React from 'react';
import {ScrollView, Text, View} from 'react-native';

// styles and themes
import {styles} from './styles';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_TrainingReportDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// svg icons
import EventReports from '../../../../../../assets/svg/reports/eventReports.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';

const RenderProfile = ({data}: {data: any}) => {
  return (
    <View style={styles.nameContainer}>
      <EventReports />
      <View style={styles.participantDetailsContainer}>
        <Text numberOfLines={1} style={styles.participantName}>
          {data?.eventName}
        </Text>
        <Text style={styles.participantId}>{`Event ID: ${data?.eventId}`}</Text>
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
      <View style={styles.infoContainer_2}>
        <View style={styles.infoContainer_3}>
          <Text style={styles.labelStyle}>{label_1}</Text>
          <Text style={styles.valueStyle}>{value_1}</Text>
        </View>
      </View>
      {/* right part */}
      <View style={styles.infoContainer_2}>
        <View style={styles.infoContainer_3}>
          <Text style={styles.labelStyle}>{label_2}</Text>
          <Text style={styles.valueStyle}>{value_2}</Text>
        </View>
      </View>
    </View>
  );
};

const Diffusion_TrainingReportDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_TrainingReportDetailsRouteProp>();
  const data = route?.params?.data;

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Training Report" navigation={navigation} />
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
                  label_1={'Total Participants Registered'}
                  value_1={data?.participantcount}
                  label_2={'Total Participants Completed Training'}
                  value_2={data?.trainingCompletedCounts}
                />

                <RenderDetails
                  label_1={'Drop Out Rate '}
                  value_1={`${data?.dropoutPercentage}%`}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default Diffusion_TrainingReportDetails;
