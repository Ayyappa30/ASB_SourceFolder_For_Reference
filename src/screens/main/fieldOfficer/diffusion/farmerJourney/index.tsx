// Core
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// Styles
import {COLORS, FONTS} from '../../../../../themes';
import {styles} from './styles';

// Routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../routes';

// utility
import {formatString, getInitials} from '../../../../../utility/common';

// Redux
import {useAppDispatch} from '../../../../../redux/hooks';
import {
  getParticipantJourneyEventListRequest,
  getParticipantsJourneyListRequest,
} from '../../../../../redux/slices/main/fieldOfficer/diffusion/participantJourneyModuleSlice';

// SVG Icons
import SelectEvent from '../../../../../assets/svg/training/selectEvent.svg';

// Custom components
import BaseContainer from '../../../../../components/baseContainer';
import CustomDropdown from '../../../../../components/dropdown';
import {MainHeader} from '../../../../../components/header';
import {NoParticipant} from '../../../../../components/noDataFound';

const Details = ({label, value}: {label: string; value: string}) => {
  return (
    <View style={styles.detailsContainer}>
      <View style={styles.flex1}>
        <Text style={[FONTS.txtStyleFuturaMedium(13, COLORS.black)]}>
          {label}
        </Text>
      </View>
      <View style={styles.detailsRightContainer}>
        <Text style={[FONTS.txtStyleFuturaRegular(13, COLORS.gray_6)]}>
          {value}
        </Text>
      </View>
    </View>
  );
};

const ParticipantsJourneyItem = ({
  item,
  navigation,
}: {
  item: any;
  navigation: any;
}) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <TouchableOpacity
      onPress={() => {
        navigation?.navigate('diffusion_farmerJourneyDetails_fieldOfficer', {
          data: item,
        });
      }}
      style={styles.participantsRootContainer}>
      <View style={styles.participantHeaderContainer}>
        <View style={styles.participantHeaderLeftContainer}>
          <View style={styles.letterProfile}>
            <Text style={[FONTS.txtStyleFuturaMedium(15, COLORS.black)]}>
              {getInitials(item?.participantName)}
            </Text>
          </View>
          {/* <FastImage
              source={{
                uri: 'https://picsum.photos/50',
                priority: FastImage.priority.high,
                cache: FastImage.cacheControl.immutable,
              }}
              style={styles.profile}
            /> */}
          <View style={styles.nameContainer}>
            <Text style={[FONTS.txtStyleFuturaMedium(15, COLORS.black_3)]}>
              {formatString(item?.participantName)}
            </Text>
            {item?.participantICNumber && (
              <Text style={[FONTS.txtStyleFuturaRegular(13, COLORS.gray_6)]}>
                IC: {item?.participantICNumber}
              </Text>
            )}
          </View>
        </View>
        <View style={styles.participantStatusContainer}>
          {item?.latestFarmerJourney?.status && (
            <View style={styles.statusBg}>
              <Text
                style={[
                  FONTS.txtStyleFuturaSemiBold(9, COLORS.brown_1),
                  styles.status,
                ]}>
                {formatString(item?.latestFarmerJourney?.status)}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Show More / Show Less Section */}
      {showDetails && (
        <View style={styles.detailsRootContainer}>
          {/* <Details label="Farm ID" value={item?.farm[0]?.farmID} /> */}
          {/* <Details label="Location" value={item?.participantLocation} /> */}
          <Details label="Organisation" value={item?.organisation} />
          <Details label="Phone" value={item?.participantMobileNumber} />
        </View>
      )}

      <TouchableOpacity
        style={styles.showTextContainer}
        onPress={() => setShowDetails(!showDetails)}>
        <Text
          style={[
            FONTS.txtStyleFuturaMedium(13, COLORS.blue_4),
            styles.showText,
          ]}>
          {showDetails ? 'Show Less' : 'Show More'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const Diffusion_ParticipantsJourneyList: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  // States
  const [eventList, setEventList] = useState<any[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<any>('');
  const [searchValue, setSearchValue] = useState('');
  const [participantsJourneyList, setParticipantsJourneyList] = useState<any[]>(
    [],
  );
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = () => {
    if (!loading && hasMore && selectedEvent) {
      setPage(prev => prev + 1);
    }
  };

  const getEventList = async () => {
    dispatch(
      getParticipantJourneyEventListRequest({
        data: {},
        async callBack(response: any) {
          const events = response?.data?.map(
            ({eventName, id}: {eventName: string; id: number}) => ({
              value: id,
              label: eventName,
            }),
          );
          setEventList(events);
          setSelectedEvent(events[0]?.value);
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    ).finally(() => {
      setLoading(false);
    });
  };

  const getParticipantsJourneyList = async (
    targetPage = 1,
    isFresh = false,
  ) => {
    if (loading || (!hasMore && !isFresh)) return;

    setLoading(true);

    dispatch(
      getParticipantsJourneyListRequest({
        data: {
          page: targetPage,
          search: searchValue,
          id: selectedEvent,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setParticipantsJourneyList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    ).finally(() => {
      setLoading(false);
    });
  };

  const renderItem = ({item}: {item: any}) => (
    <ParticipantsJourneyItem item={item} navigation={navigation} />
  );

  // useEffect(() => {
  //   const delayDebounce = setTimeout(() => {
  //     setPage(1);
  //     setHasMore(true);
  //     setParticipantsJourneyList([]);
  //     getParticipantsJourneyList(1, true); // fetch new search result
  //   }, 500);

  //   return () => clearTimeout(delayDebounce);
  // }, [searchValue]);

  useEffect(() => {
    getEventList();
  }, []);

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    setParticipantsJourneyList([]);
    selectedEvent && getParticipantsJourneyList(1, true);
  }, [selectedEvent]);

  useEffect(() => {
    if (page !== 1) getParticipantsJourneyList(page);
  }, [page]);

  return (
    <BaseContainer
      headerChildStyle={styles.header}
      bodyChildrenStyle={styles.bodyChildren}
      headerChild={<MainHeader navigation={navigation} />}
      bodyChildren={
        <>
          <View style={styles.container}>
            <View style={styles.headerContainer}>
              <Text style={styles.listHeaderText}>Participant Journey</Text>
            </View>
            <CustomDropdown
              data={eventList}
              value={selectedEvent}
              onChange={item => setSelectedEvent(item?.value)}
              containerStyle={styles.dropdownContainer}
              selectedTextStyle={FONTS.txtStyleFuturaRegular(
                14,
                COLORS.primary,
              )}
              search
              iconStyle={{tintColor: COLORS.primary}}
              leftIcon={<SelectEvent />}
              placeholder="Select Event"
            />
          </View>
          <FlatList
            data={participantsJourneyList}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListEmptyComponent={!loading ? <NoParticipant /> : null}
            ListFooterComponent={
              loading ? (
                <ActivityIndicator size="small" color={COLORS.primary} />
              ) : null
            }
          />
        </>
      }
    />
  );
};

export default Diffusion_ParticipantsJourneyList;
