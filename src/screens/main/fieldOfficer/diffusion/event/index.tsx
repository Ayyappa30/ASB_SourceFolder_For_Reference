// core
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator,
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
import {getScheduledEventListRequest} from '../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';

// utility
import {formatString, screenHeight} from '../../../../../utility/common';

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
import BaseContainer from '../../../../../components/baseContainer';
import Button from '../../../../../components/button';
import CrazyModal from '../../../../../components/crazyModal';
import EventCard from '../../../../../components/eventCard';
import {EmptyComponent} from '../../../../../components/flatlistEmptyComponents';
import {MainHeader} from '../../../../../components/header';
import InputField from '../../../../../components/inputField';
import DiffusionAll from './eventList/All';
import DiffusionCancelled from './eventList/Cancelled';
import DiffusionCompleted from './eventList/Completed';
import DiffusionOngoing from './eventList/Ongoing';
import DiffusionPostponed from './eventList/Postponed';
import DiffusionUpcoming from './eventList/Upcoming';

const Diffusion_Event: React.FC<DrawerScreenProps<any>> = ({navigation}) => {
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
  const categoryOptions = [
    {id: 'diffusion', label: 'Diffusion'},
    {id: 'traceability_and_verification', label: 'Traceability & Verification'},
    {id: 'certification_and_compliance', label: 'Certification & Compliance'},
    {id: 'livelihood_improvement', label: 'Livelihood Improvement'},
  ];
  const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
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
  const [page, setPage] = useState(1);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [isCalendarVisible, setIsCalendarVisible] = useState(true);
  const [isWeekly, setIsWeekly] = useState(false);

  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const tabBarScrollViewRef = useRef<ScrollView | null>(null);

  // Toggle selection for individual items
  const toggleStatusSelection = (label: string) => {
    setSelectedStatus(prev =>
      prev.includes(label)
        ? prev.filter(item => item !== label)
        : [...prev, label],
    );
  };
  const toggleCategorySelection = (label: string) => {
    setSelectedCategory(prev =>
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
          <DiffusionAll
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
          <DiffusionOngoing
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
          <DiffusionUpcoming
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
          <DiffusionCompleted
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
          <DiffusionPostponed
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
          <DiffusionCancelled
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
    if (event.type === 'dismissed') {
      setShowMonthPicker(false);
      return;
    }

    if (selectedDate) {
      setDateSelected(selectedDate);
    }
    setShowMonthPicker(false);
  };

  const renderEvent = ({item}: any) => {
    const event = {
      ...item?.event,
      eventDetails: [
        {
          eventDate: item?.eventDate,
          eventTime: item?.eventTime,
          eventModule: item?.eventModule,
        },
      ],
      selectedDate: moment(item?.eventDate).format("YYYY-MM-DD")
    };
    return (
      <EventCard
        item={event}
        moreOptionVisible={moreOptionVisible}
        setMoreOptionVisible={setMoreOptionVisible}
        setEventList={setEventList}
      />
    );
  };

  const renderEventBadge = (day: any) => {
    const dayEvents = events[day.dateString] ?? [];
    if (!dayEvents.length) return null;

    return (
      <View style={styles.space}>
        {dayEvents[0].slice(0, 2).map((event: any, index: number) => {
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
          }
          return (
            <TouchableOpacity
              key={index?.toString()}
              activeOpacity={0.5}
              style={styles.eventContainer}
              onPress={() =>
                navigation.navigate('diffusion_eventDetails_fieldOfficer', {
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
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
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
    return (
      <TouchableOpacity
        style={styles.eventCardContainer}
        onPress={() => {
          setIsEventModalVisible(false);
          navigation.navigate('diffusion_eventDetails_fieldOfficer', {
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
              let backgroundColor;
              if (item?.status == 'completed') {
                backgroundColor = COLORS.green_6;
              } else if (item?.status == 'upcoming') {
                backgroundColor = COLORS.orange_6;
              } else if (item?.status == 'ongoing') {
                backgroundColor = COLORS.orange_11;
              } else if (item?.status == 'postponed') {
                backgroundColor = COLORS.blue_19;
              } else {
                backgroundColor = COLORS.yellow_2;
              }
              return (
                <View
                  style={[
                    styles.statusContainer_1,
                    {
                      backgroundColor,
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

  const handleFilter = () => {
    setPage(1);
    setHasMore(true);
    setEventList([]);
    setIsFilterModalVisible(false);
    getScheduledEventList(1, true);
  };

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const getScheduledEventList = async (targetPage = 1, isFresh = false) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;
    setBottomLoader(true);

    const payload = {
      date: moment(dateSelected).format('YYYY-MM-DD'),
      search: searchText,
      status: selectedStatus.map((item: string) => item).join(',') || '',
      category: selectedCategory.map((item: string) => item).join(',') || '',
      eventMode: selectedEventMode.map((item: string) => item).join(',') || '',
      page: targetPage,
    };

    dispatch(
      getScheduledEventListRequest({
        data: payload,
        async callBack(response: any) {
          const groupedEvents: any = {};
          const newData = response?.result?.eventsOnDate?.data ?? [];
          const meta = response?.result?.eventsOnDate?.meta;

          const selectedMonth = moment(dateSelected).format('YYYY-MM');
          response?.result?.eventsGroupedByDate?.forEach((event: any) => {
            const eventDate = moment(event.date).format('YYYY-MM-DD');
            const eventMonth = moment(event.date).format('YYYY-MM');

            if (eventMonth === selectedMonth) {
              const details = {
                ...event?.eventDetails,
                eventDetails: [
                  {
                    eventDate: event.date,
                  },
                ],
                selectedDate: moment(event.date).format("YYYY-MM-DD"),
              };
              if (groupedEvents[eventDate]) {
                groupedEvents[eventDate].push(details);
              } else {
                const eventDetailsArray = event?.eventDetails?.map(
                  (item: any) => ({
                    ...item,
                    eventDetails: [
                      {
                        eventDate: event.date,
                      },
                    ],
                    selectedDate: moment(event.date).format("YYYY-MM-DD"),
                  }),
                );

                groupedEvents[eventDate] = [eventDetailsArray];
              }
            }
          });

          setEvents(groupedEvents);

          setHasMore(meta?.hasNextPage ?? false);
          setEventList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    ).finally(() => {
      setBottomLoader(false);
    });
  };

  useFocusEffect(
    useCallback(() => {
      setSearchText('');
      setSelectedStatus([]);
      setSelectedCategory([]);
      setSelectedEventMode([]);
      setPage(1);
      setHasMore(true);
      setDateSelected(new Date());
      setEvents([]);
      setEventList([]);
      getScheduledEventList(1, true);
    }, []),
  );

  useEffect(() => {
    if (page !== 1 && hasMore) getScheduledEventList(page);
  }, [page]);

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    setEvents([]);
    setEventList([]);
    getScheduledEventList(1, true);
  }, [dateSelected]);

  useEffect(() => {
    setMoreOptionVisible(null);
  }, [index]);

  const onChangeText = (value: string) => {
    setSearchText(value);
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    debounceTimeoutRef.current = setTimeout(() => {
      setPage(1);
      setHasMore(true);
      setEventList([]);
      getScheduledEventList(1, true); // fetch new search result
    }, 500);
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
                    navigation.navigate('diffusion_addEvent_fieldOfficer');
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
                  onChange={onChangeText}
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
                        <TouchableOpacity
                          activeOpacity={0.5}
                          hitSlop={15}
                          onPress={() => setIsFilterModalVisible(true)}>
                          <Filter height={15} width={15} />
                        </TouchableOpacity>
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
                  <View style={{height: screenHeight * 0.75}}>
                    <FlatList
                      contentContainerStyle={styles.contentContainer}
                      data={eventList}
                      renderItem={renderEvent}
                      keyExtractor={item => item.id}
                      onEndReached={loadMore}
                      onEndReachedThreshold={0.5}
                      ListEmptyComponent={
                        <EmptyComponent bottomLoader={bottomLoader} />
                      }
                      ListFooterComponent={
                        bottomLoader ? (
                          <ActivityIndicator
                            size="small"
                            color={COLORS.primary}
                          />
                        ) : null
                      }
                      nestedScrollEnabled={true}
                    />
                  </View>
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
            {/* Category */}
            <Text style={styles.title}>Category</Text>
            {categoryOptions?.map((item: any) => {
              const isChecked = selectedCategory.includes(item.id);
              return (
                <TouchableOpacity
                  activeOpacity={0.5}
                  style={styles.checkboxcontainer}
                  onPress={() => toggleCategorySelection(item.id)}
                  key={item.id}>
                  {isChecked ? <CheckBox /> : <UnCheckBox />}
                  <Text style={styles.labelStyle}>{item?.label}</Text>
                </TouchableOpacity>
              );
            })}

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
                showsVerticalScrollIndicator={false}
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

export default Diffusion_Event;
