// core
import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../themes';
import {styles} from './styles';

// utility
import {formatString, getInitials} from '../../utility/common';

// svg icons
import Download from '../../assets/svg/reports/download.svg';
import Eye from '../../assets/svg/reports/eye.svg';
import FastImage from 'react-native-fast-image';

interface CCReportsCardProps {
  item: any;
  entireData: any;
  navigationTo?: () => void;
  onPressDownload: (entireData: any) => void;
  children: React.ReactNode;
  showProfile?: boolean;
}

const CCReportsCard: React.FC<CCReportsCardProps> = ({
  item,
  entireData,
  navigationTo,
  onPressDownload = () => {},
  showProfile = true,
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
        {(() => {
          if (!showProfile) return null;
          if (item?.profileImageUrl) {
            return (
              <FastImage
                source={{
                  uri: item?.profileImageUrl,
                  priority: FastImage.priority.high,
                  cache: FastImage.cacheControl.immutable,
                }}
                style={styles.participantsProfileImg}
              />
            );
          }
          return (
            <View
              style={[styles.participantsProfileImg, styles.farmerLetterStyle]}>
              <Text style={styles.farmerLetterTxt}>
                {getInitials(item?.participantName)}
              </Text>
            </View>
          );
        })()}
        <View
          style={[
            styles.participantsNameContainer,
            {marginLeft: showProfile ? 13 : 0},
          ]}>
          <Text style={styles.participantsNameTxt}>
            {formatString(item?.participantName) || ''}
          </Text>
          <View style={{flexDirection: 'row'}}>
            {item?.status ? (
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
            ) : (
              <Text style={FONTS.txtStyleFuturaRegular(14, COLORS.gray_6)}>
                {item?.ic
                  ? `IC: ${item?.ic ?? '-'}`
                  : item?.farmID
                  ? `Farm ID: ${item?.farmID ?? '-'}`
                  : ''}
              </Text>
            )}
          </View>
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

export default CCReportsCard;
