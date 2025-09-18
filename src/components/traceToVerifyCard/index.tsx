// core
import React, {useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../themes';
import {styles} from './styles';

// utility
import {getInitials} from '../../utility/common';

// svg
import RightArrow from '../../assets/svg/common/rightArrow.svg';
import Eye from '../../assets/svg/reports/eye.svg';

interface TraceToVerifyCardProps {
  navigation?: any;
  item?: any;
}

const TraceToVerifyCard = ({navigation, item}: TraceToVerifyCardProps) => {
  const {participant, farms} = item;
  const [currentFarmIndex, setCurrentFarmIndex] = useState(0);

  const handleNext = () => {
    if (currentFarmIndex < farms?.length - 1) {
      setCurrentFarmIndex(currentFarmIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentFarmIndex > 0) {
      setCurrentFarmIndex(currentFarmIndex - 1);
    }
  };

  const getDocumentStatus = (status: string) => {
    if (!status) return;
    let label = 'Completed';
    if (status == 'not_completed') {
      label = 'Not Completed';
    } else if (status == 'partially_completed') {
      label = 'Partially Completed';
    }
    let backgroundColor;
    if (status == 'not_completed') {
      backgroundColor = COLORS.red_16;
    } else if (status == 'partially_completed') {
      backgroundColor = COLORS.blue_5;
    } else {
      backgroundColor = COLORS.green_8;
    }

    let textColor;
    if (status == 'not_completed') {
      textColor = COLORS.primary;
    } else if (status == 'partially_completed') {
      textColor = COLORS.blue_4;
    } else {
      textColor = COLORS.green_7;
    }

    return {
      backgroundColor,
      textColor,
      label,
    };
  };

  const farm = farms?.[currentFarmIndex];
  const documentStatus = farm && getDocumentStatus(farm?.documentStatus);

  return (
    <View style={styles.participantsRootContainer}>
      <View style={styles.cardHeaderLeftContainer}>
        {participant?.profileImage ? (
          <FastImage
            source={{
              uri: participant?.profileImage,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
            style={styles.profileImg}
          />
        ) : (
          <View style={styles.letterProfile}>
            <Text style={[FONTS.txtStyleFuturaMedium(15, COLORS.black)]}>
              {getInitials(participant?.participantName)}
            </Text>
          </View>
        )}
        <View style={styles.nameContainer}>
          <Text style={[FONTS.txtStyleFuturaMedium(16, COLORS.black_3)]}>
            {participant?.participantName}
          </Text>
          <Text style={[FONTS.txtStyleFuturaRegular(14, COLORS.gray_6)]}>
            {`Participant ID: ${participant?.id ?? '-'}`}
          </Text>
        </View>
      </View>
      <View style={styles.detailRow}>
        <View style={styles.detailLeftContainer}>
          <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
            {'IC Number'}
          </Text>
          <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
            {participant?.participantICNumber ?? '-'}
          </Text>
        </View>
        <View style={styles.detailRightContainer}>
          <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
            {'Contact Number'}
          </Text>
          <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
            {participant?.participantMobileNumber ?? '-'}
          </Text>
        </View>
      </View>

      {farm && (
        <View>
          <View style={styles.farmHeaderRow}>
            <TouchableOpacity
              hitSlop={15}
              activeOpacity={0.5}
              onPress={handlePrev}
              disabled={currentFarmIndex === 0}
              style={{
                opacity: currentFarmIndex === 0 ? 0.5 : 1,
                transform: [{rotateY: '180deg'}],
              }}>
              <RightArrow height={12} width={12} />
            </TouchableOpacity>

            <Text style={[FONTS.txtStyleFuturaMedium(16, COLORS.primary)]}>
              {farm?.farmNumber}
            </Text>
            <TouchableOpacity
              hitSlop={15}
              activeOpacity={0.5}
              onPress={handleNext}
              disabled={currentFarmIndex === farms?.length - 1}
              style={{
                opacity: currentFarmIndex === farms?.length - 1 ? 0.5 : 1,
              }}>
              <RightArrow height={12} width={12} />
            </TouchableOpacity>
          </View>
          <View style={styles.farmDetailContainer}>
            <View style={styles.detailRow}>
              <View style={styles.nameContainer}>
                <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                  Farm ID
                </Text>
                <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
                  {farm?.farmId ?? '-'}
                </Text>
              </View>
              <View style={styles.nameContainer}>
                <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                  Location
                </Text>
                <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
                  {farms?.location?.cityTown?.name ?? '-'}
                </Text>
              </View>
            </View>
            <View style={styles.detailRow}>
              <View style={styles.nameContainer}>
                <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                  TTP Completeness
                </Text>
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => {
                    navigation.navigate('tv_trace_traceToPlantation', {
                      data: item?.participant,
                    });
                  }}
                  style={styles.statusEyeRow}>
                  <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
                    {farm?.ttpCompletion?.toFixed(2)?.toString() + '%'}
                  </Text>
                  <Eye width={moderateScale(20)} height={moderateScale(20)} />
                </TouchableOpacity>
              </View>
              <View style={styles.nameContainer}>
                <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                  Documentation Status
                </Text>
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => {
                    navigation.navigate('traceToPlantationDocumentDetails', {
                      data: item.participant,
                    });
                  }}
                  style={styles.statusEyeRow}>
                  <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
                    {farm?.documentCompletion + '%'}
                  </Text>
                  <Eye width={moderateScale(20)} height={moderateScale(20)} />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={[styles.nameContainer, {alignSelf: 'flex-start'}]}>
                <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                  Collection Center
                </Text>
                <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
                  {farm?.collectionCenterName ?? '-'}
                </Text>
              </View>
              <View style={[styles.nameContainer]}>
                <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                  Document Status
                </Text>
                {documentStatus && (
                  <View
                    style={[
                      styles.statusContainer,
                      {
                        backgroundColor: documentStatus.backgroundColor,
                      },
                    ]}>
                    <Text
                      style={[
                        FONTS.txtStyleFuturaMedium(
                          14,
                          documentStatus.textColor,
                        ),
                      ]}>
                      {documentStatus.label}
                    </Text>
                  </View>
                )}
              </View>
            </View>
            <View style={styles.detailRow}>
              <View style={[styles.nameContainer]}>
                <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                  Remarks
                </Text>
                <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.primary)]}>
                  {farm?.remarks ?? '-'}
                </Text>
              </View>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default TraceToVerifyCard;
