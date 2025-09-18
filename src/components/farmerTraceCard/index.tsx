// core
import React, {useEffect, useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';

// styles and themes
import {COLORS, FONTS} from '../../themes';
import {styles} from './styles';

// utility
import {formatString, getInitials} from '../../utility/common';

// svg
import ModalClose from '../../assets/svg/modal/close.svg';
import Edit1 from '../../assets/svg/tv/trace/edit_1.svg';

// custom components
import {useAppDispatch} from '../../redux/hooks';
import {getApprovalsParticipantDetailsRequest} from '../../redux/slices/main/fieldOfficer/diffusion/approvalsModuleSlice';
import {updateMpobMspoRequest} from '../../redux/slices/main/fieldOfficer/tv/traceModuleSlice';
import Button from '../button';
import CrazyModal from '../crazyModal';
import InputField from '../inputField';
import IntimationText from '../intimationText';
import {showToast} from '../toastMessage';

interface FarmerTraceCardProps {
  navigation?: any;
  item?: any;
  onPressRightButton?: (item: any) => void;
  onPressMSPO?: (index: number, type: string) => void;
  index: number;
  isTraceToPlantationCard?: boolean;
  type?: string;
  // screen?: string;
}

const FarmerTraceCard = ({
  navigation,
  item,
  onPressRightButton = () => {},
  onPressMSPO,
  index,
  isTraceToPlantationCard = false,
  type = '',
}: FarmerTraceCardProps) => {
  const dispatch = useAppDispatch();

  // participantDetail?.participant?.farmerDetails
  const [showMore, setShowMore] = useState(false);
  const [isMpobModalVisible, setIsMpobModalVisible] = useState(false);
  const [mpob, setMpob] = useState('');
  const [mpobError, setMpobError] = useState('');
  const [isMspoModalVisible, setIsMspoModalVisible] = useState(false);
  const [mspo, setMspo] = useState('');
  const [mspoError, setMspoError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setMpob(item?.mpobCertificationNumber);
    setMspo(item?.mspoCertificationNumber);
    setMpobError('');
    setMspoError('');
  }, []);

  let statusLabel = '';
  if (item?.status == 'not_verified') {
    statusLabel = 'Not Verified';
  } else if (item?.status == 'in_progress') {
    statusLabel = 'In Progress';
  } else {
    statusLabel = 'Verified';
  }

  let backgroundColor;
  if (item?.status == 'not_verified') {
    backgroundColor = COLORS.yellow_7;
  } else if (item?.status == 'in_progress') {
    backgroundColor = COLORS.blue_21;
  } else {
    backgroundColor = COLORS.green_20;
  }

  let textColor;
  if (item?.status == 'not_verified') {
    textColor = COLORS.orange_6;
  } else if (item?.status == 'in_progress') {
    textColor = COLORS.blue_4;
  } else {
    textColor = COLORS.green_7;
  }

  const statusBackgroundColor = {
    backgroundColor,
    textColor,
    label: statusLabel,
  };

  const footRightBottonColor = {
    borderColor:
      item?.status == 'not_verified' ? COLORS.blue_4 : COLORS.green_7,
    buttonLabel:
      item?.status == 'not_verified' ? 'Start verification' : 'Verify',
  };
  const getTraceFarmerDetailsById = (id: number, screenRoute: string) => {
    setIsLoading(true);
    dispatch(
      getApprovalsParticipantDetailsRequest({
        data: id,
        async callBack(response: any) {
          setIsLoading(false);
          if (response?.id) {
            navigation.navigate(screenRoute, {
              data: response,
            });
          }
        },
        async errCallBack(response: any) {
          setIsLoading(false);
          console.log('errr');
        },
      }),
    );
  };

  const onPressVerification = (item: any) => {
    if (mpob && mspo) {
      onPressRightButton(item);
    } else if (!mpob) {
      setShowMore(true);
      showToast('error', 'Please enter MPOB', '');
    } else if (!mspo) {
      setShowMore(true);
      showToast('error', 'Please enter MSPO', '');
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.5}
      onPress={() => {
        if (item?.status != 'not_verified') {
          navigation.navigate('tv_participantDetails_fieldOfficer', {
            data: item.participant,
            type: type,
          });
        }
      }}
      style={styles.participantsRootContainer}>
      <View style={styles.cardHeaderContainer}>
        <View style={styles.cardHeaderLeftContainer}>
          {item?.profileImage ? (
            <FastImage
              source={{
                uri: item?.profileImage,
                priority: FastImage.priority.high,
                cache: FastImage.cacheControl.immutable,
              }}
              style={styles.profileImg}
            />
          ) : (
            <View style={styles.letterProfile}>
              <Text style={[FONTS.txtStyleFuturaMedium(15, COLORS.black)]}>
                {getInitials(item?.participant?.participantName)}
              </Text>
            </View>
          )}
          <View style={styles.nameContainer}>
            <Text style={[FONTS.txtStyleFuturaMedium(16, COLORS.black_3)]}>
              {item?.participant?.participantName}
            </Text>
            <Text style={[FONTS.txtStyleFuturaRegular(14, COLORS.gray_6)]}>
              {`IC: ${item?.participant?.participantICNumber}`}
            </Text>
          </View>
        </View>
        {!isTraceToPlantationCard && (
          <View
            style={[
              styles.statusContainer,
              {backgroundColor: statusBackgroundColor.backgroundColor},
            ]}>
            <Text
              style={[
                FONTS.txtStyleFuturaMedium(14, statusBackgroundColor.textColor),
              ]}>
              {statusBackgroundColor.label}
            </Text>
          </View>
        )}
      </View>
      {showMore && (
        <>
          <Details
            label1={'Participant ID'}
            value1={item?.participant?.id}
            label2={'MPOB'}
            // value2={item?.MPOBNumber ? item?.MPOBNumber : 'Enter MPOB'}
            value2={mpob}
            label2Function={() => {
              if (item?.status == 'not_verified') {
                setIsMpobModalVisible(true);
              }
            }}

            // label2Function={() => {
            //   onPressMSPO(index, 'MPOB');
            // }}
          />
          <Details
            label1={'Collection Centre'}
            value1={item?.participant?.collectionCenter}
            label2={'MSPO'}
            value2={mspo}
            label2Function={() => {
              if (item?.status == 'not_verified') {
                setIsMspoModalVisible(true);
              }
            }}

            // value2={item?.MSPOPNumber ? item?.MSPOPNumber : 'Enter MSPO'}

            // label2Function={() => {
            //   onPressMSPO(index, 'MSPO');
            // }}
          />
          <Details
            label1={'Contact'}
            value1={item?.participant?.participantMobileNumber}
            label2={'Current Role'}
            value2={formatString(item?.participant?.typesOfParticipant)}
          />

          <CrazyModal isVisible={isMpobModalVisible}>
            <View style={styles.filterHeader}>
              <Text
                style={[
                  FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
                ]}></Text>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setIsMpobModalVisible(false);
                  setMpobError('');
                  setMpob(item?.mpobCertificationNumber);
                }}>
                <ModalClose />
              </TouchableOpacity>
            </View>
            <View style={styles.headerHR} />
            <View style={styles.space}>
              <InputField
                label="Enter MPOB Certification Number"
                placeholder="Please enter"
                placeholderTextColor={COLORS.gray_1}
                value={mpob}
                maxLength={20}
                keyboardType="default"
                onChange={value => {
                  setMpob(value);
                  setMpobError('');
                }}
              />
              {!!mpobError && (
                <IntimationText type="error" message={mpobError} />
              )}
            </View>
            <Button
              buttonStyle={styles.searchButton}
              label="Submit"
              onPress={() => {
                if (mpob) {
                  dispatch(
                    updateMpobMspoRequest({
                      data: {
                        id: item?.id,
                        bodyData: {
                          mpob: mpob,
                        },
                      },
                      async callBack(response: any) {
                        setIsMpobModalVisible(false);
                      },
                      async errCallBack(error: any) {
                        console.error('Error fetching modules:', error);
                      },
                    }),
                  );
                } else {
                  setMpobError('Please enter the value');
                }
              }}
            />
          </CrazyModal>

          <CrazyModal isVisible={isMspoModalVisible}>
            <View style={styles.filterHeader}>
              <Text
                style={[
                  FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
                ]}></Text>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setIsMspoModalVisible(false);
                  setMspoError('');
                  setMspo(item?.mspoCertificationNumber);
                }}>
                <ModalClose />
              </TouchableOpacity>
            </View>
            <View style={styles.headerHR} />
            <View style={styles.space}>
              <InputField
                label="Enter MSPO Certification Number"
                placeholder="Please enter"
                placeholderTextColor={COLORS.gray_1}
                value={mspo}
                maxLength={20}
                keyboardType="default"
                onChange={value => {
                  setMspo(value);
                  setMspoError('');
                }}
              />
            </View>
            {!!mspoError && <IntimationText type="error" message={mspoError} />}
            <Button
              buttonStyle={styles.searchButton}
              label="Submit"
              onPress={() => {
                if (mspo) {
                  dispatch(
                    updateMpobMspoRequest({
                      data: {
                        id: item?.id,
                        bodyData: {
                          mspo: mspo,
                        },
                      },
                      async callBack(response: any) {
                        setIsMspoModalVisible(false);
                      },
                      async errCallBack(error: any) {
                        console.error('Error fetching modules:', error);
                      },
                    }),
                  );
                } else {
                  setMspoError('Please enter the value');
                }
              }}
            />
          </CrazyModal>
        </>
      )}

      <View style={styles.cardFooterContainer}>
        <TouchableOpacity
          onPress={() => {
            setShowMore(!showMore);
          }}>
          <Text
            style={[
              FONTS.txtStyleFuturaMedium(14, COLORS.blue_4),
              {textDecorationLine: 'underline'},
            ]}>
            {showMore ? 'Show Less' : 'Show More'}
          </Text>
        </TouchableOpacity>
        {!isTraceToPlantationCard && item?.status !== 'verified' && (
          <TouchableOpacity
            onPress={() => {
              onPressVerification(item);
            }}
            style={[
              styles.statusUpdateButton,
              {borderColor: footRightBottonColor.borderColor},
            ]}>
            <Text
              style={[
                FONTS.txtStyleFuturaMedium(
                  14,
                  footRightBottonColor.borderColor,
                ),
              ]}>
              {footRightBottonColor.buttonLabel}
            </Text>
          </TouchableOpacity>
        )}
      </View>
      {isTraceToPlantationCard && (
        <View style={styles.cardFooterContainer}>
          <Button
            disabled={isLoading}
            label="Data of TTP"
            type="outlined"
            buttonStyle={styles.traceToPlantationButtonFooter}
            onPress={() => {
              navigation.navigate('tv_trace_traceToPlantation', {
                data: item?.participant,
              });
            }}
          />
          <Button
            disabled={isLoading}
            label="Document"
            type="outlined"
            buttonStyle={styles.traceToPlantationButtonFooter}
            onPress={() => {
              getTraceFarmerDetailsById(
                item?.participant?.id,
                'traceToPlantationDocumentDetails',
              );
            }}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};
const Details = ({
  label1,
  label2,
  value1,
  value2,
  label2Function,
}: {
  label1: string;
  label2?: string;
  value1: string;
  value2?: string;
  label2Function?: any;
}) => {
  return (
    <View style={styles.cardFooterContainer}>
      <View style={styles.detailLeftContainer}>
        <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
          {label1}
        </Text>
        <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
          {value1 ?? '-'}
        </Text>
      </View>
      {label2 && (
        <View style={styles.detailRightContainer}>
          <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
            {label2}
          </Text>
          {label2Function ? (
            <TouchableOpacity
              onPress={() => {
                label2Function();
              }}
              style={styles.detailsRightButton}>
              <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.primary)]}>
                {value2 ?? '-'}
              </Text>
              <Edit1 />
            </TouchableOpacity>
          ) : (
            <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
              {value2 ?? '-'}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};
export default FarmerTraceCard;
