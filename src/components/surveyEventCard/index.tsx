// core
import moment from 'moment';
import React from 'react';
import {ImageBackground, Text, TouchableOpacity, View} from 'react-native';
import {moderateScale, moderateVerticalScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS, IMAGES} from '../../themes';
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../routes';

// utility
import {formatString} from '../../utility/common';

// svg icons
import File from '../../assets/svg/common/file.svg';
import Calendar from '../../assets/svg/event/calendar.svg';
import Clock from '../../assets/svg/event/clock.svg';
import Location from '../../assets/svg/event/location.svg';
import Calendar1 from '../../assets/svg/survey/calendar.svg';
import Calendar2 from '../../assets/svg/survey/calendar_1.svg';
import Clock1 from '../../assets/svg/survey/clock.svg';
import Clock2 from '../../assets/svg/survey/clock_1.svg';
import File1 from '../../assets/svg/survey/file.svg';
import Location2 from '../../assets/svg/survey/location_1.svg';

interface EventcardProps {
  item: any;
}

const SurveyEventCard: React.FC<EventcardProps> = ({item}) => {
  const navigation = useNavigation<NavigationProp>();

  const eventText = (label: string, value: string) => {
    return (
      <View style={{flexDirection: 'row'}}>
        <Text
          style={
            item?.status == 'ongoing'
              ? styles.createdText
              : styles.createdText_1
          }>
          {label}
        </Text>
        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={[
            item?.status == 'ongoing'
              ? styles.createdText
              : styles.createdText_1,
            {maxWidth: '78%'},
          ]}>
          {value}
        </Text>
      </View>
    );
  };
  let backgroundImage;
  if (item?.status == 'ongoing') {
    backgroundImage = IMAGES.EventCardBg;
  } else if (item?.status == 'upcoming') {
    backgroundImage = IMAGES.EventCardBg_3;
  } else {
    backgroundImage = IMAGES.EventCardBg_2;
  }
  return (
    <TouchableOpacity
      style={{marginBottom: moderateScale(15)}}
      activeOpacity={0.5}
      onPress={() =>
        navigation.navigate('diffusion_surveyDetails_fieldOfficer', {
          data: item,
        })
      }>
      <ImageBackground
        source={backgroundImage}
        style={[
          styles.container,
          {
            borderWidth:
              item?.status == 'upcoming' || item?.status == 'completed' ? 1 : 0,
            borderColor:
              item?.status == 'upcoming' ? COLORS.primary : COLORS.green_1,
            height:
              item?.status == 'completed'
                ? moderateVerticalScale(195)
                : moderateVerticalScale(115),
          },
        ]}
        resizeMode="cover">
        <View
          style={{
            margin: moderateScale(17),
            flex: 1,
            marginTop: moderateScale(10),
          }}>
          <View style={styles.titleContainer}>
            {/*
              Extract color based on status to avoid nested ternary in style
            */}
            {(() => {
              let titleColor;
              if (item?.status == 'upcoming') {
                titleColor = COLORS.primary;
              } else if (item?.status == 'completed') {
                titleColor = COLORS.green_1;
              } else {
                titleColor = COLORS.white;
              }
              return (
                <Text
                  style={[
                    {marginRight: moderateScale(8)},
                    FONTS.txtStyleFuturaSemiBold(20, titleColor),
                  ]}
                  numberOfLines={1}>
                  {item?.eventName}
                </Text>
              );
            })()}
          </View>

          {/*
            Extract color based on status to avoid nested ternary in style
          */}
          {(() => {
            let seperator1Color;
            if (item?.status == 'completed') {
              seperator1Color = COLORS.green_1;
            } else if (item?.status == 'upcoming') {
              seperator1Color = COLORS.primary;
            } else {
              seperator1Color = COLORS.white;
            }
            return (
              <View
                style={[
                  styles.seperator1,
                  {
                    backgroundColor: seperator1Color,
                  },
                ]}
              />
            );
          })()}

          <View
            style={{
              flex: 1,
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View style={styles.createdStyle}>
                {(() => {
                  let CalendarIcon;
                  if (item?.status == 'upcoming') {
                    CalendarIcon = <Calendar1 />;
                  } else if (item?.status == 'completed') {
                    CalendarIcon = <Calendar2 />;
                  } else {
                    CalendarIcon = <Calendar />;
                  }
                  return CalendarIcon;
                })()}
                <Text
                  style={
                    item?.status == 'ongoing'
                      ? styles.createdText
                      : styles.createdText_1
                  }>
                  {item?.eventDetails?.length == 1
                    ? moment
                        .utc(item?.eventDetails[0]?.eventDate)
                        .format('DD MMM YY')
                    : `${moment
                        .utc(item?.eventDetails[0]?.eventDate)
                        .format('DD MMM YY')} - ${moment
                        .utc(
                          item?.eventDetails[item?.eventDetails?.length - 1]
                            ?.eventDate,
                        )
                        .format('DD MMM YY')}`}
                </Text>
              </View>

              <View
                style={[
                  styles.seperator2,
                  {
                    backgroundColor:
                      item?.status == 'completed' || item?.status == 'upcoming'
                        ? COLORS.gray_31
                        : COLORS.white,
                  },
                ]}
              />

              <View style={styles.createdStyle}>
                {(() => {
                  let ClockIcon;
                  if (item?.status == 'upcoming') {
                    ClockIcon = <Clock1 />;
                  } else if (item?.status == 'completed') {
                    ClockIcon = <Clock2 />;
                  } else {
                    ClockIcon = <Clock />;
                  }
                  return ClockIcon;
                })()}
                <Text
                  style={
                    item?.status == 'ongoing'
                      ? styles.createdText
                      : styles.createdText_1
                  }>
                  {moment
                    .utc(item?.eventDetails[0]?.eventTime)
                    .format('hh:mm A')}
                </Text>
              </View>
            </View>

            {item?.status != 'completed' && (
              <View
                style={[styles.createdStyle, {marginTop: moderateScale(5)}]}>
                {item?.status == 'upcoming' ? <File1 /> : <File />}
                {/*
                  Extract nested ternary for survey status text
                */}
                {(() => {
                  let surveyStatusText = '';
                  if (item?.subStatus == 'pre_survey_started') {
                    surveyStatusText = 'Demographic survey completed';
                  } else if (
                    item?.subStatus == 'post_survey_started' ||
                    item?.subStatus == 'training_started'
                  ) {
                    surveyStatusText =
                      'Demographic survey and pre-survey completed';
                  } else if (item?.subStatus == 'attendance_started') {
                    surveyStatusText = 'Pre-survey and post survey completed';
                  } else if (item?.subStatus == 'completed_event') {
                    surveyStatusText = 'Pre-survey and post survey completed';
                  }
                  return (
                    <Text
                      style={FONTS.txtStyleFuturaRegular(
                        14,
                        item?.status == 'upcoming'
                          ? COLORS.gray_31
                          : COLORS.white,
                      )}>
                      {surveyStatusText}
                    </Text>
                  );
                })()}
              </View>
            )}
            {item?.status == 'completed' && (
              <>
                <View style={styles.locationContainer}>
                  {item?.status == 'completed' ? <Location2 /> : <Location />}
                  <Text
                    style={[
                      item?.status == 'ongoing'
                        ? styles.createdText
                        : styles.createdText_1,
                      {marginRight: moderateScale(17)},
                    ]}
                    numberOfLines={1}>
                    {item?.location}
                  </Text>
                </View>

                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <View style={styles.createdStyle}>
                    {eventText('Event Mode: ', formatString(item?.eventMode))}
                  </View>
                  <View
                    style={[
                      styles.seperator2,
                      {
                        backgroundColor:
                          item?.status == 'completed' ||
                          item?.status == 'upcoming'
                            ? COLORS.gray_31
                            : COLORS.white,
                      },
                    ]}
                  />

                  <View
                    style={[
                      styles.createdStyle,
                      {marginRight: moderateScale(27), flex: 1},
                    ]}>
                    {eventText(
                      'Training Mode: ',
                      item?.trainingMode
                        .map((item: string) => formatString(item))
                        .join(', '),
                    )}
                  </View>
                </View>

                {eventText('Event ID: ', item?.eventId)}

                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <View style={styles.avatarcontainer}>
                    {item?.participant.map((item: any, index: number) => {
                      if (index < 5) {
                        let avatarBgColor;
                        if (index === 0) {
                          avatarBgColor = COLORS.blue_3;
                        } else if (index === 1) {
                          avatarBgColor = COLORS.red_5;
                        } else if (index === 2) {
                          avatarBgColor = COLORS.yellow_1;
                        } else if (index === 3) {
                          avatarBgColor = COLORS.violet_4;
                        } else {
                          avatarBgColor = COLORS.green_7;
                        }
                        return (
                          <View
                            style={[
                              styles.avatar,
                              {
                                backgroundColor: avatarBgColor,
                              },
                            ]}
                            key={index?.toString()}>
                            <Text
                              style={FONTS.txtStyleFuturaRegular(
                                10,
                                COLORS.white,
                              )}>
                              {item?.participantName.charAt(0).toUpperCase()}
                            </Text>
                          </View>
                        );
                      }
                    })}
                    {item?.participant?.length > 5 && (
                      <Text style={styles.extraCountTxt_1}>
                        {item?.participant?.length - 5}+
                      </Text>
                    )}
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'flex-end',
                    }}>
                    <View
                      style={[
                        styles.statusContainer,
                        {
                          backgroundColor:
                            item?.status == 'completed'
                              ? COLORS.green_6
                              : COLORS.yellow_2,
                        },
                      ]}>
                      <Text
                        style={FONTS.txtStyleFuturaRegular(12, COLORS.white)}>
                        {item?.status}
                      </Text>
                    </View>
                  </View>
                </View>
              </>
            )}
          </View>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

export default SurveyEventCard;
