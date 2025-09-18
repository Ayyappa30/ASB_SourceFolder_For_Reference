// core
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  ActivityIndicator,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import {useDispatch} from 'react-redux';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';
import {styles} from './styles';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  NavigationProp,
  TV_ParticipantDetailsRouteProp,
} from '../../../../../routes';

// svg
import Call from '../../../../../assets/svg/tv/trace/call.svg';

// custom components
import BaseContainer from '../../../../../components/baseContainer';
import Button from '../../../../../components/button';
import CrazyModal from '../../../../../components/crazyModal';
import {NavigationHeader} from '../../../../../components/header';
import {showToast} from '../../../../../components/toastMessage';
import {formatString, getInitials} from '../../../../../utility/common';

// redux
import {getApprovalsParticipantDetailsRequest} from '../../../../../redux/slices/main/fieldOfficer/diffusion/approvalsModuleSlice';
import {verifyTraceRequest} from '../../../../../redux/slices/main/fieldOfficer/tv/traceModuleSlice';
type RenderProfileProps = {
  participantDetails: any;
  isTV?: boolean;
  OnpressCall?: () => void;
};

const RenderProfile: React.FC<RenderProfileProps> = ({
  participantDetails,
  isTV,
  OnpressCall,
}) => {
  return (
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
        <View style={styles.letterProfile}>
          <Text style={[FONTS.txtStyleFuturaMedium(15, COLORS.black)]}>
            {getInitials(participantDetails?.participantName)}
          </Text>
        </View>
        <View style={{gap: 5, flex: 1}}>
          <Text style={styles.farmerName}>
            {participantDetails?.participantName ?? '-'}
          </Text>

          <Text style={styles.farmerId}>
            {`Participant ID#${participantDetails?.farmerID ?? ' -'}`}
          </Text>
        </View>
        {participantDetails?.participantMobileNumber ? (
          <TouchableOpacity onPress={OnpressCall}>
            <Call />
          </TouchableOpacity>
        ) : null}
      </View>
      <View style={styles.hr} />

      <View style={styles.progressContainer}>
        <View style={[styles.progressTopContainer, isTV && {flex: 0.92}]}>
          <Text style={styles.phaseStyle}>
            Phase: Tracebility & verification
          </Text>
          <Text style={styles.percentageStyle}>
            {Math.round(participantDetails?.TVProgress)}%
          </Text>
        </View>
        <View>
          <Text style={styles.phaseStyle}>C&C</Text>
        </View>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={styles.grayBarContainer}>
          <View
            style={[
              {
                width: participantDetails?.TVProgress
                  ? `${participantDetails?.TVProgress}%`
                  : '0%',
              },
              styles.blueBarContainer,
            ]}
          />
        </View>
        <View style={{flex: isTV ? 0.2 : 0.1}}>
          <View style={styles.grayBarContainer}>
            <View
              style={[
                {
                  width: '0%',
                  // participantDetails?.TVProgress
                  //   ? `${participantDetails?.TVProgress}%`
                  //   : '0%',
                },
                styles.blueBarContainer,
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
      <View style={styles.infoContainer_2}>
        <View style={styles.infoContainer_3}>
          <Text style={styles.labelStyle}>{label_1}</Text>
          <Text style={styles.valueStyle}>{value_1}</Text>
        </View>
      </View>
      {/* right part */}
      <View style={styles.infoContainer_2}>
        <View style={styles.infoContainer_3}>
          <Text style={styles.labelStyle}>{label_2}</Text>
          <Text style={styles.valueStyle}>{value_2}</Text>
        </View>
      </View>
    </View>
  );
};

const TV_ParticipantDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<TV_ParticipantDetailsRouteProp>();
  const participantDetail = route?.params?.data;
  const isTV = route?.params?.type === 'TV';
  const dispatch = useDispatch();

  // state
  const [buttonStatus] = useState(0);
  const [isVerifyModalVisible, setIsVerifyModalVisible] = useState(false);
  const [participantDetails, setParticipantDetails] = useState(
    participantDetail?.id ? {...participantDetail} : {},
  );
  const [isLoading, setIsLoading] = useState(true);
  const [participantStatus, setParticipantStatus] = useState('');

  // To get trace farmer details
  const getTraceFarmerDetailsById = (id: number) => {
    setIsLoading(true);
    dispatch(
      getApprovalsParticipantDetailsRequest({
        data: id,
        async callBack(response: any) {
          if (response?.id) {
            setParticipantDetails(response);
          }
          setIsLoading(false);
          setParticipantStatus(response?.awaitingToTrace?.status ?? '');
        },
        async errCallBack(response: any) {
          setIsLoading(false);
          console.log('errr');
        },
      }),
    );
  };

  useEffect(() => {
    getTraceFarmerDetailsById(participantDetail?.id);
  }, []);

  const OnpressCall = () => {
    const phoneNumber = `tel:${participantDetails?.participantMobileNumber}`;
    Linking.openURL(phoneNumber);
  };

  const buttonLabel = useMemo(() => {
    let buttonLabel = 'Start Verification';
    let borderColor;

    if (participantStatus == 'not_verified') {
      borderColor = COLORS.primary;
    } else if (participantStatus == 'in_progress') {
      buttonLabel = 'Verify';
      borderColor = COLORS.green_7;
    } else {
      buttonLabel = 'Upload Document';
      borderColor = COLORS.green_7;
    }

    return {buttonLabel, borderColor};
  }, [participantDetails]);

  const verifyTrace = (item: any, status: string) => {
    dispatch(
      verifyTraceRequest({
        data: {
          status: status,
        },
        id: item?.id,
        async callBack(response: any) {
          getTraceFarmerDetailsById(participantDetail?.id);
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    ).finally(() => {
      setIsVerifyModalVisible(false);
    });
  };

  const onPressRightButton = useCallback(() => {
    if (participantStatus == 'not_verified') {
      verifyTrace(participantDetails?.awaitingToTrace, 'in_progress');
    } else if (participantStatus == 'in_progress') {
      setIsVerifyModalVisible(true);
    } else {
      navigation.navigate('traceToPlantationDocumentDetails', {
        data: participantDetails,
      });
    }
  }, [participantDetails, participantStatus]);

  const verifyParticipant = () => {
    setIsVerifyModalVisible(false);
    verifyTrace(participantDetails?.awaitingToTrace, 'verified');
  };

  const onPressLeftButton = useCallback(() => {
    if (participantStatus == 'verified') {
      navigation.navigate('tv_trace_traceToPlantation', {
        data: participantDetails,
      });
    } else {
      navigation.goBack();
    }
  }, [buttonStatus, route, participantDetails]);

  const handleCancel = () => {
    setIsVerifyModalVisible(false);
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={participantDetails?.participantName ?? ''}
          navigation={navigation}
        />
      }
      bodyChildren={
        <>
          {isLoading ? (
            <ActivityIndicator
              style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}
              size="small"
              color={COLORS.primary}
            />
          ) : (
            <View style={{flex: 1}}>
              <ScrollView
                style={styles.container_2}
                contentContainerStyle={styles.bodyContentContainer_1}>
                <View style={{flex: 1}}>
                  <RenderProfile
                    participantDetails={participantDetails}
                    isTV={isTV}
                    OnpressCall={OnpressCall}
                  />
                  <View style={styles.space} />
                  <View style={styles.infoContainer}>
                    <View
                      style={[
                        styles.infoContainer_5,
                        buttonStatus == 2 && {
                          marginBottom: 0,
                          borderBottomWidth: 0,
                        },
                      ]}>
                      <RenderDetails
                        label_1={'Mail ID'}
                        value_1={participantDetails?.email ?? '-'}
                        label_2={'Gender'}
                        value_2={
                          formatString(participantDetails?.gender) ?? '-'
                        }
                      />

                      <RenderDetails
                        label_1={'Contact Number'}
                        value_1={
                          participantDetails?.participantMobileNumber ?? '-'
                        }
                        label_2={'Participant Type'}
                        value_2={
                          formatString(
                            participantDetails?.typesOfParticipant,
                          ) ?? '-'
                        }
                      />

                      <RenderDetails
                        label_1={'Participant Age'}
                        value_1={participantDetails?.participantAge ?? '-'}
                        label_2={'Participant Status'}
                        value_2={
                          formatString(participantDetails?.participantStatus) ||
                          '-'
                        }
                      />

                      <RenderDetails
                        label_1={'Participant IC Number'}
                        value_1={participantDetails?.participantICNumber ?? '-'}
                        label_2={'Organisation'}
                        value_2={
                          formatString(participantDetails?.organisation) ?? '-'
                        }
                      />
                      <RenderDetails
                        label_1={'Collection Center'}
                        value_1={participantDetails?.collectionCenter ?? '-'}
                      />
                    </View>
                  </View>
                </View>
              </ScrollView>
              <View style={styles.btnContainer}>
                {participantStatus ? (
                  <>
                    <Button
                      label={
                        participantStatus == 'verified'
                          ? 'Fill TTP Data'
                          : 'Back Home'
                      }
                      type="outlined"
                      buttonStyle={[
                        {width: '48%'},
                        participantStatus == 'verified' &&
                          styles.buttonStatus_2,
                      ]}
                      onPress={() => {
                        onPressLeftButton();
                      }}
                      {...(participantStatus == 'verified' && {
                        labelStyle: {
                          color: COLORS.primary,
                        },
                      })}
                    />
                    <Button
                      label={buttonLabel.buttonLabel}
                      buttonStyle={[
                        {
                          width: '48%',
                          backgroundColor: buttonLabel.borderColor,
                        },
                        participantStatus == 'verified' &&
                          styles.buttonStatus_2,
                      ]}
                      {...(participantStatus == 'verified' && {
                        labelStyle: {
                          color: COLORS.primary,
                        },
                      })}
                      onPress={() => {
                        onPressRightButton();
                      }}
                    />
                  </>
                ) : null}
              </View>

              {/* verify participant modal */}
              <CrazyModal isVisible={isVerifyModalVisible}>
                <View style={styles.header}>
                  <Text
                    style={[FONTS.txtStyleFuturaSemiBold(22, COLORS.black)]}>
                    Verify Participant?
                  </Text>
                  <Text
                    style={[
                      FONTS.txtStyleFuturaMedium(18, COLORS.black),
                      {
                        lineHeight: 30,
                        marginTop: moderateScale(15),
                        textAlign: 'center',
                      },
                    ]}>
                    Are you sure you want to
                    <Text
                      style={{
                        color: COLORS.green_7,
                      }}>
                      {' Verify '}
                    </Text>
                    this Participant
                  </Text>
                </View>
                <View style={styles.buttonContainer}>
                  <Button
                    label="No"
                    type="outlined"
                    buttonStyle={{width: '48%'}}
                    onPress={() => handleCancel()}
                  />
                  <Button
                    label="Yes"
                    buttonStyle={{
                      width: '48%',
                      backgroundColor: COLORS.green_7,
                    }}
                    onPress={() => {
                      verifyParticipant();
                    }}
                  />
                </View>
              </CrazyModal>
            </View>
          )}
        </>
      }
    />
  );
};

export default TV_ParticipantDetails;
