// core
import React, {useRef, useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import SignatureCanvas from 'react-native-signature-canvas';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {CC_EventESignRouteProp, NavigationProp} from '../../../../../../routes';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {ccmarkAttendanceRequest} from '../../../../../../redux/slices/main/fieldOfficer/cc/eventModuleSlice';

// svg icons
import Close from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {NavigationHeader} from '../../../../../../components/header';
import {showToast} from '../../../../../../components/toastMessage';
import CrazyModal from '../../../../../../components/crazyModal';

const RenderProfile = ({participantDetails}: {participantDetails: any}) => {
  return (
    <View style={styles.profileContainer}>
      <View style={styles.profileInnerContainer}>
        {participantDetails?.profileImageUrl ? (
          <FastImage
            source={{
              uri: participantDetails?.profileImageUrl,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
            style={styles.farmerImage}
          />
        ) : (
          <View style={[styles.farmerImage, styles.letterStyle]}>
            <Text style={styles.letterTxt}>
              {getInitials(participantDetails?.user?.name)}
            </Text>
          </View>
        )}
        <View style={{gap: 5, flex: 1}}>
          <Text style={styles.farmerName}>
            {formatString(participantDetails?.user?.name)}
          </Text>

          <Text style={styles.farmerId}>{`Participant ID#${
            participantDetails?.id ?? '-'
          }`}</Text>
        </View>
        {participantDetails?.eventParticipationMode && (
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
        )}
      </View>
      <View style={styles.hr} />

      <View style={styles.progressContainer}>
        <View style={styles.progressTopContainer}>
          <Text style={styles.phaseStyle}>
            Phase: Certification & Compliance
          </Text>
          <Text style={styles.percentageStyle}>
            {participantDetails?.diffusionCompletionPercentage ?? '0'}%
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
                width: `${
                  participantDetails?.diffusionCompletionPercentage ?? '0'
                }%`,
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

const CC_EventESign: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_EventESignRouteProp>();
  const participantDetails = route?.params?.data;
  const ccEventId = route?.params?.ccEventId;

  // state
  const [signature, setSignature] = useState<string | null>(null);
  const [hasSigned, setHasSigned] = useState(false);
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);

  // ref
  const ref = useRef<any>(null);

  const handleBegin = () => {
    setHasSigned(true);
  };

  const handleClear = () => {
    if (ref.current) {
      ref.current.clearSignature();
      setSignature(null);
      setHasSigned(false);
    }
  };

  const handleApprove = () => {
    if (ref.current) {
      ref.current?.readSignature();
    }
  };

  const handleSignature = (sig: string) => {
    setSignature(sig);
    console.log('Signature captured', signature);

    const payload = {
      eventId: ccEventId,
      updateAttendanceMarkParticipantDto: [
        {
          mobileNumber: participantDetails?.user?.mobile,
          attendanceMarked: true,
          eSign: sig,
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

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={<NavigationHeader title="E-Sign" navigation={navigation} />}
      bodyChildren={
        <View style={styles.flex1}>
          {/* <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contentContainer}> */}
          <View style={styles.container}>
            <RenderProfile participantDetails={participantDetails} />
            <View style={styles.space} />
            <SignatureCanvas
              ref={ref}
              onOK={handleSignature}
              onBegin={handleBegin}
              webStyle={`
                  .m-signature-pad {
                    border-radius: 10px;
                    background-color: #fff;
                  }
                  .m-signature-pad--body {
                    background-color: white;
                  }
                  .m-signature-pad--footer {
                    display: none;
                  }
                `}
            />
          </View>
          {/* </ScrollView> */}
          <View style={styles.buttonContainer_1}>
            <Button
              label="Clear"
              type="outlined"
              onPress={() => handleClear()}
            />
            <Button
              label="Approve"
              disabled={!hasSigned}
              onPress={() => handleApprove()}
            />
          </View>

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
                Attendance marked successfully!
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

export default CC_EventESign;
