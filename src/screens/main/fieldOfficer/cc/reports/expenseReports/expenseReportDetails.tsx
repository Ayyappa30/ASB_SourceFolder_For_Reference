// core
import React from 'react';
import {ScrollView, Text, View} from 'react-native';

// styles and themes
import {styles} from './styles';
import {COLORS, FONTS} from '../../../../../../themes';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  CC_ExpenseReportDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import {formatString} from '../../../../../../utility/common';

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

const CC_ExpenseReportDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_ExpenseReportDetailsRouteProp>();
  const data: any = route?.params?.data;

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Expense Report" navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          style={styles.container_1}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flex: 1}}>
            <View style={{flex: 1}}>
              <View style={styles.space} />
              <View style={styles.infoContainer}>
                <Text style={FONTS.txtStyleFuturaSemiBold(18, COLORS.primary)}>
                  Fertilizer
                </Text>
                <RenderDetails
                  label_1={'Farm ID'}
                  value_1={data?.collectionCenterName}
                  label_2={'Date Data Collected'}
                  value_2={data?.farmID}
                />

                <RenderDetails
                  label_1={'Date Receipt'}
                  value_1={data?.organisation}
                  label_2={'Land Owner Name'}
                  value_2={data?.registeredArea}
                />

                <RenderDetails
                  label_1={'LOT No'}
                  value_1={data?.farmAddress?.cityTown?.name}
                  label_2={'Category'}
                  value_2={data?.mspoStatus}
                />

                <RenderDetails
                  label_1={'Unit'}
                  value_1={data?.farmAddress?.cityTown?.name}
                  label_2={'Wages RM'}
                  value_2={data?.mspoStatus}
                />

                <RenderDetails
                  label_1={'Price per bag/barrel'}
                  value_1={data?.farmAddress?.cityTown?.name}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default CC_ExpenseReportDetails;
