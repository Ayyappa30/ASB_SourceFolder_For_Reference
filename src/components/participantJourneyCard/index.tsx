import React, {ReactNode, useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import Close from '../../assets/svg/common/close.svg';
import Tick from '../../assets/svg/participantsJourney/tick.svg';
import {COLORS, FONTS} from '../../themes';
import {capitalizeFirstLetter, getInitials} from '../../utility/common';

import moment from 'moment';
import {styles} from './styles';

interface ParticipantJourneyCardProps {
  navigation?: any;
  item?: any;
  index: number;
  isTraceToPlantationCard?: boolean;
}

const ParticipantJourneyCard = ({
  navigation,
  item,
  index,
  isTraceToPlantationCard = false,
}: ParticipantJourneyCardProps) => {
  const [showMore, setShowMore] = useState(false);

  // Extract color for status text to avoid nested ternary in JSX

  let backgroundColor;
  let statusTextColor;
  if (item?.pillarheadapproval === 'pending') {
    backgroundColor = COLORS.yellow_6;
    statusTextColor = COLORS.yellow_5;
  } else if (item?.pillarheadapproval === 'rejected') {
    backgroundColor = COLORS.red_15;
    statusTextColor = COLORS.primary;
  } else {
    backgroundColor = COLORS.green_2;
    statusTextColor = COLORS.green_1;
  }
  return (
    <TouchableOpacity
      activeOpacity={0.5}
      onPress={() =>
        navigation.navigate('tv_participantJourneyDetails_fieldOfficer', {
          data: item,
        })
      }
      style={styles.participantsRootContainer}>
      <View style={styles.cardHeaderContainer}>
        <View style={styles.cardHeaderLeftContainer}>
          <View style={styles.letterProfile}>
            <Text style={[FONTS.txtStyleFuturaMedium(15, COLORS.black)]}>
              {getInitials(item?.Name)}
            </Text>
          </View>
          <View style={styles.nameContainer}>
            <Text style={[FONTS.txtStyleFuturaMedium(16, COLORS.black_3)]}>
              {item?.Name}
            </Text>
            <Text style={[FONTS.txtStyleFuturaRegular(14, COLORS.gray_6)]}>
              IC: {item?.icNumber}
            </Text>
          </View>
        </View>
        {!isTraceToPlantationCard && (
          <View
            style={[
              styles.statusContainer,
              {
                backgroundColor: backgroundColor,
              },
            ]}>
            <Text style={[FONTS.txtStyleFuturaMedium(14, statusTextColor)]}>
              {capitalizeFirstLetter(item?.pillarheadapproval)}
            </Text>
          </View>
        )}
      </View>
      {showMore && (
        <>
          <Details
            label1={'Event Name'}
            value1={item?.eventName ?? '-'}
            label2={'Awaiting to Trace'}
            value2={item?.isAwaiting ? <Tick /> : <Close />}
          />
          <Details
            label1={'Contact'}
            value1={item?.contact ?? '-'}
            label2={'Trace to Plantation'}
            value2={item?.isTTP ? <Tick /> : <Close />}
          />
          <Details
            label1={'Collection Centre'}
            value1={item?.collectionCenter ?? '-'}
            label2={'Trace to Verify'}
            value2={item?.isTraceToVerify ? <Tick /> : <Close />}
          />
          <Details
            label1={'Location'}
            value1={item?.location ?? '-'}
            // label2="Score"
            // value2={
            //   <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.green_7)]}>
            //     {'5'}
            //   </Text>
            // }
          />
          <View style={styles.approvedContainer}>
            <Text style={[FONTS.txtStyleFuturaMedium(12, COLORS.black)]}>
              {`Approved By: ${item?.actionTakenBy ?? '-'}`}
            </Text>
            <Text style={[FONTS.txtStyleFuturaMedium(12, COLORS.black)]}>
              {item?.actionTakenOn
                ? moment(item?.actionTakenOn).format('DD-MM-YYYY')
                : '-'}
            </Text>
          </View>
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
      </View>
    </TouchableOpacity>
  );
};
const Details = ({
  label1,
  label2,
  value1,
  value2,
}: {
  label1: string;
  label2?: string;
  value1: string;
  value2?: string | ReactNode;
}) => {
  return (
    <View style={styles.cardFooterContainer}>
      <View style={styles.detailLeftContainer}>
        <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
          {label1}
        </Text>
        <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
          {value1}
        </Text>
      </View>
      {label2 && (
        <View style={styles.detailRightContainer}>
          <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
            {label2}
          </Text>
          {typeof value2 === 'string' ? (
            <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
              {value2}
            </Text>
          ) : (
            value2
          )}
        </View>
      )}
    </View>
  );
};
export default ParticipantJourneyCard;
