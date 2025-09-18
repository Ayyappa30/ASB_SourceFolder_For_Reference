// core
import moment from 'moment';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  Animated,
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {Calendar, LocaleConfig} from 'react-native-calendars';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';
import {TabView} from 'react-native-tab-view';

// navigations
import {DrawerScreenProps} from '@react-navigation/drawer';
import {useFocusEffect} from '@react-navigation/native';

// styles and themes
import {COLORS, FONTS, IMAGES} from '../../../../../themes';
import {styles} from './styles';

// redux
import {useAppDispatch} from '../../../../../redux/hooks';
import {
  getCCEventCalendarRequest,
  getCCEventListByDateRequest,
} from '../../../../../redux/slices/main/fieldOfficer/cc/eventModuleSlice';

// utility
import {formatString} from '../../../../../utility/common';

// svg icons
import CheckBox from '../../../../../assets/svg/approvals/checkbox.svg';
import Filter from '../../../../../assets/svg/approvals/filter.svg';
import UnCheckBox from '../../../../../assets/svg/approvals/uncheckbox.svg';
import Add from '../../../../../assets/svg/common/add.svg';
import DownArrow1 from '../../../../../assets/svg/common/downArrow.svg';
import Search from '../../../../../assets/svg/common/search.svg';
import UpArrow from '../../../../../assets/svg/common/upArrow.svg';
import CalendarView from '../../../../../assets/svg/event/calendarView.svg';
import DownArrow from '../../../../../assets/svg/event/downArrow.svg';
import ListView from '../../../../../assets/svg/event/listView.svg';
import ModalClose from '../../../../../assets/svg/modal/close.svg';

// custom components
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import BaseContainer from '../../../../../components/baseContainer';
import Button from '../../../../../components/button';
import CCEventCard from '../../../../../components/ccEventCard';
import CrazyModal from '../../../../../components/crazyModal';
import {MainHeader} from '../../../../../components/header';
import InputField from '../../../../../components/inputField';
import IntimationText from '../../../../../components/intimationText';
import CCAll from './eventList/All';
import CCCancelled from './eventList/Cancelled';
import CCCompleted from './eventList/Completed';
import CCOngoing from './eventList/Ongoing';
import CCPostponed from './eventList/Postponed';
import CCUpcoming from './eventList/Upcoming';

const CC_Event: React.FC<DrawerScreenProps<any>> = ({navigation}) => {
  const layout = useWindowDimensions();
  const dispatch = useAppDispatch();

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
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const statusOptions = [
    {id: 'ongoing', label: 'Ongoing'},
    {id: 'upcoming', label: 'Upcoming'},
    {id: 'completed', label: 'Completed'},
    {id: 'postponed', label: 'Postponed'},
    {id: 'cancelled', label: 'Cancelled'},
  ];
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
  const eventModeOptions = [
    {id: 'online', label: 'Online'},
    {id: 'offline', label: 'Offline'},
  ];
  const [selectedEventMode, setSelectedEventMode] = useState<string[]>([]);
  const [events, setEvents] = useState<any>({});
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [dateSelected, setDateSelected] = useState(new Date());
  const [isEventModalVisible, setIsEventModalVisible] = useState(false);
  const [selectedEventList, setSelectedEventList] = useState([]);
  const [moreOptionVisible, setMoreOptionVisible] = useState<string | null>(
    null,
  );
  const [eventList, setEventList] = useState<any[]>([]);
  const [isCalendarVisible, setIsCalendarVisible] = useState(true);
  const [isWeekly, setIsWeekly] = useState(false);
  const eventSections = [
    {label: 'Ongoing Events', status: 'ongoing'},
    {label: 'Upcoming Events', status: 'upcoming'},
    {label: 'Completed Events', status: 'completed'},
    {label: 'Postponed Events', status: 'postponed'},
    {label: 'Cancelled Events', status: 'cancelled'},
  ];

  // ref
  const tabBarScrollViewRef = useRef<ScrollView | null>(null);

  const getCalendarEventDetails = useCallback(() => {
    const query = {
      year: moment(dateSelected).format('YYYY'),
      month: moment(dateSelected).format('MM'),
    };
    dispatch(
      getCCEventCalendarRequest({
        query: query,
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
      getCCEventListByDateRequest({
        data: {
          date: moment(dateSelected).format('YYYY-MM-DD'),
          search: searchText,
          status: selectedStatus.map((item: string) => item).join(',') || '',
          eventMode:
            selectedEventMode.map((item: string) => item).join(',') || '',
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

  const toggleEventModeSelection = (label: string) => {
    setSelectedEventMode(prev =>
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
            moreOptionVisible={moreOptionVisible}
            setMoreOptionVisible={setMoreOptionVisible}
          />
        );
      case 'second':
        return (
          <CCOngoing
            searchText={searchText}
            eventList={eventLists.ongoing}
            setEventLists={setEventLists}
            setNoOfItems={setNoOfItems}
            moreOptionVisible={moreOptionVisible}
            setMoreOptionVisible={setMoreOptionVisible}
          />
        );
      case 'third':
        return (
          <CCUpcoming
            searchText={searchText}
            eventList={eventLists.upcoming}
            setEventLists={setEventLists}
            setNoOfItems={setNoOfItems}
            moreOptionVisible={moreOptionVisible}
            setMoreOptionVisible={setMoreOptionVisible}
          />
        );
      case 'fourth':
        return (
          <CCCompleted
            searchText={searchText}
            eventList={eventLists.completed}
            setEventLists={setEventLists}
            setNoOfItems={setNoOfItems}
            moreOptionVisible={moreOptionVisible}
            setMoreOptionVisible={setMoreOptionVisible}
          />
        );
      case 'fifth':
        return (
          <CCPostponed
            searchText={searchText}
            eventList={eventLists.postponed}
            setEventLists={setEventLists}
            setNoOfItems={setNoOfItems}
            moreOptionVisible={moreOptionVisible}
            setMoreOptionVisible={setMoreOptionVisible}
          />
        );
      case 'sixth':
        return (
          <CCCancelled
            searchText={searchText}
            eventList={eventLists.cancelled}
            setEventLists={setEventLists}
            setNoOfItems={setNoOfItems}
            moreOptionVisible={moreOptionVisible}
            setMoreOptionVisible={setMoreOptionVisible}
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
    return (
      <View style={styles.tabBarContainer}>
        <ScrollView
          horizontal
          ref={tabBarScrollViewRef}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{paddingHorizontal: moderateScale(20)}}>
          {props.navigationState.routes.map((route: any, i: any) => {
            const isActive = props.navigationState.index === i;
            let count;
            if (i === 0) count = noOfItems.all;
            else if (i === 1) count = noOfItems.ongoing;
            else if (i === 2) count = noOfItems.upcoming;
            else if (i === 3) count = noOfItems.completed;
            else if (i === 4) count = noOfItems.postponed;
            else count = noOfItems.cancelled;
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
                      {formatCount(count)}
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

  const onChangeDate = (selectedDate: Date | undefined) => {
    if (selectedDate) {
      setDateSelected(selectedDate);
    }
    setShowMonthPicker(false);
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
              navigation.navigate('cc_eventDetails_fieldOfficer', {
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
                  let statusBgColor = '';
                  let statusTextColor = '';
                  if (event?.status == 'ongoing') {
                    statusBgColor = COLORS.orange_8;
                    statusTextColor = COLORS.orange_6;
                  } else if (event?.status == 'upcoming') {
                    statusBgColor = COLORS.green_12;
                    statusTextColor = COLORS.green_13;
                  } else if (event?.status == 'completed') {
                    statusBgColor = COLORS.blue_12;
                    statusTextColor = COLORS.blue_13;
                  } else if (event?.status == 'cancelled') {
                    statusBgColor = COLORS.red_13;
                    statusTextColor = COLORS.red_12;
                  } else if (event?.status == 'postponed') {
                    statusBgColor = COLORS.blue_1;
                    statusTextColor = COLORS.blue_19;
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
                        style={[
                          FONTS.txtStyleFuturaMedium(4.44, statusTextColor),
                          {textTransform: 'capitalize'},
                        ]}>
                        {event?.status}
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

  const renderDayComponent = (date: any) => {
    const today = moment().format('YYYY-MM-DD');
    const currentDate = date?.dateString;
    const isToday = currentDate === today;
    const isFirstWeek = isCalendarVisible
      ? moment(date?.dateString).week() === moment(dateSelected).week()
      : moment(date?.dateString).day() === 6;
    const isSelectedDate = moment(date?.dateString).isSame(
      moment(dateSelected),
      'day',
    );

    if (!isFirstWeek && isCalendarVisible) return null;

    return (
      <View>
        <View style={styles.dayContainer}>
          <TouchableOpacity
            style={[
              styles.dateStyle,
              {
                borderColor:
                  isToday || isSelectedDate ? COLORS.primary : 'transparent',
                borderWidth: isToday || isSelectedDate ? 1 : 0,
                backgroundColor: isSelectedDate ? COLORS.red_10 : COLORS.white,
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
    return (
      <CCEventCard
        item={event}
        moreOptionVisible={moreOptionVisible}
        setMoreOptionVisible={setMoreOptionVisible}
        setEventList={setEventList}
      />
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
    return (
      <TouchableOpacity
        style={styles.eventCardContainer}
        onPress={() => {
          setIsEventModalVisible(false);
          navigation.navigate('cc_eventDetails_fieldOfficer', {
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
                item?.location,
              )}
              {text('Event ID: ', item?.eventId ?? '')}
            </View>
          </View>
          <View
            style={{
              justifyContent: 'center',
            }}>
            {(() => {
              let statusBgColor = COLORS.yellow_2;
              if (item?.status == 'completed') {
                statusBgColor = COLORS.green_6;
              } else if (item?.status == 'upcoming') {
                statusBgColor = COLORS.orange_6;
              } else if (item?.status == 'ongoing') {
                statusBgColor = COLORS.orange_11;
              } else if (item?.status == 'postponed') {
                statusBgColor = COLORS.blue_19;
              }
              return (
                <View
                  style={[
                    styles.statusContainer_1,
                    {
                      backgroundColor: statusBgColor,
                    },
                  ]}>
                  <Text style={FONTS.txtStyleFuturaRegular(12, COLORS.white)}>
                    {formatString(item?.status)}
                  </Text>
                </View>
              );
            })()}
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
      setSelectedEventMode([]);
      setDateSelected(new Date());
      setEvents([]);
      setEventList([]);
    }, []),
  );

  useEffect(() => {
    setEvents([]);
    setEventList([]);
    getCalendarEventDetails();
    getEventList();
  }, [dateSelected]);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setEventList([]);
      getEventList(); // fetch new search result
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchText]);

  useEffect(() => {
    setMoreOptionVisible(null);
  }, [index]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={<MainHeader navigation={navigation} />}
      bodyChildren={
        <>
          <View style={styles.container}>
            <View style={styles.container_1}>
              <View style={styles.optionContainer}>
                <Text style={styles.eventTxt}>Event</Text>
                <TouchableOpacity
                  activeOpacity={0.5}
                  style={styles.addBtnContainer}
                  onPress={() => {
                    navigation.navigate('cc_addEvent_fieldOfficer');
                  }}>
                  <Add />
                  <Text style={FONTS.txtStyleFuturaSemiBold(14, COLORS.white)}>
                    Add
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={{marginTop: moderateScale(10)}}>
                <InputField
                  inputStyle={{height: '100%'}}
                  inputBoxStyle={{height: verticalScale(40)}}
                  placeholder="Search Event"
                  placeholderTextColor={COLORS.gray_1}
                  value={searchText}
                  onChange={value => setSearchText(value)}
                  leftIcon={<Search />}
                />
              </View>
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
                          <DownArrow height={15} width={15} />
                        </TouchableOpacity>
                      </View>
                      <View style={styles.rightSideContainer}>
                        <View>
                          <TouchableOpacity
                            activeOpacity={0.5}
                            hitSlop={15}
                            onPress={() => setIsFilterModalVisible(true)}>
                            <Filter height={15} width={15} />
                          </TouchableOpacity>
                        </View>
                        <TouchableOpacity
                          activeOpacity={0.5}
                          hitSlop={15}
                          onPress={() => {
                            setIsWeekly(!isWeekly);
                            setIsCalendarVisible(!isCalendarVisible);
                          }}>
                          {!isWeekly ? (
                            <UpArrow height={12} width={12} />
                          ) : (
                            <DownArrow1 height={12} width={12} />
                          )}
                        </TouchableOpacity>
                      </View>
                    </View>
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
                setMoreOptionVisible(null);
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
              const isChecked = selectedStatus.includes(item.id);
              return (
                <TouchableOpacity
                  activeOpacity={0.5}
                  style={styles.checkboxcontainer}
                  onPress={() => toggleStatusSelection(item.id)}
                  key={item.id}>
                  {isChecked ? <CheckBox /> : <UnCheckBox />}
                  <Text style={styles.labelStyle}>{item.label}</Text>
                </TouchableOpacity>
              );
            })}

            {/* Event Mode */}
            <Text style={styles.title}>Event Mode</Text>
            {eventModeOptions?.map((item: any) => {
              const isChecked = selectedEventMode.includes(item.id);
              return (
                <TouchableOpacity
                  activeOpacity={0.5}
                  style={styles.checkboxcontainer}
                  onPress={() => toggleEventModeSelection(item?.id)}
                  key={item?.id}>
                  {isChecked ? <CheckBox /> : <UnCheckBox />}
                  <Text style={styles.labelStyle}>{item?.label}</Text>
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
          <DateTimePickerModal
            pickerStyleIOS={{
              alignSelf: 'center',
            }}
            isVisible={showMonthPicker}
            mode="date"
            onConfirm={onChangeDate}
            onCancel={() => {
              setShowMonthPicker(false);
            }}
            date={dateSelected ? new Date(dateSelected) : new Date()}
            display="inline"
          />
        </>
      }
    />
  );
};

export default CC_Event;
