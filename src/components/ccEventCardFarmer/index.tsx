import React from 'react';
// core
import moment from 'moment';
import {ImageBackground, Text, TouchableOpacity, View} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS, IMAGES} from '../../themes';
import {styles} from './styles';

// svg icons
import Calendar from '../../assets/svg/event/calendar.svg';
import Clock from '../../assets/svg/event/clock.svg';
import Location from '../../assets/svg/event/location.svg';

// navigations
import navigationServices from '../../routes/navigationServices';

//
import {formatString} from '../../utility/common';

interface EventcardProps {
  item: any;
}

const FarmerEventCardCC: React.FC<EventcardProps> = ({item}) => {
  const eventText = (label: string, value: string) => {
    return (
      <View style={{flexDirection: 'row'}}>
        <Text style={styles.createdText}>{label}</Text>
        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={[styles.createdText, {maxWidth: '78%'}]}>
          {value}
        </Text>
      </View>
    );
  };

  // Extract background color based on status
  const getStatusBackgroundColor = () => {
    if (item?.status === 'completed') return COLORS.green_6;
    if (item?.status === 'upcoming') return COLORS.orange_6;
    if (item?.status === 'ongoing') return COLORS.orange_11;
    if (item?.status === 'postponed') return COLORS.blue_19;
    return COLORS.yellow_2;
  };

  return (
    <TouchableOpacity
      style={{marginBottom: moderateScale(15)}}
      activeOpacity={0.5}
      onPress={() => {
        navigationServices.navigate('cc_eventDetails_farmer', {
          eventData: item,
        });
      }}>
      <ImageBackground
        source={
          item?.status == 'completed'
            ? IMAGES.EventCardBg_1
            : IMAGES.EventCardBg
        }
        style={styles.container}
        resizeMode="cover">
        <View style={{margin: moderateScale(17), flex: 1}}>
          <View style={styles.titleContainer}>
            <Text
              style={[FONTS.txtStyleFuturaSemiBold(20, COLORS.white)]}
              numberOfLines={1}>
              {item?.eventName}
            </Text>
          </View>

          <View style={styles.seperator1} />

          <View
            style={{
              flex: 1,
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View style={styles.createdStyle}>
                <Calendar />
                <Text
                  style={[styles.createdText, {marginLeft: moderateScale(5)}]}>
                  {item?.cceventdetails &&
                    (item?.cceventdetails?.length == 1
                      ? moment
                          .utc(item?.cceventdetails[0]?.eventDate)
                          .format('DD MMM YY')
                      : `${moment
                          .utc(item?.cceventdetails[0]?.eventDate)
                          .format('DD MMM YY')} - ${moment
                          .utc(
                            item?.cceventdetails[
                              item?.cceventdetails?.length - 1
                            ]?.eventDate,
                          )
                          .format('DD MMM YY')}`)}
                </Text>
              </View>

              <View style={styles.seperator2} />

              <View style={styles.createdStyle}>
                <Clock />
                <Text
                  style={[styles.createdText, {marginLeft: moderateScale(5)}]}>
                  {item?.cceventdetails &&
                    moment
                      .utc(item?.cceventdetails[0]?.eventTime)
                      .format('h:mm A')}
                </Text>
              </View>
            </View>

            <View style={styles.locationContainer}>
              <Location />
              <Text
                style={[styles.createdText, {marginRight: moderateScale(17)}]}
                numberOfLines={1}>
                {item?.location}
              </Text>
            </View>

            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View style={styles.createdStyle}>
                {eventText('Event Mode: ', formatString(item?.eventMode))}
              </View>
              <View style={styles.seperator2} />

              <View
                style={[
                  styles.createdStyle,
                  {marginRight: moderateScale(27), flex: 1},
                ]}>
                {eventText(
                  'Training Mode: ',
                  item?.trainingMode
                    ?.map((item: string) => formatString(item))
                    .join(', '),
                )}
              </View>
            </View>
            {eventText('Event ID: ', item?.ccEventId || item?.cceventId)}
            <View
              style={{
                position: 'absolute',
                right: 10,
                bottom: 0,
              }}>
              <View
                style={[
                  styles.statusContainer,
                  {
                    backgroundColor: getStatusBackgroundColor(),
                  },
                ]}>
                <Text style={FONTS.txtStyleFuturaRegular(12, COLORS.white)}>
                  {formatString(item?.status)}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

export default FarmerEventCardCC;
