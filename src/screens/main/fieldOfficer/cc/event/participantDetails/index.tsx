// core
import React, {useCallback, useMemo, useState} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {
  CC_EventParticipantsDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// redux
import {
  ccmarkAttendanceRequest,
  getCCParticipantDetailsRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/cc/eventModuleSlice';

// svg icons
import Close from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import CloseLarge from '../../../../../../assets/svg/training/dashboard/closeLarge.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {NavigationHeader} from '../../../../../../components/header';
import {useAppDispatch} from '../../../../../../redux/hooks';
import CrazyModal from '../../../../../../components/crazyModal';
import {showToast} from '../../../../../../components/toastMessage';

const RenderProfile = ({participantDetails}: {participantDetails: any}) => {
  return (
    <View style={styles.profileContainer}>
      <View style={styles.profileInnerContainer}>
        {participantDetails?.matchedParticipant?.profileImage ? (
          <FastImage
            source={{
              uri: participantDetails?.matchedParticipant?.profileImage,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
            style={styles.farmerImage}
          />
        ) : (
          <View style={[styles.farmerImage, styles.letterStyle]}>
            <Text style={styles.letterTxt}>
              {getInitials(
                participantDetails?.matchedParticipant?.participantName,
              )}
            </Text>
          </View>
        )}
        <View style={{gap: 5, flex: 1}}>
          <Text style={styles.farmerName}>
            {formatString(
              participantDetails?.matchedParticipant?.participantName,
            )}
          </Text>

          <Text style={styles.farmerId}>{`Participant ID#${
            participantDetails?.matchedParticipant?.id ?? '-'
          }`}</Text>
        </View>
        <View style={{gap: 8, alignItems: 'flex-end'}}>
          {participantDetails?.matchedParticipant?.eventParticipationMode && (
            <View
              style={[
                styles.statusContainer,
                {
                  backgroundColor: COLORS.red_8,
                },
              ]}>
              <Text style={FONTS.txtStyleFuturaSemiBold(10, COLORS.primary)}>
                {formatString(
                  participantDetails?.matchedParticipant
                    ?.eventParticipationMode,
                )}
              </Text>
            </View>
          )}
          {participantDetails?.ccParticipant?.ccattendance[0]
            ?.attendanceMarked && (
            <View
              style={[
                styles.statusContainer,
                {
                  backgroundColor: COLORS.green_8,
                  borderRadius: 3,
                },
              ]}>
              <Text style={FONTS.txtStyleFuturaMedium(12, COLORS.green_7)}>
                Attended
              </Text>
            </View>
          )}
        </View>
      </View>
      <View style={styles.hr} />

      <View style={styles.progressContainer}>
        <View style={styles.progressTopContainer}>
          <Text style={styles.phaseStyle}>
            Phase: Certification & Compliance
          </Text>
          <Text style={styles.percentageStyle}>
            {participantDetails?.ccCompletionPercentage ?? '0'}%
          </Text>
        </View>
        <View style={{marginRight: moderateScale(10)}}>
          <Text style={styles.phaseStyle}>LI</Text>
        </View>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={styles.grayBarContainer}>
          <View
            style={[
              {
                width: `${participantDetails?.ccCompletionPercentage ?? '0'}%`,
              },
              styles.greenBarContainer,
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
                styles.greenBarContainer,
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
    <View style={styles.infoContainer_2}>
      {/* left part */}
      {label_1 && (
        <View style={styles.infoContainer_3}>
          <View style={styles.infoContainer_4}>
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
        <View style={styles.infoContainer_3}>
          <View style={styles.infoContainer_4}>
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

const CC_EventParticipantsDetails: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_EventParticipantsDetailsRouteProp>();
  const id = route?.params?.data?.id;
  const eventId = route?.params?.data?.ccevent?.ccEventId;

  const [participantDetails, setParticipantDetails] = useState<any>(null);
  const [isRevokePromptVisible, setIsRevokePromptVisible] = useState(false);
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);

  const getParticipantDetails = () => {
    dispatch(
      getCCParticipantDetailsRequest({
        data: {
          id: id,
          eventId: route?.params?.data?.ccevent?.id,
        },
        async callBack(response: any) {
          setParticipantDetails(response);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const handleRevoke = () => {
    const payload = {
      eventId: eventId,
      updateAttendanceMarkParticipantDto: [
        {
          mobileNumber: participantDetails?.user?.mobile,
          attendanceMarked: false,
        },
      ],
    };
    dispatch(
      ccmarkAttendanceRequest({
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

  const buttonLabel = useMemo(() => {
    let buttonLabel = 'Mark Attendance';
    if (participantDetails?.ccParticipant?.ccattendance[0]?.attendanceMarked) {
      buttonLabel = 'Revoke Attendance';
    }

    return buttonLabel;
  }, [participantDetails]);

  const handleAttendance = useCallback(() => {
    if (participantDetails?.ccParticipant?.ccattendance[0]?.attendanceMarked) {
      setIsRevokePromptVisible(true);
    } else {
      navigation.navigate('cc_eventESign_fieldOfficer', {
        data: participantDetails,
        ccEventId: eventId,
      });
    }
  }, [participantDetails]);

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };

  useFocusEffect(
    useCallback(() => {
      getParticipantDetails();
    }, []),
  );

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Participant" navigation={navigation} />
      }
      bodyChildren={
        <View style={styles.flex1}>
          <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contentContainer}>
            <View style={styles.flex1}>
              <RenderProfile participantDetails={participantDetails} />
              <View style={styles.space} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Mail ID'}
                  value_1={participantDetails?.user.email}
                  label_2={'Gender'}
                  value_2={participantDetails?.matchedParticipant?.gender}
                />

                <RenderDetails
                  label_1={'Contact Number'}
                  value_1={
                    participantDetails?.matchedParticipant
                      ?.participantMobileNumber
                  }
                  label_2={'Participant Type'}
                  value_2={
                    participantDetails?.matchedParticipant?.typesOfParticipant
                  }
                />

                <RenderDetails
                  label_1={'Participant Age'}
                  value_1={
                    participantDetails?.matchedParticipant?.participantAge
                  }
                  label_2={'Participant Status'}
                  value_2={
                    participantDetails?.matchedParticipant?.participantStatus
                  }
                />

                <RenderDetails
                  label_1={'Participant IC Number'}
                  value_1={
                    participantDetails?.matchedParticipant?.participantICNumber
                  }
                  label_2={'Approval Status'}
                  value_2={participantDetails?.ccParticipant?.status}
                />

                <RenderDetails
                  label_1={'Collection Center'}
                  value_1={
                    participantDetails?.matchedParticipant?.collectionCenter
                  }
                  label_2={'Organisation'}
                  value_2={participantDetails?.matchedParticipant?.organisation}
                />
              </View>
            </View>
          </ScrollView>
          {participantDetails?.is_lessonCompleted && (
            <View style={styles.buttonContainer}>
              <Button label={buttonLabel} onPress={() => handleAttendance()} />
            </View>
          )}

          <CrazyModal isVisible={isRevokePromptVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setIsRevokePromptVisible(false);
                }}>
                <Close />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <CloseLarge />
              <Text style={styles.promptContainer}>
                Are you sure you want to revoke the attendance?
              </Text>
              <View style={styles.modalFooter}>
                <Button
                  type="outlined"
                  label={'No'}
                  onPress={() => {
                    setIsRevokePromptVisible(false);
                  }}
                  buttonStyle={styles.modalFooterBtn}
                />
                <Button
                  label={'Yes'}
                  onPress={() => {
                    setIsRevokePromptVisible(false);
                    handleRevoke();
                  }}
                  buttonStyle={styles.modalFooterBtn}
                />
              </View>
            </View>
          </CrazyModal>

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
                Attendance revoked successfully!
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

export default CC_EventParticipantsDetails;
