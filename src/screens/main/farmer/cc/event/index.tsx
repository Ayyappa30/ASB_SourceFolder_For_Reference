// core
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  Animated,
  FlatList,
  Image,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {Calendar, LocaleConfig} from 'react-native-calendars';
import {moderateScale, scale} from 'react-native-size-matters';
import {TabView} from 'react-native-tab-view';

// navigations
import {DrawerScreenProps} from '@react-navigation/drawer';
import {useFocusEffect} from '@react-navigation/native';

// styles and themes
import {COLORS, FONTS, IMAGES} from '../../../../../themes';
import {styles} from './styles';

// redux
import {useAppDispatch, useAppSelector} from '../../../../../redux/hooks';
import {
  getCCEventCalendarRequest_Farmer,
  getCCEventListByDateRequest_Farmer,
} from '../../../../../redux/slices/main/farmer/cc/eventModuleSlice';

// utility
import {formatString} from '../../../../../utility/common';

// svg icons
import CheckBox from '../../../../../assets/svg/approvals/checkbox.svg';
import Filter from '../../../../../assets/svg/approvals/filter.svg';
import UnCheckBox from '../../../../../assets/svg/approvals/uncheckbox.svg';
import DownArrow1 from '../../../../../assets/svg/common/downArrow.svg';
import Search from '../../../../../assets/svg/common/search.svg';
import UpArrow from '../../../../../assets/svg/common/upArrow.svg';
import DownArrow from '../../../../../assets/svg/event/downArrow.svg';
import Scanner from '../../../../../assets/svg/farmerEvent/scan.svg';
import ModalClose from '../../../../../assets/svg/modal/close.svg';
import CalendarView from '../../../../../assets/svg/event/calendarView.svg';
import ListView from '../../../../../assets/svg/event/listView.svg';

// custom components
import BaseContainer from '../../../../../components/baseContainer';
import Button from '../../../../../components/button';
import CrazyModal from '../../../../../components/crazyModal';
import {NavigationHeader} from '../../../../../components/header';
import InputField from '../../../../../components/inputField';
import IntimationText from '../../../../../components/intimationText';
import FarmerEventCardCC from '../../../../../components/ccEventCardFarmer';
import CCAll from './eventList/All';
import CCOngoing from './eventList/Ongoing';
import CCUpcoming from './eventList/Upcoming';
import CCCompleted from './eventList/Completed';
import CCPostponed from './eventList/Postponed';
import CCCancelled from './eventList/Cancelled';

const CC_Event: React.FC<DrawerScreenProps<any>> = ({navigation}) => {
  const layout = useWindowDimensions();
  const dispatch = useAppDispatch();
  const ccFarmerDetails = useAppSelector(
    state => state?.ccHomeModuleSliceFarmer?.ccFarmerDetails,
  );
  // Set custom locale
  LocaleConfig.locales['custom'] = {
    monthNames: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    monthNamesShort: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    dayNames: [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    dayNamesShort: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
  };
  LocaleConfig.defaultLocale = 'custom';

  // states
  const [searchText, setSearchText] = useState('');
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [isListView, setIsListView] = useState(false);
  const [index, setIndex] = useState(0);
  const [eventLists, setEventLists] = useState({
    all: [],
    ongoing: [],
    upcoming: [],
    completed: [],
    postponed: [],
    cancelled: [],
  });
  const [noOfItems, setNoOfItems] = useState({
    all: 0,
    ongoing: 0,
    upcoming: 0,
    completed: 0,
    postponed: 0,
    cancelled: 0,
  });
  const statusOptions = [
    {id: 'ongoing', label: 'Ongoing'},
    {id: 'upcoming', label: 'Upcoming'},
    {id: 'completed', label: 'Completed'},
    {id: 'postponed', label: 'Postponed'},
    {id: 'cancelled', label: 'Cancelled'},
  ];
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
  const [events, setEvents] = useState<any>({});
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [dateSelected, setDateSelected] = useState(new Date());
  const [isEventModalVisible, setIsEventModalVisible] = useState(false);
  const [selectedEventList, setSelectedEventList] = useState([]);
  const [eventList, setEventList] = useState<any[]>([]);
  const [isCalendarVisible, setIsCalendarVisible] = useState(true);
  const eventSections = [
    {label: 'Ongoing Events', status: 'ongoing'},
    {label: 'Upcoming Events', status: 'upcoming'},
    {label: 'Completed Events', status: 'completed'},
    {label: 'Postponed Events', status: 'postponed'},
    {label: 'Cancelled Events', status: 'cancelled'},
  ];

  // ref
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const tabBarScrollViewRef = useRef<ScrollView | null>(null);

  const getCalendarEventDetails = useCallback(() => {
    dispatch(
      getCCEventCalendarRequest_Farmer({
        data: {
          year: moment(dateSelected).format('YYYY'),
          month: moment(dateSelected).format('MM'),
          participantId: ccFarmerDetails?.participantId,
          eventType: ccFarmerDetails?.milestone,
        },
        async callBack(response: any) {
          const groupedEvents: any = {};

          const selectedMonth = moment(dateSelected).format('YYYY-MM');
          response?.data?.forEach((event: any) => {
            const eventDate = moment(event.date).format('YYYY-MM-DD');
            const eventMonth = moment(event.date).format('YYYY-MM');

            if (eventMonth === selectedMonth) {
              if (groupedEvents[eventDate]) {
                groupedEvents[eventDate].push(event?.eventDetails);
              } else {
                groupedEvents[eventDate] = [event?.eventDetails];
              }
            }
          });
          setEvents(groupedEvents);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  }, [dateSelected]);

  const getEventList = async () => {
    dispatch(
      getCCEventListByDateRequest_Farmer({
        data: {
          date: moment(dateSelected).format('YYYY-MM-DD'),
          search: searchText,
          status: selectedStatus.map((item: string) => item).join(',') || '',
          participantId: ccFarmerDetails?.participantId,
          eventType: ccFarmerDetails?.milestone,
        },
        async callBack(response: any) {
          setEventList(response?.data);
        },
        async errCallBack(error: any) {
          console.error('Error fetching events:', error);
        },
      }),
    );
  };

  // Toggle selection for individual items
  const toggleStatusSelection = (label: string) => {
    setSelectedStatus(prev =>
      prev.includes(label)
        ? prev.filter(item => item !== label)
        : [...prev, label],
    );
  };

  const renderScene = ({route}: {route: any}) => {
    switch (route.key) {
      case 'first':
        return (
          <CCAll
            searchText={searchText}
            eventList={eventLists.all}
            setEventLists={setEventLists}
            setNoOfItems={setNoOfItems}
            ccFarmerDetails={ccFarmerDetails}
          />
        );
      case 'second':
        return (
          <CCOngoing
            searchText={searchText}
            eventList={eventLists.ongoing}
            setEventLists={setEventLists}
            setNoOfItems={setNoOfItems}
            ccFarmerDetails={ccFarmerDetails}
          />
        );
      case 'third':
        return (
          <CCUpcoming
            searchText={searchText}
            eventList={eventLists.upcoming}
            setEventLists={setEventLists}
            setNoOfItems={setNoOfItems}
            ccFarmerDetails={ccFarmerDetails}
          />
        );
      case 'fourth':
        return (
          <CCCompleted
            searchText={searchText}
            eventList={eventLists.completed}
            setEventLists={setEventLists}
            setNoOfItems={setNoOfItems}
            ccFarmerDetails={ccFarmerDetails}
          />
        );
      case 'fifth':
        return (
          <CCPostponed
            searchText={searchText}
            eventList={eventLists.postponed}
            setEventLists={setEventLists}
            setNoOfItems={setNoOfItems}
            ccFarmerDetails={ccFarmerDetails}
          />
        );
      case 'sixth':
        return (
          <CCCancelled
            searchText={searchText}
            eventList={eventLists.cancelled}
            setEventLists={setEventLists}
            setNoOfItems={setNoOfItems}
            ccFarmerDetails={ccFarmerDetails}
          />
        );
      default:
        return null;
    }
  };

  const routes = [
    {key: 'first', title: 'All'},
    {key: 'second', title: 'Ongoing'},
    {key: 'third', title: 'Upcoming'},
    {key: 'fourth', title: 'Completed'},
    {key: 'fifth', title: 'Postponed'},
    {key: 'sixth', title: 'Cancelled'},
  ];

  const renderTabBar = (props: any) => {
    const formatCount = (count: number) => {
      return count > 99 ? '99+' : count?.toString();
    };

    const getNoOfItemsByIndex = (index: number) => {
      switch (index) {
        case 0:
          return noOfItems.all;
        case 1:
          return noOfItems.ongoing;
        case 2:
          return noOfItems.upcoming;
        case 3:
          return noOfItems.completed;
        case 4:
          return noOfItems.postponed;
        default:
          return noOfItems.cancelled;
      }
    };

    return (
      <View style={styles.tabBarContainer}>
        <ScrollView
          horizontal
          ref={tabBarScrollViewRef}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{paddingHorizontal: moderateScale(20)}}>
          {props.navigationState.routes.map((route: any, i: any) => {
            const isActive = props.navigationState.index === i;
            return (
              <TouchableOpacity
                key={i?.toString()}
                style={{
                  alignItems: 'center',
                  marginHorizontal: moderateScale(15),
                }}
                onPress={() => setIndex(i)}>
                <View style={styles.headerContainer}>
                  <Animated.Text
                    style={[
                      FONTS.txtStyleFuturaRegular(
                        14,
                        isActive ? COLORS.primary : COLORS.gray_1,
                      ),
                    ]}>
                    {route.title}
                  </Animated.Text>

                  <View
                    style={[
                      styles.quantityContainer,
                      {borderColor: isActive ? COLORS.primary : COLORS.gray_1},
                    ]}>
                    <Text
                      style={FONTS.txtStyleFuturaMedium(
                        8,
                        isActive ? COLORS.primary : COLORS.gray_1,
                      )}>
                      {formatCount(getNoOfItemsByIndex(i))}
                    </Text>
                  </View>
                </View>

                {isActive && <View style={styles.underline} />}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  const onChangeDate = (event: any, selectedDate: Date | undefined) => {
    if (selectedDate) {
      setDateSelected(selectedDate);
    }
    setShowMonthPicker(false);
  };

  const renderEvent = ({item}: any) => {
    const event = {
      ...item,
      cceventdetails: [
        {
          eventDate: item?.eventDate,
          eventTime: item?.eventTime,
        },
      ],
    };
    return <FarmerEventCardCC item={event} />;
  };

  const renderEventBadge = (day: any) => {
    const dayEvents = events[day.dateString] ?? [];
    if (!dayEvents.length) return null;

    return (
      <View style={styles.space}>
        {dayEvents[0].slice(0, 2).map((event: any, index: number) => (
          <TouchableOpacity
            key={index?.toString()}
            activeOpacity={0.5}
            style={styles.eventContainer}
            onPress={() =>
              navigation.navigate('cc_eventDetails_farmer', {
                eventData: event,
              })
            }>
            <View style={styles.verticalLine} />
            <View
              style={{
                paddingBottom: moderateScale(2),
              }}>
              <Text numberOfLines={1} style={styles.calenderEventName}>
                {event?.eventName}
              </Text>
              <View
                style={{justifyContent: 'flex-start', flexDirection: 'row'}}>
                {(() => {
                  let backgroundColor = '';
                  let textColor = '';
                  if (event?.status == 'ongoing') {
                    backgroundColor = COLORS.orange_8;
                    textColor = COLORS.orange_6;
                  } else if (event?.status == 'upcoming') {
                    backgroundColor = COLORS.green_12;
                    textColor = COLORS.green_13;
                  } else if (event?.status == 'completed') {
                    backgroundColor = COLORS.blue_12;
                    textColor = COLORS.blue_13;
                  } else if (event?.status == 'cancelled') {
                    backgroundColor = COLORS.red_13;
                    textColor = COLORS.red_12;
                  }

                  return (
                    <View
                      style={[
                        styles.statusContainer,
                        {
                          backgroundColor: backgroundColor,
                        },
                      ]}>
                      <Text style={FONTS.txtStyleFuturaMedium(4.44, textColor)}>
                        {formatString(event?.status)}
                      </Text>
                    </View>
                  );
                })()}
              </View>
            </View>
          </TouchableOpacity>
        ))}
        {dayEvents[0].length > 2 && (
          <TouchableOpacity
            style={styles.moreEventContainer}
            activeOpacity={0.5}
            onPress={() => {
              setSelectedEventList(dayEvents[0]);
              setIsEventModalVisible(true);
            }}>
            <View style={styles.verticalLine} />
            <Text style={styles.moreEvents}>{`+${
              dayEvents[0].length - 2
            } Events`}</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const renderEventCard = ({item}: any) => {
    const text = (label: string, value: any) => {
      return (
        <View style={{flexDirection: 'row'}}>
          <Text style={FONTS.txtStyleFuturaRegular(12, COLORS.gray_7)}>
            {label}
          </Text>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[
              FONTS.txtStyleFuturaRegular(12, COLORS.gray_7),
              {maxWidth: '55%'},
            ]}>
            {value}
          </Text>
        </View>
      );
    };
    let backgroundColor = COLORS.yellow_2;
    if (item?.status == 'completed') {
      backgroundColor = COLORS.green_6;
    } else if (item?.status == 'upcoming') {
      backgroundColor = COLORS.orange_6;
    } else if (item?.status == 'ongoing') {
      backgroundColor = COLORS.orange_11;
    } else if (item?.status == 'postponed') {
      backgroundColor = COLORS.blue_19;
    }
    return (
      <TouchableOpacity
        style={styles.eventCardContainer}
        onPress={() => {
          setIsEventModalVisible(false);
          navigation.navigate('cc_eventDetails_farmer', {
            eventData: item,
          });
        }}>
        <View style={styles.imgContainer}>
          <Image source={IMAGES.SurveyList} style={styles.imgStyle} />
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.textContainer}>
            <Text
              numberOfLines={1}
              style={FONTS.txtStyleFuturaSemiBold(15, COLORS.black)}>
              {item?.eventName}
            </Text>
            <View style={{gap: scale(5)}}>
              {text(
                'Location: ',
                // item?.location.map((item: string) => item).join(', '),
                formatString(item?.location),
              )}
              {text('Event ID: ', item?.eventId ?? '')}
            </View>
          </View>
          <View
            style={{
              justifyContent: 'center',
            }}>
            <View
              style={[
                styles.statusContainer_1,
                {
                  backgroundColor: backgroundColor,
                },
              ]}>
              <Text style={FONTS.txtStyleFuturaRegular(12, COLORS.white)}>
                {formatString(item?.status)}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderSection = ({label, status}: {label: string; status: any}) => {
    const filteredEvents = eventList?.[status] ?? [];
    const topThreeEvents = filteredEvents.slice(0, 3);

    return (
      <View key={status}>
        <View style={styles.headerContainer_1}>
          <Text style={styles.statusHeader}>{label}</Text>
          {filteredEvents?.length > 0 && (
            <TouchableOpacity
              activeOpacity={0.5}
              onPress={() => handleSeeAll(status)}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          )}
        </View>

        <FlatList
          data={topThreeEvents}
          renderItem={renderEvent}
          keyExtractor={item => item?.id}
          contentContainerStyle={styles.contentContainer_1}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <IntimationText
                fontSize={14}
                type="default"
                message="No Data Found"
              />
            </View>
          }
        />
      </View>
    );
  };

  const handleFilter = () => {
    setEventList([]);
    setIsFilterModalVisible(false);
    getEventList();
  };

  const handleSeeAll = (status: string) => {
    const getActiveIndex = (status: string) => {
      switch (status) {
        case 'ongoing':
          return 1;
        case 'upcoming':
          return 2;
        case 'completed':
          return 3;
        case 'postponed':
          return 4;
        case 'cancelled':
          return 5;
        default:
          return 0;
      }
    };
    setIndex(getActiveIndex(status));
    setIsListView(true);
  };

  useFocusEffect(
    useCallback(() => {
      setSearchText('');
      setSelectedStatus([]);
      setDateSelected(new Date());
      setEvents([]);
      setEventList([]);
    }, [ccFarmerDetails]),
  );

  const onChangeText = (value: string) => {
    setSearchText(value);
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }
    debounceTimeoutRef.current = setTimeout(() => {
      setEventList([]);
      getEventList(); // fetch new search result
    }, 500);
  };

  useEffect(() => {
    setEvents([]);
    setEventList([]);
    getCalendarEventDetails();
    getEventList();
  }, [dateSelected]);

  const renderDayComponent = (date: any) => {
    const isFirstWeek = isCalendarVisible
      ? moment(date?.dateString).week() === moment(dateSelected).week()
      : moment(date?.dateString).day() === 6;
    const isSelectedDate = moment(date?.dateString).isSame(
      moment(dateSelected),
      'day',
    );

    if (!isFirstWeek && isCalendarVisible) return null;
    const isPastDate = moment(date?.dateString).isBefore(moment(), 'day');
    return (
      <View>
        <View style={styles.dayContainer}>
          <TouchableOpacity
            disabled={isPastDate}
            style={[
              styles.dateStyle,
              {
                borderWidth: isSelectedDate ? 1 : 0,
                backgroundColor: isSelectedDate ? COLORS.red_10 : COLORS.white,
                opacity: isPastDate ? 0.4 : 1,
              },
            ]}
            onPress={() => {
              if (date?.dateString) {
                setDateSelected(new Date(date.dateString));
              }
            }}>
            {isSelectedDate ? (
              <Text style={FONTS.txtStyleFuturaSemiBold(12, COLORS.primary)}>
                {date?.day}
              </Text>
            ) : (
              <Text
                style={[
                  FONTS.txtStyleFuturaRegular(
                    12,
                    date?.month !== new Date(dateSelected).getMonth() + 1
                      ? COLORS.gray_5
                      : COLORS.blue_11,
                  ),
                ]}>
                {date?.day}
              </Text>
            )}
          </TouchableOpacity>

          {renderEventBadge(date)}
        </View>

        {isFirstWeek && (
          <View style={[styles.seperator, {left: -layout.width * 0.84}]} />
        )}
      </View>
    );
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={'Event'}
          navigation={navigation}
          rightIcon={<Scanner />}
          titleStyle={styles.titleStyle}
        />
      }
      bodyChildren={
        <>
          <View style={styles.container}>
            <View style={styles.container_1}>
              <InputField
                placeholder="Search Event"
                placeholderTextColor={COLORS.gray_1}
                value={searchText}
                onChange={onChangeText}
                leftIcon={<Search />}
              />
            </View>

            {isListView ? (
              <TabView
                navigationState={{index, routes}}
                renderScene={renderScene}
                renderTabBar={renderTabBar}
                onIndexChange={newIndex => {
                  setIndex(newIndex);
                  if (tabBarScrollViewRef.current) {
                    tabBarScrollViewRef.current.scrollTo({
                      x: newIndex * scale(80), // Adjust the scroll position based on tab width
                      animated: true,
                    });
                  }
                }}
                initialLayout={{width: layout.width}}
              />
            ) : (
              <ScrollView
                style={styles.container}
                nestedScrollEnabled={true}
                contentContainerStyle={{flexGrow: 1}}>
                <View>
                  <View style={{marginBottom: moderateScale(10)}}>
                    <View style={styles.calendarHeaderContainer}>
                      <View style={styles.monthContainer}>
                        <Text
                          style={FONTS.txtStyleFuturaSemiBold(
                            16,
                            COLORS.black_1,
                          )}>
                          {moment(dateSelected).format('MMMM YYYY')}
                        </Text>
                        <TouchableOpacity
                          activeOpacity={0.5}
                          hitSlop={15}
                          onPress={() => setShowMonthPicker(true)}>
                          <DownArrow />
                        </TouchableOpacity>
                      </View>
                      <View style={styles.rightSideContainer}>
                        {/* {farmerDetails?.id && ( */}
                        <TouchableOpacity
                          activeOpacity={0.5}
                          hitSlop={15}
                          onPress={() => setIsFilterModalVisible(true)}>
                          <Filter />
                        </TouchableOpacity>
                        {/* )} */}
                        <TouchableOpacity
                          activeOpacity={0.5}
                          hitSlop={15}
                          onPress={() =>
                            setIsCalendarVisible(!isCalendarVisible)
                          }>
                          {isCalendarVisible ? <UpArrow /> : <DownArrow1 />}
                        </TouchableOpacity>
                      </View>
                    </View>
                    {/* {isCalendarVisible && ( */}
                    <Calendar
                      key={moment(dateSelected).format('YYYY-MM-DD')}
                      current={moment(dateSelected).format('YYYY-MM-DD')}
                      markingType={'custom'}
                      hideArrows
                      renderHeader={() => <></>}
                      dayComponent={({date}) => renderDayComponent(date)}
                      theme={{
                        arrowColor: 'black',
                        todayTextColor: 'red',
                        textSectionTitleColor: COLORS.blue_11,
                        textDayFontSize: moderateScale(12),
                      }}
                    />
                    {/* )} */}
                  </View>
                  <ScrollView
                    style={styles.container}
                    contentContainerStyle={styles.bodyContentContainer}
                    nestedScrollEnabled={true}>
                    {eventSections?.map(renderSection)}
                  </ScrollView>
                </View>
              </ScrollView>
            )}
            <TouchableOpacity
              activeOpacity={0.5}
              style={[
                styles.btnContainer,
                {backgroundColor: isListView ? COLORS.white : COLORS.primary},
              ]}
              onPress={() => {
                setIsListView(!isListView);
              }}>
              {isListView ? <CalendarView /> : <ListView />}
            </TouchableOpacity>
          </View>

          <CrazyModal isVisible={isFilterModalVisible}>
            <View style={styles.filterHeader}>
              <Text style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}>
                Filter
              </Text>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setIsFilterModalVisible(false);
                }}>
                <ModalClose />
              </TouchableOpacity>
            </View>
            <View style={styles.headerHR} />
            {/* Status */}
            <Text style={styles.title}>Status</Text>
            {statusOptions?.map((item: any) => {
              const isChecked = selectedStatus.includes(item.label);
              return (
                <TouchableOpacity
                  activeOpacity={0.5}
                  style={styles.checkboxcontainer}
                  onPress={() => toggleStatusSelection(item.label)}
                  key={item.id}>
                  {isChecked ? <CheckBox /> : <UnCheckBox />}
                  <Text style={styles.labelStyle}>{item.label}</Text>
                </TouchableOpacity>
              );
            })}

            <Button
              buttonStyle={styles.searchButton}
              label="Search"
              onPress={() => handleFilter()}
            />
          </CrazyModal>

          <CrazyModal isVisible={isEventModalVisible}>
            <View style={styles.filterHeader}>
              <Text style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}>
                Events
              </Text>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setSelectedEventList([]);
                  setIsEventModalVisible(false);
                }}>
                <ModalClose />
              </TouchableOpacity>
            </View>
            <View style={styles.headerHR} />

            <View style={styles.eventListContainer}>
              <FlatList
                contentContainerStyle={{
                  flexGrow: 1,
                }}
                data={selectedEventList}
                renderItem={renderEventCard}
                // keyExtractor={(item: any) => item?.id.toString()}
                ListEmptyComponent={<View></View>}
              />
            </View>
          </CrazyModal>

          {showMonthPicker && (
            <DateTimePicker
              value={new Date(dateSelected)}
              minimumDate={new Date(new Date().setDate(new Date().getDate()))}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={onChangeDate}
            />
          )}
        </>
      }
    />
  );
};

export default CC_Event;
