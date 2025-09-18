// core
import React, {useEffect, useState} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_AttendanceParticipantDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  getTrainingParticipantDetailsRequest,
  markAttendanceRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/trainingModuleSlice';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// svg icons
import Close from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import {NavigationHeader} from '../../../../../../components/header';
import {showToast} from '../../../../../../components/toastMessage';

const RenderProfile = ({participantDetails}: {participantDetails: any}) => {
  return (
    <View style={styles.profileContainer}>
      <View style={styles.profileInnerContainer}>
        {participantDetails?.profileImage ? (
          <FastImage
            source={{
              uri: participantDetails?.profileImage,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
            style={styles.farmerImage}
          />
        ) : (
          <View style={[styles.farmerImage, styles.letterStyle]}>
            <Text style={styles.letterTxt_1}>
              {getInitials(participantDetails?.participantName)}
            </Text>
          </View>
        )}
        <View style={{gap: 5, flex: 1}}>
          <Text style={styles.farmerName}>
            {formatString(participantDetails?.participantName)}
          </Text>

          <Text style={styles.farmerId}>{`Participant ID#${
            participantDetails?.id ?? '-'
          }`}</Text>
        </View>
        <View
          style={[
            styles.statusContainer,
            {
              backgroundColor: COLORS.red_8,
            },
          ]}>
          <Text style={FONTS.txtStyleFuturaSemiBold(10, COLORS.primary)}>
            {formatString(participantDetails?.eventParticipationMode)}
          </Text>
        </View>
      </View>
      <View style={styles.hr} />

      <View style={styles.progressContainer}>
        <View style={styles.progressTopContainer}>
          <Text style={styles.phaseStyle}>Phase: Diffusion</Text>
          <Text style={styles.percentageStyle}>
            {participantDetails?.diffusionCompletionPercentage ?? '0'}%
          </Text>
        </View>
        <View>
          <Text style={styles.phaseStyle}>T&V</Text>
        </View>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={styles.grayBarContainer}>
          <View
            style={[
              {
                width: `${
                  participantDetails?.diffusionCompletionPercentage ?? '0'
                }%`,
              },
              styles.orangeBarContainer,
            ]}
          />
        </View>
        <View style={{flex: 0.1}}>
          <View style={styles.grayBarContainer}>
            <View
              style={[
                {
                  width: '0%',
                },
                styles.orangeBarContainer,
              ]}
            />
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
      {value_1 && (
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
      {value_2 && (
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

const Diffusion_AttendanceParticipantDetails: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_AttendanceParticipantDetailsRouteProp>();
  const id = route?.params?.data?.id;
  const participandDetails = route?.params?.participandDetails;
  const eventId = route?.params?.eventId;

  // state
  const [participantDetails, setParticipantDetails] = useState<any>(null);
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);

  const handleMarkAttendance = () => {
    const payload = {
      eventId: eventId,
      updateAttendanceMarkParticipantDto: [
        {
          participantId: participantDetails?.id,
          attendanceMarked: true,
        },
      ],
    };
    dispatch(
      markAttendanceRequest({
        data: payload,
        async callBack(response: any) {
          setIsUpdateSuccessModalVisible(true);
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  };

  const getParticipantDetails = () => {
    dispatch(
      getTrainingParticipantDetailsRequest({
        data: id,
        async callBack(response: any) {
          setParticipantDetails(response);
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

  useEffect(() => {
    getParticipantDetails();
  }, []);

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
            style={styles.container_2}
            contentContainerStyle={styles.bodyContentContainer_1}>
            <View style={{flex: 1}}>
              <RenderProfile participantDetails={participantDetails} />
              <View style={styles.space} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Mail ID'}
                  value_1={participantDetails?.email}
                  label_2={'Gender'}
                  value_2={participantDetails?.gender}
                />

                <RenderDetails
                  label_1={'Mobile Number'}
                  value_1={participantDetails?.participantMobileNumber}
                  label_2={'Participant Type'}
                  value_2={participantDetails?.typesOfParticipant}
                />

                <RenderDetails
                  label_1={'Participant Age'}
                  value_1={participantDetails?.participantAge}
                  label_2={'Participant Status'}
                  value_2={participantDetails?.participantStatus}
                />

                <RenderDetails
                  label_1={'Participant IC Number'}
                  value_1={participantDetails?.participantICNumber}
                  label_2={'Approval Status'}
                  value_2={participantDetails?.status}
                />

                <RenderDetails
                  label_1={'Collection Center'}
                  value_1={participantDetails?.collectionCenter}
                  label_2={'Organisation'}
                  value_2={participantDetails?.organisation}
                />
              </View>
            </View>
          </ScrollView>
          {participandDetails?.attendanceMarked ? null : (
            <View style={styles.btnContainer}>
              <Button
                label="Mark Attendance"
                onPress={() => handleMarkAttendance()}
              />
            </View>
          )}

          {/* mark attendance success modal */}
          <CrazyModal isVisible={isUpdateSuccessModalVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity hitSlop={15} onPress={() => handleClose()}>
                <Close />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <SuccessLarge />
              <Text style={styles.promptContainer}>Success!</Text>
              <Text style={[styles.promptContainer_1, {lineHeight: 35}]}>
                Attendance Has Been Marked Successfully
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

export default Diffusion_AttendanceParticipantDetails;
