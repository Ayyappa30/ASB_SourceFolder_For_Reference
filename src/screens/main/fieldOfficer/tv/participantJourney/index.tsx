// core
import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';
import {styles} from './styles';

// routes
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../routes';

// svg Icons
import ModalClose from '../../../../../assets/svg/modal/close.svg';
import Filter from '../../../../../assets/svg/participantsJourney/filter.svg';
import Search from '../../../../../assets/svg/participantsJourney/search.svg';

// custom components
import BaseContainer from '../../../../../components/baseContainer';
import Button from '../../../../../components/button';
import CrazyModal from '../../../../../components/crazyModal';
import CustomDropdown from '../../../../../components/dropdown';
import {NavigationHeader} from '../../../../../components/header';
import InputField from '../../../../../components/inputField';
import IntimationText from '../../../../../components/intimationText';
import ParticipantJourneyCard from '../../../../../components/participantJourneyCard';
import {useAppDispatch} from '../../../../../redux/hooks';
import {
  getTvParticipantNameAndFarmIdWithIdRequest,
  getTvParticipantsIdListRequest,
  getTvParticipantsJourneyListRequest,
} from '../../../../../redux/slices/main/fieldOfficer/tv/farmerJourneySlice';

const EmptyComponent = () => {
  return (
    <View
      style={{
        alignItems: 'center',
        marginTop: '10%',
      }}>
      <IntimationText type="default" message="No Data Found" />
    </View>
  );
};
const ListFooterComponent = ({loading}: {loading: boolean}) =>
  loading ? <ActivityIndicator size="small" color={COLORS.primary} /> : null;

const TV_ParticipantJourney: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();

  // states
  const [participantsJourneyList, setParticipantsJourneyList] = useState(
    Array.from({length: 10}, (_, i) => ({id: (i + 1).toString()})),
  );
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [searchValue, setSearchValue] = useState('');
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filterQuery, setFilterQuery] = useState({
    name: '',
    participantId: '',
    farmId: '',
  });
  const [participantIdList, setParticipantIdList] = useState([]);
  const [participantIdError, setParticipantIdError] = useState('');

  // 🔹 Initial load
  useFocusEffect(
    useCallback(() => {
      setPage(1);
      setHasMore(true);
      setParticipantsJourneyList([]);
      fetchParticipantJourneyList(1, true);
      setSearchValue('');
      setFilterQuery(prev => ({
        ...prev,
        name: '',
        farmId: '',
        participantId: '',
      }));
    }, []),
  );

  useEffect(() => {
    getTvParticipantsIdList();
  }, []);

  const getTvParticipantsIdList = () => {
    dispatch(
      getTvParticipantsIdListRequest({
        data: {},
        async callBack(response: any) {
          const result = response?.data.map((item: any) => ({
            label: item.participantId.toString(),
            value: item.participantId.toString(),
          }));
          setParticipantIdList(result);
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
          setHasMore(false);
        },
      }),
    ).finally(() => {
      setLoading(false);
    });
  };

  const getNameAndFarmId = (id: any) => {
    dispatch(
      getTvParticipantNameAndFarmIdWithIdRequest({
        data: {
          id,
        },
        async callBack(response: any) {
          setFilterQuery(prev => ({
            ...prev,
            name: response?.name,
            farmId: response?.farmId,
          }));
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
          setHasMore(false);
        },
      }),
    ).finally(() => {
      setLoading(false);
    });
  };

  // 🔹 Debounced search
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (page !== 1) {
        setPage(1); // This will trigger page effect
      } else {
        // Directly fetch if already on page 1
        setHasMore(true);
        setParticipantsJourneyList([]);
        fetchParticipantJourneyList(1, true);
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchValue]);

  // 🔹 Load more on pagination
  useEffect(() => {
    if (page !== 1) fetchParticipantJourneyList(page);
  }, [page]);

  const fetchParticipantJourneyList = async (
    targetPage = 1,
    isFresh = false,
  ) => {
    if (loading || (!hasMore && !isFresh)) return;

    setLoading(true);

    dispatch(
      getTvParticipantsJourneyListRequest({
        data: {
          name: filterQuery?.name,
          participantId: filterQuery?.participantId,
          farmId: filterQuery?.farmId,
          searchValue: searchValue,
          page: targetPage,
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
          setHasMore(false);
        },
      }),
    ).finally(() => {
      setLoading(false);
    });
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const handleApplyFilter = () => {
    setPage(1);
    setHasMore(true);
    setParticipantsJourneyList([]);
    fetchParticipantJourneyList(1, true);
    setSearchValue('');
    setIsFilterModalVisible(false);
  };

  const renderItem = ({item, index}: {item: any; index: number}) => (
    <ParticipantJourneyCard item={item} index={index} navigation={navigation} />
  );

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title={'Farmer Journey'} navigation={navigation} />
      }
      bodyChildren={
        <View style={styles.container}>
          <View style={styles.contentHeader}>
            <View style={styles.flex_1}>
              <InputField
                inputBoxStyle={styles.searchInput}
                placeholder="Search"
                placeholderTextColor={COLORS.black}
                value={searchValue}
                onChange={value => {
                  setSearchValue(value);
                }}
                leftIcon={<Search />}
              />
            </View>
            <TouchableOpacity
              style={styles.filterContainer}
              activeOpacity={0.5}
              onPress={() => setIsFilterModalVisible(true)}>
              <Filter />
            </TouchableOpacity>
          </View>
          <FlatList
            data={participantsJourneyList}
            keyExtractor={(item, index) => index?.toString()}
            renderItem={renderItem}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={<ListFooterComponent loading={loading} />}
            ListEmptyComponent={EmptyComponent}
          />

          <CrazyModal isVisible={isFilterModalVisible}>
            <View style={styles.filterHeader}>
              <Text style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}>
                Filter
              </Text>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setParticipantIdError('');
                  setIsFilterModalVisible(false);
                  setFilterQuery(prev => ({
                    ...prev,
                    participantId: '',
                    name: '',
                    farmId: '',
                  }));
                }}>
                <ModalClose />
              </TouchableOpacity>
            </View>
            <View style={styles.headerHR} />
            <View style={styles.space}>
              <CustomDropdown
                label="Participant ID"
                isRequired
                placeholder={'Select Participant ID'}
                data={participantIdList}
                value={filterQuery?.participantId}
                onChange={data => {
                  setFilterQuery(prev => ({
                    ...prev,
                    participantId: data?.value,
                  }));
                  getNameAndFarmId(data?.value);
                }}
              />
              {filterQuery?.participantId == '' && (
                <IntimationText message={participantIdError} type="error" />
              )}

              <InputField
                label="Name"
                editable={false}
                placeholder="Enter Name"
                placeholderTextColor={COLORS.gray_1}
                value={filterQuery?.name}
                onChange={value =>
                  setFilterQuery(prev => ({...prev, name: value}))
                }
              />
              <InputField
                label="Farm ID"
                placeholder="Enter Farm ID"
                editable={false}
                placeholderTextColor={COLORS.gray_1}
                value={filterQuery?.farmId}
                onChange={value =>
                  setFilterQuery(prev => ({...prev, farmId: value}))
                }
              />
            </View>
            <Button
              buttonStyle={styles.searchButton}
              label="Apply"
              onPress={() => {
                if (filterQuery?.participantId) {
                  setParticipantIdError('');
                  handleApplyFilter();
                } else {
                  setParticipantIdError('Please select participant id');
                }
              }}
            />
          </CrazyModal>
        </View>
      }
    />
  );
};

export default TV_ParticipantJourney;
