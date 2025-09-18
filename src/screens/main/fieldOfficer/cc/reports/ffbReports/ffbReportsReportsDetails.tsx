// core
import React from 'react';
import {ScrollView, Text, View} from 'react-native';

// styles and themes
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  CC_FFBReportDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {formatString} from '../../../../../../utility/common';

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

const CC_FFBReportsDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_FFBReportDetailsRouteProp>();
  const data: any = route?.params?.data;

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="FFB Report" navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          style={styles.container_1}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flex: 1}}>
            <View style={{flex: 1}}>
              <View style={styles.space} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Farm ID'}
                  value_1={data?.participant?.collectionCenter}
                  label_2={'Date Data Collected'}
                  value_2={data?.participant?.collectionCenter}
                />

                <RenderDetails
                  label_1={'Collection Center'}
                  value_1={data?.participant?.organisation}
                  label_2={'Land Owner name'}
                  value_2={data?.participant?.collectionCenter}
                />

                <RenderDetails
                  label_1={'Date Harvest'}
                  value_1={data?.homeAddress?.cityTown?.name}
                  label_2={'Data Input'}
                  value_2={data?.documentCompletionPercentage}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default CC_FFBReportsDetails;
