// core
import React from 'react';
import {ScrollView, Text, View} from 'react-native';

// styles and themes
import {styles} from './styles';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  CC_WorkerReportsDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// custom components
import FastImage from 'react-native-fast-image';
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';

const RenderProfile = ({data}: {data: any}) => {
  return (
    <View style={styles.nameContainer}>
      {data?.farmerDetails?.participant?.profileImageUrl ? (
        <FastImage
          source={{
            uri: data?.farmerDetails?.participant?.profileImageUrl,
            priority: FastImage.priority.high,
            cache: FastImage.cacheControl.immutable,
          }}
          style={styles.participantImage}
        />
      ) : (
        <View style={[styles.participantImage, styles.farmerLetterStyle]}>
          <Text style={styles.farmerLetterTxt}>
            {getInitials(data?.farmerDetails?.participant?.participantName)}
          </Text>
        </View>
      )}
      <View style={styles.participantDetailsContainer}>
        <Text numberOfLines={1} style={styles.participantName}>
          {formatString(data?.farmerDetails?.participant?.participantName)}
        </Text>
        <Text style={styles.participantId}>{`IC Number: ${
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

const CC_WorkerReportsDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_WorkerReportsDetailsRouteProp>();
  const data: any = route?.params?.data;

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Worker Report" navigation={navigation} />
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
                  label_1={'Farm ID'}
                  value_1={data?.participant?.collectionCenter}
                  label_2={'Land Owner Name'}
                  value_2={data?.participant?.collectionCenter}
                />

                <RenderDetails
                  label_1={'Collection Center'}
                  value_1={data?.participant?.organisation}
                  label_2={'ID No'}
                  value_2={data?.participant?.organisation}
                />

                <RenderDetails
                  label_1={'Permit No'}
                  value_1={data?.homeAddress?.cityTown?.name}
                  label_2={'Year Start Working'}
                  value_2={data?.completionPercentage}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default CC_WorkerReportsDetails;
