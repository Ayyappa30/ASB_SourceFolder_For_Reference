// core
import moment from 'moment';
import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {styles} from './styles';

// utility
import {formatString, getInitials} from '../../utility/common';

// svg icons
import CheckBox from '../../assets/svg/approvals/checkbox.svg';
import UnCheckBox from '../../assets/svg/approvals/uncheckbox.svg';
import {COLORS, FONTS} from '../../themes';

interface FarmerCardProps {
  item: any;
  selectedItems?: string[];
  toggleSelection?: (id: string) => void;
  checkBox?: boolean;
  navigationTo?: () => void;
  showRightTile?: React.ReactNode;
  identifier?: React.ReactNode;
  customListContainerStyle?: object;
  share?: boolean;
  type?: string;
  participandDetails?: any;
}

interface ParticipantsApprovalCardProps {
  item: any;
  navigationTo?: () => void;
  customListContainerStyle?: object;
}

const FarmerCard: React.FC<FarmerCardProps> = ({
  item,
  selectedItems,
  toggleSelection,
  checkBox = false,
  navigationTo,
  showRightTile,
  identifier,
  customListContainerStyle,
  share = false,
  type = '',
  participandDetails = {},
}) => {
  const isShare = share;
  const isChecked = selectedItems?.includes(item?.id);
  const checkBoxDisabled =
    type === 'Attendance' && participandDetails?.attendanceMarked;
  let statusText = typeof item?.status == 'string' ? item?.status : '';
  statusText = statusText?.replace(/_/g, ' ');
  const getColorTextColorforStatus = (status: string) => {
    switch (status) {
      case 'approved_to_attend':
        return COLORS.green_6;
      case 'invite_sent':
        return COLORS.orange_6;
      case 'registered':
        return COLORS.orange_11;
      case 'in_event_survey':
        return COLORS.blue_19;
      case 'in_event_training':
        return COLORS.yellow_2;
      case 'event_completed':
        return COLORS.yellow_4;
      case 'training_approved':
        return COLORS.green_9;
      case 'training_rejected':
        return COLORS.red_12;
      default:
        return COLORS.primary;
    }
  };
  return (
    <TouchableOpacity
      style={[styles.listContainer, customListContainerStyle]}
      activeOpacity={0.5}
      onPress={() => {
        if (isShare) {
          toggleSelection && toggleSelection(item?.id);
        } else {
          navigationTo && navigationTo();
        }
      }}>
      <View style={styles.listContainer_1}>
        {checkBox && (
          <TouchableOpacity
            hitSlop={15}
            activeOpacity={0.5}
            style={[styles.checkboxStyle, checkBoxDisabled && {opacity: 0.3}]}
            disabled={checkBoxDisabled}
            onPress={() => {
              toggleSelection && toggleSelection(item?.id);
            }}>
            {isChecked || checkBoxDisabled ? <CheckBox /> : <UnCheckBox />}
          </TouchableOpacity>
        )}
        {item?.profileImageUrl ? (
          <FastImage
            source={{
              uri: item?.profileImageUrl,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
            style={styles.profileImg}
          />
        ) : (
          <View style={[styles.profileImg, styles.letterStyle]}>
            <Text style={styles.letterTxt}>
              {getInitials(item?.participantName)}
            </Text>
          </View>
        )}
        <View style={styles.farmerDetailsContainer}>
          <Text numberOfLines={1} style={styles.farmerName}>
            {formatString(item?.participantName)?.trim() ||
              formatString(item?.eventName)?.trim() ||
              item?.name?.trim()}
            {}
          </Text>
          {item?.participantICNumber ? (
            <Text numberOfLines={1} style={styles.farmerId}>
              {`IC NO: ${item?.participantICNumber}`}
            </Text>
          ) : (
            (item?.eventId || item?.farmerId) && (
              <Text numberOfLines={1} style={styles.farmerId}>
                {item?.eventId ?? item?.farmerId}
              </Text>
            )
          )}
          {statusText && (
            <View style={[styles.participantCardStatusText]}>
              <Text
                style={[
                  FONTS.txtStyleFuturaMedium(
                    12,
                    getColorTextColorforStatus(item?.status),
                  ),
                  {textTransform: 'capitalize'},
                ]}>
                {statusText}
              </Text>
            </View>
          )}
          {item.participantID &&(
             <Text numberOfLines={1} style={styles.farmerId}>
              {`Participant ID: ${item.participantID}`}
            </Text>
          )}
          {identifier}
        </View>

        {!!showRightTile && showRightTile}
      </View>
      {(item?.actionTakenBy || item?.reason || item?.progress) && (
        <View style={styles.space}>
          {item?.progress && (
            <View style={styles.grayBarContainer}>
              <View
                style={[
                  {
                    width: `${item?.progress}%`,
                  },
                  styles.blueBarContainer,
                ]}
              />
            </View>
          )}
          {(item?.status == 'approved_to_attend' ||
            item?.status == 'rejected_to_attend' ||
            item?.status == 'training_approved' ||
            item?.status == 'training_rejected') && (
            <View
              style={[
                styles.approveContainer,
                {marginLeft: checkBox ? moderateScale(30) : moderateScale(0)},
              ]}>
              <Text
                numberOfLines={1}
                style={[styles.approveTxt, {maxWidth: '62%'}]}>
                {`${
                  item?.status == 'approved_to_attend' ||
                  item?.status == 'training_approved'
                    ? 'Approved'
                    : 'Rejected'
                } By: ${item?.actionTakenBy}`}
              </Text>
              <Text style={styles.approveTxt}>
                {moment(item?.actionTakenOn).format('DD-MM-YYYY')}
              </Text>
            </View>
          )}
          {item?.reason && (
            <View
              style={{
                marginLeft: checkBox ? moderateScale(30) : moderateScale(0),
              }}>
              <Text numberOfLines={1} style={styles.reason}>
                {`Reason: ${item?.reason}`}
              </Text>
            </View>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};
type LabelValueProps = {
  label: string;
  value: any;
};
const LabelValue: React.FC<LabelValueProps> = ({label, value}) => (
  <View style={{flexDirection: 'row', alignItems: 'center'}}>
    <Text style={styles.scoresLabelTexts}>{label}:</Text>
    <Text style={styles.scoresValueTexts}>{value ?? '-'}</Text>
  </View>
);
export const ParticipantsApprovalCard: React.FC<
  ParticipantsApprovalCardProps
> = ({item, navigationTo, customListContainerStyle}) => {
  const {
    actionTakenBy,
    documentCompletion,
    progressCompletion,
    actionTakenOn,
    reason,
    status,
    participant,
  } = item ?? {};

  return (
    <TouchableOpacity
      style={[styles.participantsListContainer, customListContainerStyle]}
      activeOpacity={0.5}
      onPress={() => navigationTo && navigationTo()}>
      <View>
        <View style={styles.participantsApprovalListContainer}>
          {item?.profileImageUrl ? (
            <FastImage
              source={{
                uri: item?.profileImageUrl,
                priority: FastImage.priority.high,
                cache: FastImage.cacheControl.immutable,
              }}
              style={styles.participantsProfileImg}
            />
          ) : (
            <View
              style={[styles.participantsProfileImg, styles.farmerLetterStyle]}>
              <Text style={styles.farmerLetterTxt}>
                {getInitials(participant?.participantName)}
              </Text>
            </View>
          )}
          <View style={styles.participantsNameContainer}>
            <Text style={styles.participantsNameTxt}>
              {formatString(participant?.participantName) ?? '-'}
            </Text>
            <Text style={styles.icNumberText}>
              IC Number: {participant?.participantICNumber}
            </Text>
          </View>
          <View>
            {/*
              Extract color logic to a variable for clarity
            */}
            {(() => {
              let statusColor = COLORS.orange_9;
              if (status?.toLowerCase() == 'approved') {
                statusColor = COLORS.green_7;
              } else if (status?.toLowerCase() == 'rejected') {
                statusColor = COLORS.red_17;
              }
              return (
                <Text style={[FONTS.txtStyleFuturaSemiBold(12, statusColor)]}>
                  {status.charAt(0).toUpperCase() +
                    status.slice(1).toLowerCase()}
                </Text>
              );
            })()}
          </View>
        </View>
        <View style={styles.scoresTextContainer}>
          {/* <LabelValue label="Score" value={` ${score}`} /> */}
          <LabelValue
            label="TTP Completeness"
            value={` ${progressCompletion}%`}
          />
          <LabelValue
            label="Documentation Status"
            value={` ${documentCompletion}%`}
          />
        </View>
        <View
          style={{
            height: 1,
            backgroundColor: COLORS.gray_23,
            marginVertical: 10,
          }}
        />
        {(status?.toLowerCase() == 'approved' ||
          status?.toLowerCase() == 'pending') && (
          <View style={styles.approvalContainer}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text style={styles.approvedByText}>
                Approved By: {actionTakenBy}
              </Text>
              <View style={styles.width_2} />
              {actionTakenOn ? (
                <Text style={styles.approvedByDateText}>
                  {moment(actionTakenOn).format('DD-MM-YYYY')}
                </Text>
              ) : null}
            </View>
          </View>
        )}
        {status?.toLowerCase() == 'rejected' && (
          <View style={styles.rejectedContainer}>
            <View style={styles.rejectedReasonContainer}>
              <Text style={styles.rejectedOfficerNameAndDate}>
                Rejected By: {actionTakenBy}
              </Text>
              <View style={styles.width_2} />
              {actionTakenOn ? (
                <Text style={styles.rejectedDate}>
                  {moment(actionTakenOn).format('DD-MM-YYYY')}
                </Text>
              ) : null}
            </View>
            <Text style={styles.rejectedReasonText}>Reason: {reason}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default FarmerCard;
