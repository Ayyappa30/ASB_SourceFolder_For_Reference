// core
import React from 'react';
import {ScrollView, Text, View} from 'react-native';

// styles and themes
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  CC_PremiumCalculationReportDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {formatString} from '../../../../../../utility/common';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';

const RenderProfile = ({data}: {data: any}) => {
  return (
    <View style={styles.nameContainer}>
      <View style={styles.participantDetailsContainer}>
        <Text numberOfLines={1} style={styles.participantName}>
          {formatString(data?.farmerDetails?.participant?.participantName)}
        </Text>
        <Text style={styles.participantId}>{`Farm ID  : ${
          data?.farmerDetails?.participant?.participantICNumber ?? '-'
        }`}</Text>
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
          <Text style={styles.valueStyle}>{formatString(value_1) ?? '-'}</Text>
        </View>
      </View>
      {/* right part */}
      <View style={styles.infoContainer_2}>
        <View style={styles.infoContainer_3}>
          <Text style={styles.labelStyle}>{label_2}</Text>
          <Text style={styles.valueStyle}>{formatString(value_2) ?? '-'}</Text>
        </View>
      </View>
    </View>
  );
};

const CC_PremiumCalculationReportDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_PremiumCalculationReportDetailsRouteProp>();
  const data: any = route?.params?.data;

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Premium Calculation" navigation={navigation} />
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
                  label_1={'Land Owner name'}
                  value_1={data?.collectionCenterName}
                  label_2={'FFB Year'}
                  value_2={data?.farmID}
                />

                <RenderDetails
                  label_1={'ISH Category'}
                  value_1={data?.organisation}
                  label_2={'LOT No'}
                  value_2={data?.registeredArea}
                />

                <RenderDetails
                  label_1={'Registered Area under RISS (Ha)'}
                  value_1={data?.farmAddress?.cityTown?.name}
                  label_2={'Total Planted Area (Ha)'}
                  value_2={data?.mspoStatus}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default CC_PremiumCalculationReportDetails;
