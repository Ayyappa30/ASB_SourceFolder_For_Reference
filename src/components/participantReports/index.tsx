// core
import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';

// styles and themes
import {COLORS, FONTS} from '../../themes';
import {styles} from './styles';

// utility
import {formatString, getInitials} from '../../utility/common';

// svg icons
import Download from '../../assets/svg/reports/download.svg';
import Eye from '../../assets/svg/reports/eye.svg';

interface ParticipantReportsProps {
  item: any;
  entireData: any;
  navigationTo?: () => void;
  onPressDownload: (entireData: any) => void;
  children: React.ReactNode;
}

const ParticipantReports: React.FC<ParticipantReportsProps> = ({
  item,
  entireData,
  navigationTo,
  onPressDownload = () => {},
  children,
}) => {
  let backgroundColor;
  let statusTextColor;
  if (item?.status === 'rejected') {
    backgroundColor = COLORS.red_15;
    statusTextColor = COLORS.red_22;
  } else if (item?.status === 'pending') {
    backgroundColor = COLORS.yellow_6;
    statusTextColor = COLORS.yellow_5;
  } else {
    backgroundColor = COLORS.green_2;
    statusTextColor = COLORS.green_1;
  }
  return (
    <TouchableOpacity
      style={styles.listContainer}
      activeOpacity={0.5}
      onPress={() => navigationTo && navigationTo()}>
      <View style={styles.participantsApprovalListContainer}>
        {item?.profilePicUrl ? (
          <FastImage
            source={{
              uri: item?.profilePicUrl,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
            style={styles.participantsProfileImg}
          />
        ) : (
        <View style={[styles.participantsProfileImg, styles.farmerLetterStyle]}>
          <Text style={styles.farmerLetterTxt}>
            {getInitials(item?.participantName)}
          </Text>
        </View>
        )}
        <View style={styles.participantsNameContainer}>
          <Text style={styles.participantsNameTxt}>
            {formatString(item?.participantName) || ''}
          </Text>
          {item?.status && (
            <View style={{flexDirection: 'row'}}>
              <View
                style={[
                  styles.statusContainer,
                  {
                    backgroundColor: backgroundColor,
                  },
                ]}>
                <Text style={FONTS.txtStyleFuturaMedium(12, statusTextColor)}>
                  {formatString(item?.status)}
                </Text>
              </View>
            </View>
          )}
        </View>
        <View style={styles.optionContainer}>
          <TouchableOpacity
            onPress={() => navigationTo && navigationTo()}
            style={styles.optionContainer_1}
            activeOpacity={0.5}>
            <Eye />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => onPressDownload(entireData)}
            style={styles.optionContainer_2}
            activeOpacity={0.5}>
            <Download />
          </TouchableOpacity>
        </View>
      </View>
      {children}
    </TouchableOpacity>
  );
};

export default ParticipantReports;
