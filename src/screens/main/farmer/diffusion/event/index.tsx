// core
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Platform,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {Calendar, LocaleConfig} from 'react-native-calendars';
import {moderateScale, scale} from 'react-native-size-matters';

// navigations
import {DrawerScreenProps} from '@react-navigation/drawer';
import {useFocusEffect} from '@react-navigation/native';

// styles and themes
import {COLORS, FONTS, IMAGES} from '../../../../../themes';
import {styles} from './styles';

// redux
import {useAppDispatch, useAppSelector} from '../../../../../redux/hooks';
import {getScheduledEventListRequest_farmer} from '../../../../../redux/slices/main/farmer/diffusion/eventModuleSlice';

// utility
import {formatString, screenHeight} from '../../../../../utility/common';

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

// custom components
import BaseContainer from '../../../../../components/baseContainer';
import Button from '../../../../../components/button';
import CrazyModal from '../../../../../components/crazyModal';
import {NavigationHeader} from '../../../../../components/header';
import InputField from '../../../../../components/inputField';
import IntimationText from '../../../../../components/intimationText';
import FarmerEventCard from '../component/eventCard/farmerEventCard';

const EmptyComponent = ({bottomLoader}: {bottomLoader: boolean}) => {
  if (bottomLoader) return;
  return (
    <View style={styles.emptyContainer}>
      <IntimationText type="default" message="No Data Found" />
    </View>
  );
};

const DiffusionFarmer_Event: React.FC<DrawerScreenProps<any>> = ({
  navigation,
}) => {
  const layout = useWindowDimensions();
  const dispatch = useAppDispatch();
  const {farmerDetails} = useAppSelector(state => state?.home);
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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
  const [events, setEvents] = useState<any>({});
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [dateSelected, setDateSelected] = useState(new Date());
  const [isEventModalVisible, setIsEventModalVisible] = useState(false);
  const [selectedEventList, setSelectedEventList] = useState([]);
  const [eventList, setEventList] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [isCalendarVisible, setIsCalendarVisible] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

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

  const onChangeDate = (event: any, selectedDate: Date | undefined) => {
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
        },
      ],
    };
    return <FarmerEventCard item={event} />;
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
              navigation.navigate('farmerEventDetails', {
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
          navigation.navigate('farmerEventDetails', {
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

  const getScheduledEventList = async (
    targetPage = 1,
    isFresh = false,
    search = '',
  ) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;
    setBottomLoader(true);

    const payload = {
      partcipantId: farmerDetails?.id,
      date: moment(dateSelected).format('YYYY-MM-DD'),
      search: search,
      status: farmerDetails?.id
        ? selectedStatus.map((item: string) => item).join(',')
        : 'ongoing,upcoming',
      category: selectedCategory.map((item: string) => item).join(',') || '',
      page: targetPage,
      calenderViewStatus: !!farmerDetails?.id,
    };
    console.log('payload', payload);

    dispatch(
      getScheduledEventListRequest_farmer({
        data: payload,
        async callBack(response: any) {
          console.log('RESPONSE', response);

          const groupedEvents: any = {};
          const newData =
            Array.isArray(response?.result?.eventsOnDate?.data) &&
            response?.result?.eventsOnDate?.data?.length > 0
              ? response?.result?.eventsOnDate?.data
              : [];
          const meta = response?.result?.eventsOnDate?.meta;

          const today = moment().startOf('day');
          const filteredGrouped = response?.result?.eventsGroupedByDate?.filter(
            (event: any) =>
              moment(event.date).startOf('day').isSameOrAfter(today),
          );

          filteredGrouped?.forEach((event: any) => {
            const eventDate = moment(event.date).format('YYYY-MM-DD');

            if (groupedEvents[eventDate]) {
              groupedEvents[eventDate].push(event?.eventDetails);
            } else {
              groupedEvents[eventDate] = [event?.eventDetails];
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
      setPage(1);
      setHasMore(true);
      setDateSelected(new Date());
      setEvents([]);
      setEventList([]);
      getScheduledEventList(1, true, searchText);
    }, [farmerDetails]),
  );

  const onChangeText = (value: string) => {
    setSearchText(value);
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    debounceTimeoutRef.current = setTimeout(() => {
      setPage(1);
      setHasMore(true);
      setEventList([]);
      getScheduledEventList(1, true, value); // fetch new search result
    }, 500);
  };

  useEffect(() => {
    if (page !== 1) getScheduledEventList(page, false, searchText);
  }, [page]);

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    setEvents([]);
    setEventList([]);
    getScheduledEventList(1, true);
  }, [dateSelected]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      getScheduledEventList(1, true); // fetch new search result
    }, 1500);
  }, []);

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

            {/* {isListView ? (
              <DiffusionAll searchText={searchText} />
            ) : ( */}
            <ScrollView
              style={styles.container}
              nestedScrollEnabled={true}
              contentContainerStyle={{flexGrow: 1}}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }>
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
                      {farmerDetails?.id && (
                        <TouchableOpacity
                          activeOpacity={0.5}
                          hitSlop={15}
                          onPress={() => setIsFilterModalVisible(true)}>
                          <Filter />
                        </TouchableOpacity>
                      )}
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
                <View style={{height: screenHeight * 0.75}}>
                  <FlatList
                    contentContainerStyle={styles.contentContainer}
                    data={eventList}
                    renderItem={renderEvent}
                    keyExtractor={item => item.id}
                    onEndReached={loadMore}
                    onEndReachedThreshold={0.5}
                    nestedScrollEnabled={true}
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
                  />
                </View>
              </View>
            </ScrollView>
            {/* )} */}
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
              const isChecked = selectedCategory.includes(item.label);
              return (
                <TouchableOpacity
                  activeOpacity={0.5}
                  style={styles.checkboxcontainer}
                  onPress={() => toggleCategorySelection(item?.label)}
                  key={item?.id}>
                  {isChecked ? <CheckBox /> : <UnCheckBox />}
                  <Text style={styles.labelStyle}>{item?.label}</Text>
                </TouchableOpacity>
              );
            })}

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

export default DiffusionFarmer_Event;
