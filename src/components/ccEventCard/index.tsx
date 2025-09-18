// core
import moment from 'moment';
import React, {useState} from 'react';
import {ImageBackground, Text, TouchableOpacity, View} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS, IMAGES} from '../../themes';
import {styles} from './styles';

// svg icons
import More from '../../assets/svg/common/moreVertical.svg';
import Calendar from '../../assets/svg/event/calendar.svg';
import Clock from '../../assets/svg/event/clock.svg';
import Location from '../../assets/svg/event/location.svg';
import Close from '../../assets/svg/training/dashboard/closeIcon.svg';
import CloseLarge from '../../assets/svg/training/dashboard/closeLarge.svg';

// navigations
import navigationServices from '../../routes/navigationServices';

// redux
import {useAppDispatch} from '../../redux/hooks';
import {getUpdateCCEventStatusRequest} from '../../redux/slices/main/fieldOfficer/cc/eventModuleSlice';

// utility
import {formatString, onShare} from '../../utility/common';

// custom component
import Button from '../button';
import CrazyModal from '../crazyModal';
import {showToast} from '../toastMessage';

interface CcEventCardProps {
  item: any;
  moreOptionVisible: string | null;
  setMoreOptionVisible: React.Dispatch<React.SetStateAction<string | null>>;
  setEventList?: React.Dispatch<React.SetStateAction<any>>;
  setEventLists?: React.Dispatch<React.SetStateAction<any>>;
  setNoOfItems?: React.Dispatch<React.SetStateAction<any>>;
  tab?: any;
}

function updateEventList(prev: any, itemId: string) {
  // Check if it's an array
  if (Array.isArray(prev)) {
    return prev.map((ev: any) =>
      ev.id === itemId ? {...ev, status: 'Cancelled'} : ev,
    );
  }

  // If it's a single object
  if (prev?.id === itemId) {
    return {...prev, status: 'Cancelled'};
  }

  return prev; // fallback
}

function updateEventLists(prev: any, item: any) {
  const updatedEvent = {...item, status: 'Cancelled'};

  return {
    ...prev,
    cancelled: [
      updatedEvent,
      ...prev.cancelled.filter((ev: any) => ev.id !== item.id),
    ],
    all: prev.all.map((ev: any) => (ev.id === item.id ? updatedEvent : ev)),
    completed: prev.completed.filter((ev: any) => ev.id !== item.id),
    ongoing: prev.ongoing.filter((ev: any) => ev.id !== item.id),
    postponed: prev.postponed.filter((ev: any) => ev.id !== item.id),
    upcoming: prev.upcoming.filter((ev: any) => ev.id !== item.id),
  };
}

const CCEventCard: React.FC<CcEventCardProps> = ({
  item,
  moreOptionVisible,
  setMoreOptionVisible,
  setEventList,
  setEventLists,
  setNoOfItems,
  tab,
}) => {
  const dispatch = useAppDispatch();
  const [isDeleteSuccessModalVisible, setIsDeleteSuccessModalVisible] =
    useState(false);

  const eventText = (label: string, value: string) => {
    return (
      <View style={{flexDirection: 'row'}}>
        <Text style={styles.createdText}>{label}</Text>
        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={[
            styles.createdText,
            {maxWidth: '78%', textTransform: 'capitalize'},
          ]}>
          {value}
        </Text>
      </View>
    );
  };

  const cancelEvent = () => {
    const payload = {
      status: 'cancelled',
    };
    dispatch(
      getUpdateCCEventStatusRequest({
        data: payload,
        id: item?.id,
        async callBack(response: any) {
          if (setEventList) {
            setEventList((prev: any) => updateEventList(prev, item?.id));
          }
          if (setEventLists) {
            setEventLists((prev: any) => updateEventLists(prev, item));
          }
          if (setNoOfItems && tab) {
            setNoOfItems((prev: any) => ({
              ...prev,
              [tab]: Math.max(0, (prev[tab] ?? 0) - 1),
              cancelled: (prev.cancelled ?? 0) + 1,
            }));
          }
        },
        async errCallBack(response: any) {
          console.log('errr');
          showToast('error', response, '');
        },
      }),
    );
    setIsDeleteSuccessModalVisible(false);
  };

  const handleCancel = () => {
    setMoreOptionVisible(null);
    setIsDeleteSuccessModalVisible(true);
  };

  const onPressShare = () => {
    setMoreOptionVisible(null);
    onShare(item?.id);
  };

  return (
    <>
      <TouchableOpacity
        style={{marginBottom: moderateScale(15)}}
        activeOpacity={0.5}
        onPress={() => {
          setMoreOptionVisible(null);
          navigationServices.navigate('cc_eventDetails_fieldOfficer', {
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
          <View
            style={{
              margin: moderateScale(17),
              flex: 1,
              marginTop: moderateScale(10),
            }}>
            <View style={styles.titleContainer}>
              <Text
                style={[
                  {marginRight: moderateScale(8)},
                  FONTS.txtStyleFuturaSemiBold(20, COLORS.white),
                ]}
                numberOfLines={1}>
                {item?.eventName}
              </Text>
              <TouchableOpacity
                activeOpacity={0.5}
                hitSlop={15}
                onPress={() => {
                  setMoreOptionVisible(prev =>
                    prev === item?.id ? null : item?.id,
                  );
                }}>
                <More />
              </TouchableOpacity>
              {moreOptionVisible === item?.id && (
                <View style={styles.optionContainer}>
                  <TouchableOpacity
                    activeOpacity={0.5}
                    style={styles.option_1}
                    onPress={() => {
                      setMoreOptionVisible(null);
                      navigationServices.navigate('cc_addEvent_fieldOfficer', {
                        eventDetails: item,
                        isEdit: true,
                      });
                    }}>
                    <Text style={styles.optionTitle}>Edit</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    activeOpacity={0.5}
                    style={styles.option_1}
                    onPress={onPressShare}>
                    <Text style={styles.optionTitle}>Share</Text>
                  </TouchableOpacity>

                  {(item?.status == 'upcoming' ||
                    item?.status == 'postponed') && (
                    <TouchableOpacity
                      activeOpacity={0.5}
                      style={[styles.option_1, {borderBottomWidth: 0}]}
                      onPress={() => handleCancel()}>
                      <Text style={styles.optionTitle}>Cancel</Text>
                    </TouchableOpacity>
                  )}
                </View>
              )}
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
                  <Text style={styles.createdText}>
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
                  <Text style={styles.createdText}>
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

              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <View style={styles.createdStyle}>
                  {eventText('Event ID: ', item?.ccEventId || item?.cceventId)}
                </View>
                <View style={styles.seperator2} />

                <View
                  style={[
                    styles.createdStyle,
                    {marginRight: moderateScale(27), flex: 1},
                  ]}>
                  {eventText('Event Type: ', formatString(item?.eventType))}
                </View>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <View style={styles.avatarcontainer}>
                  {item?.diffParticipant?.map((item: any, index: number) => {
                    if (index < 5) {
                      let avatarBgColor;
                      if (index == 0) {
                        avatarBgColor = COLORS.blue_3;
                      } else if (index == 1) {
                        avatarBgColor = COLORS.red_5;
                      } else if (index == 2) {
                        avatarBgColor = COLORS.yellow_1;
                      } else if (index == 3) {
                        avatarBgColor = COLORS.violet_4;
                      } else {
                        avatarBgColor = COLORS.green_19;
                      }

                      let avatarTextColor;
                      if (index == 0) {
                        avatarTextColor = COLORS.blue_20;
                      } else if (index == 1) {
                        avatarTextColor = COLORS.red_14;
                      } else if (index == 2) {
                        avatarTextColor = COLORS.yellow_4;
                      } else if (index == 3) {
                        avatarTextColor = COLORS.violet_5;
                      } else {
                        avatarTextColor = COLORS.green_18;
                      }

                      return (
                        <View
                          style={[
                            styles.avatar,
                            {
                              backgroundColor: avatarBgColor,
                            },
                          ]}
                          key={item?.id ?? item?.name ?? index}>
                          <Text
                            style={FONTS.txtStyleFuturaRegular(
                              10,
                              avatarTextColor,
                            )}>
                            {item?.participantName?.charAt(0).toUpperCase()}
                          </Text>
                        </View>
                      );
                    }
                  })}
                  {item?.diffParticipant?.length > 5 && (
                    <Text style={styles.extraCountTxt}>
                      {item?.diffParticipant?.length - 5}+
                    </Text>
                  )}
                </View>
                <View
                  style={{flexDirection: 'row', justifyContent: 'flex-end'}}>
                  {(() => {
                    let statusBgColor;
                    if (item?.status == 'completed') {
                      statusBgColor = COLORS.green_6;
                    } else if (item?.status == 'upcoming') {
                      statusBgColor = COLORS.orange_6;
                    } else if (item?.status == 'ongoing') {
                      statusBgColor = COLORS.orange_11;
                    } else if (item?.status == 'postponed') {
                      statusBgColor = COLORS.blue_19;
                    } else {
                      statusBgColor = COLORS.yellow_2;
                    }
                    return (
                      <View
                        style={[
                          styles.statusContainer,
                          {
                            backgroundColor: statusBgColor,
                          },
                        ]}>
                        <Text
                          style={FONTS.txtStyleFuturaRegular(12, COLORS.white)}>
                          {formatString(item?.status)}
                        </Text>
                      </View>
                    );
                  })()}
                </View>
              </View>
            </View>
          </View>
        </ImageBackground>
      </TouchableOpacity>

      <CrazyModal isVisible={isDeleteSuccessModalVisible}>
        <View style={styles.closeIconContainer}>
          <TouchableOpacity
            hitSlop={15}
            onPress={() => setIsDeleteSuccessModalVisible(false)}>
            <Close />
          </TouchableOpacity>
        </View>
        <View style={styles.modalContentContainer}>
          <CloseLarge />
          <Text style={styles.promptContainer}>
            Are You Sure You Want To Cancel This Event
          </Text>
          <View style={styles.modalFooter}>
            <View style={styles.buttonContainer}>
              <Button
                label="Keep Event"
                type="outlined"
                buttonStyle={styles.buttonContainer_1}
                onPress={() => setIsDeleteSuccessModalVisible(false)}
              />
              <Button
                label="Cancel Event"
                buttonStyle={styles.buttonContainer_1}
                onPress={() => cancelEvent()}
              />
            </View>
          </View>
        </View>
      </CrazyModal>
    </>
  );
};

export default CCEventCard;
