// core
import React, {useState} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_Survey_ParticipantDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {sendSurveyRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/surveyModuleSlice';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// svg icons
import Close1 from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import {NavigationHeader} from '../../../../../../components/header';

type RenderProfileProps = {
  profileImage: string;
  participantName: string;
  id?: string | number;
  eventParticipationMode?: string;
};

const RenderProfile: React.FC<RenderProfileProps> = ({
  profileImage,
  participantName,
  id,
  eventParticipationMode,
}) => {
  return (
    <View style={styles.nameContainer}>
      {profileImage ? (
        <FastImage
          source={{
            uri: profileImage,
            priority: FastImage.priority.high,
            cache: FastImage.cacheControl.immutable,
          }}
          style={styles.farmerImage}
        />
      ) : (
        <View style={[styles.farmerImage, styles.letterStyle]}>
          <Text style={styles.letterTxt}>{getInitials(participantName)}</Text>
        </View>
      )}
      <View style={styles.farmerDetailsContainer}>
        <View style={styles.space_1}>
          <Text numberOfLines={1} style={styles.farmerName}>
            {formatString(participantName)}
          </Text>
          {id && <Text style={styles.farmerId}>{`Participant ID#${id}`}</Text>}
        </View>

        <View
          style={[
            styles.statusContainer,
            {
              backgroundColor: COLORS.red_8,
            },
          ]}>
          <Text style={FONTS.txtStyleFuturaSemiBold(10, COLORS.primary)}>
            {formatString(eventParticipationMode)}
          </Text>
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
      {label_1 && (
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

const Diffusion_Survey_ParticipantDetails: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_Survey_ParticipantDetailsRouteProp>();
  const {
    id,
    profileImage,
    participantName,
    participantICNumber,
    eventParticipationMode,
    gender,
    organisation,
    participantAge,
    participantStatus,
    typesOfParticipant,
    status,
    collectionCenter,
    participantMobileNumber,
    email,
  } = route?.params?.data ?? {};
  const surveyId = route?.params?.surveyId;
  const eventId = route?.params?.eventId;

  // state
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);

  const handleSendSurvey = () => {
    const payload = {
      eventId: eventId,
      surveyId: surveyId,
      participantData: [
        {
          Participantname: participantName,
          ParticipantId: id,
          Contact: participantMobileNumber,
        },
      ],
    };
    console.log('payload', payload);
    dispatch(
      sendSurveyRequest({
        data: payload,
        async callBack(response: any) {
          setIsUpdateSuccessModalVisible(true);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Participant" navigation={navigation} />
      }
      bodyChildren={
        <View style={{flex: 1}}>
          <ScrollView
            style={styles.container}
            contentContainerStyle={styles.bodyContentContainer}>
            <RenderProfile
              participantName={participantName}
              profileImage={profileImage}
              id={id}
              eventParticipationMode={eventParticipationMode}
            />
            <View style={styles.space} />
            <View style={styles.infoContainer}>
              <RenderDetails
                label_1={'Mail ID'}
                value_1={email}
                label_2={'Gender'}
                value_2={gender}
              />

              <RenderDetails
                label_1={'Mobile Number'}
                value_1={participantMobileNumber}
                label_2={'Participant Type'}
                value_2={typesOfParticipant}
              />

              <RenderDetails
                label_1={'Participant Age'}
                value_1={participantAge}
                label_2={'Participant Status'}
                value_2={participantStatus}
              />

              <RenderDetails
                label_1={'Participant IC Number'}
                value_1={participantICNumber}
                label_2={'Approval Status'}
                value_2={status}
              />

              <RenderDetails
                label_1={'Collection Center'}
                value_1={collectionCenter}
                label_2={'Organisation'}
                value_2={organisation}
              />
            </View>
          </ScrollView>
          <View style={styles.btnContainer}>
            <Button
              label="Send Survey Link"
              onPress={() => handleSendSurvey()}
            />
          </View>

          <CrazyModal isVisible={isUpdateSuccessModalVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity hitSlop={15} onPress={() => handleClose()}>
                <Close1 />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <SuccessLarge />
              <Text style={styles.promptContainer}>Success!</Text>
              <Text style={[styles.promptContainer_1, {lineHeight: 35}]}>
                Survey Has Been Successfully Sent
              </Text>
              <View style={styles.modalFooter}>
                <Button label={'Close'} onPress={() => handleClose()} />
              </View>
            </View>
          </CrazyModal>
        </View>
      }
    />
  );
};

export default Diffusion_Survey_ParticipantDetails;
