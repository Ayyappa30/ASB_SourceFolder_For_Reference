// core
import React from 'react';
import {ScrollView, Text, View} from 'react-native';
import FastImage from 'react-native-fast-image';

// styles and themes
import {styles} from './styles';

// Routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import {COLORS, FONTS} from '../../../../../../themes';

const RenderProfile = () => {
  return (
    <View style={styles.nameContainer}>
      <FastImage
        source={{
          uri: 'https://picsum.photos/50',
          priority: FastImage.priority.high,
          cache: FastImage.cacheControl.immutable,
        }}
        style={styles.participantImage}
      />
      <View style={styles.participantDetailsContainer}>
        <Text numberOfLines={1} style={styles.participantName}>
          {'John Doe'}
        </Text>
        <Text style={styles.participantId}>{'Participant ID#00222'}</Text>
      </View>
      <View style={styles.statusContainer_1}>
        <Text style={FONTS.txtStyleFuturaMedium(12, COLORS.green_1)}>
          Approved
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
    <View style={styles.infoContainer_2}>
      {/* left part */}
      <View style={styles.infoContainer_3}>
        <View style={styles.infoContainer_4}>
          <Text style={styles.labelStyle}>{label_1}</Text>
          <Text style={styles.valueStyle}>{value_1}</Text>
        </View>
      </View>
      {/* right part */}
      <View style={styles.infoContainer_3}>
        <View style={styles.infoContainer_4}>
          <Text style={styles.labelStyle}>{label_2}</Text>
          <Text style={styles.valueStyle}>{value_2}</Text>
        </View>
      </View>
    </View>
  );
};
const TV_ScoreCardReportDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Particpants Report" navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          style={styles.container_1}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flex: 1}}>
            <View style={{flex: 1}}>
              <RenderProfile />
              <View style={styles.space} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Collection Center'}
                  value_1={'johndoe@mail.com'}
                  label_2={'Farm ID'}
                  value_2={'Male'}
                />

                <RenderDetails
                  label_1={'Organization'}
                  value_1={'7853279123'}
                  label_2={'Farm Area'}
                  value_2={'Type 1'}
                />

                <RenderDetails
                  label_1={'Location'}
                  value_1={'43'}
                  label_2={'Score Card'}
                  value_2={'New'}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default TV_ScoreCardReportDetails;
