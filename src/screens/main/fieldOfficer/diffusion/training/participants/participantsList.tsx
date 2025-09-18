import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, Text, View} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// Routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// Redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  getTrainingEventListRequest,
  getTrainingParticipantsListRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/trainingModuleSlice';

// Styles
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// SVG Icons
import SelectEvent from '../../../../../../assets/svg/training/selectEvent.svg';

// Custom components
import BaseContainer from '../../../../../../components/baseContainer';
import CustomDropdown from '../../../../../../components/dropdown';
import FarmerCard from '../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import {NavigationHeader} from '../../../../../../components/header';
import {NoParticipant} from '../../../../../../components/noDataFound';
import {dropDownDataRearange} from '../../../../../../utility/common';

const Diffusion_TrainingParticipantsList: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  // States
  const [eventList, setEventList] = useState<any[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<any>('');
  const [trainingParticipantsList, setTrainingParticipantsList] = useState<
    any[]
  >([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(false);

  const loadMore = () => {
    if (!loading && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const getEventList = async () => {
    setLoading(true);
    dispatch(
      getTrainingEventListRequest({
        data: {status: ''},
        async callBack(response: any) {
          const events = response?.data?.map(
            ({eventName, id}: {eventName: string; id: number}) => ({
              value: id,
              label: eventName,
            }),
          );
          setEventList(events);
          setSelectedEvent(events[0]?.value);
          fetchTrainingParticipantsList(1, true, events[0]?.value);
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
          setLoading(false);
        },
      }),
    ).finally(() => {
      setLoading(false);
    });
  };

  const fetchTrainingParticipantsList = async (
    targetPage = 1,
    isFresh = false,
    search = '',
  ) => {
    if (loading || (!hasMore && !isFresh)) return;

    setLoading(true);

    dispatch(
      getTrainingParticipantsListRequest({
        data: {
          searchValue: '',
          page: targetPage,
          eventId: search,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setTrainingParticipantsList(prev =>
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

  const renderHeader = () => {
    return <FarmerListHeader noOfFarmer={trainingParticipantsList?.length} />;
  };

  const renderItem = ({item}: any) => {
    const data = {
      ...item,
      progress: item?.diffusionCompletionPercentage,
      status: '',
    };
    return (
      <FarmerCard
        item={data}
        navigationTo={() =>
          navigation.navigate(
            'diffusion_trainingParticipantsDetails_fieldOfficer',
            {data: item},
          )
        }
        showRightTile={
          <View style={styles.statusBox}>
            <Text style={styles.statusText}>
              Event Date:{' '}
              {moment(item?.event?.eventDate ?? item?.event?.createdAt).format(
                'MMM DD',
              )}
            </Text>
            <Text style={styles.statusText}>
              Event ID: {item?.event?.eventId}
            </Text>
          </View>
        }
      />
    );
  };

  useEffect(() => {
    getEventList();
  }, []);

  useEffect(() => {
    if (page !== 1) {
      fetchTrainingParticipantsList(page, false, selectedEvent);
    }
  }, [page]);

  const onChangeDropDown = (item: any) => {
    const reArangeData = dropDownDataRearange(eventList, item);
    setEventList(reArangeData);
    setSelectedEvent(item?.value);
    setPage(1);
    setHasMore(false);
    setTrainingParticipantsList([]);
    fetchTrainingParticipantsList(1, true, item?.value);
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Participants" navigation={navigation} />
      }
      bodyChildren={
        <View style={{flex: 1, padding: moderateScale(20)}}>
          <View style={styles.container_2}>
            <CustomDropdown
              data={eventList}
              value={selectedEvent}
              onChange={onChangeDropDown}
              containerStyle={styles.dropdownContainer}
              selectedTextStyle={FONTS.txtStyleFuturaRegular(
                14,
                COLORS.primary,
              )}
              iconStyle={{tintColor: COLORS.primary}}
              leftIcon={<SelectEvent />}
              placeholder="Select Event"
              search
            />
          </View>
          <View style={{flex: 1}}>
            <View style={styles.farmerListContainer}>
              <FlatList
                data={trainingParticipantsList}
                keyExtractor={item => item.id.toString()}
                stickyHeaderIndices={[0]}
                ListHeaderComponent={renderHeader}
                renderItem={renderItem}
                nestedScrollEnabled={true}
                onEndReached={loadMore}
                onEndReachedThreshold={0.5}
                ListEmptyComponent={!loading ? <NoParticipant /> : null}
                ListFooterComponent={
                  loading ? (
                    <ActivityIndicator size="small" color={COLORS.primary} />
                  ) : null
                }
              />
            </View>
          </View>
        </View>
      }
    />
  );
};

export default Diffusion_TrainingParticipantsList;
