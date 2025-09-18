//core
import React, {useEffect, useState} from 'react';
import {ScrollView, Text, View} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  NavigationProp,
  TV_Approvals_ParticipantDetailsRouteProp,
} from '../../../../../../routes';

// Custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import {formatString, getInitials} from '../../../../../../utility/common';
type RenderProfileProps = {
  contactName?: string;
  farmerId?: string;
  tvDocumnetCompletionPercentage?: number;
};

const RenderProfile = ({
  contactName = '',
  farmerId,
  tvDocumnetCompletionPercentage,
}: RenderProfileProps) => {
  return (
    <View style={{flex: 1}}>
      <View style={styles.profileContainer}>
        <View style={styles.profileInnerContainer}>
          {/* <FastImage
              source={{
                uri: 'https://picsum.photos/50',
                priority: FastImage.priority.high,
                cache: FastImage.cacheControl.immutable,
              }}
              style={styles.farmerImage}
            /> */}
          <View style={[styles.farmerImage, styles.letterStyle]}>
            <Text style={styles.letterTxt}>{getInitials(contactName)}</Text>
          </View>
          <View style={styles.farmerDetailsContainer}>
            <Text style={styles.farmerName}>{contactName}</Text>
            <Text style={styles.farmerId}>{`Participant ID${farmerId}`}</Text>
          </View>
        </View>
        <View style={styles.hr} />

        <View style={styles.progressContainer}>
          <View style={styles.progressTopContainer}>
            <Text style={[FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3)]}>
              Phase: T&V
            </Text>
            <Text style={[FONTS.txtStyleFuturaRegular(10, COLORS.gray_7)]}>
              {`Documents Submitted - ${tvDocumnetCompletionPercentage}%`}
            </Text>
          </View>
          <View>
            <Text style={[FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3)]}>
              C&C
            </Text>
          </View>
        </View>

        <View style={styles.progressBarContainer}>
          <View style={styles.grayBarContainer}>
            <View
              style={[
                tvDocumnetCompletionPercentage
                  ? {
                      width: `${tvDocumnetCompletionPercentage}%`,
                    }
                  : {width: '0%'},
                styles.blueBarContainer,
              ]}
            />
          </View>
          <View style={{flex: 0.1}}>
            <View style={styles.grayBarContainer2}>
              <View
                style={[
                  {
                    // progress bar
                    // width: '40%',
                    width: '0%',
                  },
                  styles.blueBarContainer2,
                ]}
              />
            </View>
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
    <View style={styles.infoContainer_1}>
      {/* left part */}
      <View style={styles.infoContainer_2}>
        <View style={styles.infoContainer_3}>
          <Text style={styles.labelStyle}>{label_1}</Text>
          <Text style={styles.valueStyle}>
            {label_1 === 'Mail ID'
              ? value_1 ?? '-'
              : formatString(value_1) ?? '-'}
          </Text>
        </View>
      </View>
      {/* right part */}
      <View style={styles.infoContainer_2}>
        <View style={styles.infoContainer_3}>
          <Text style={styles.labelStyle}>{label_2}</Text>
          <Text style={styles.valueStyle}>{value_2 ?? '-'}</Text>
        </View>
      </View>
    </View>
  );
};

const TV_Approvals_ParticipantDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<TV_Approvals_ParticipantDetailsRouteProp>();
  const {contactName, documentCompletion, farmerId, email, participant, farms} =
    route?.params?.data ?? {};
  const [tvDocumnetCompletionPercentage, setTvDocumnetCompletionPercentage] =
    useState<any>(0);

  useEffect(() => {
    const documentsubmited: number = documentCompletion
      ? documentCompletion?.split('.')[0]
      : '';
    setTvDocumnetCompletionPercentage(documentsubmited);
  }, [documentCompletion]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          titleStyle={styles.titleStyle}
          title={`Approvals - ${contactName}`}
          navigation={navigation}
        />
      }
      bodyChildren={
        <View style={{flex: 1}}>
          <ScrollView
            style={styles.container}
            contentContainerStyle={styles.bodyContentContainer}>
            <View style={{flex: 1}}>
              <RenderProfile
                farmerId={farmerId}
                contactName={contactName}
                tvDocumnetCompletionPercentage={tvDocumnetCompletionPercentage}
              />
              <View style={styles.space} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Mail ID'}
                  value_1={email}
                  label_2={'Gender'}
                  value_2={participant?.participantAge}
                />

                <RenderDetails
                  label_1={'Contact Number'}
                  value_1={participant?.participantMobileNumber}
                  label_2={'Participant Type'}
                  value_2={participant?.typesOfParticipant}
                />

                <RenderDetails
                  label_1={'Participant Age'}
                  value_1={participant?.participantAge}
                  label_2={'Participant Status'}
                  value_2={participant?.participantStatus}
                />

                <RenderDetails
                  label_1={'Participant IC Number'}
                  value_1={participant?.participantICNumber}
                  label_2={'Organisation'}
                  value_2={participant?.organisation}
                />

                <RenderDetails
                  label_1={'Collection Center'}
                  value_1={participant?.collectionCenter}
                />
              </View>

              <View style={styles.space} />
              {farms?.length && ( // BE team conform only one value object will come
                <View style={styles.infoContainer}>
                  <RenderDetails
                    label_1={'Farm ID'}
                    value_1={farms[0]?.farmID}
                    label_2={'Farm Location'}
                    value_2={farms[0]?.farmLocation}
                  />

                  <RenderDetails
                    label_1={'Type Of Managementent'}
                    value_1={farms[0]?.farmManagement}
                    label_2={'Farm Area'}
                    value_2={farms[0]?.farmArea}
                  />

                  <RenderDetails
                    label_1={'Collection Center'}
                    value_1={farms[0]?.collectionCenter}
                    label_2={'Lot Number'}
                    value_2={farms[0]?.lotNumber}
                  />
                </View>
              )}
            </View>
          </ScrollView>
        </View>
      }
    />
  );
};

export default TV_Approvals_ParticipantDetails;
