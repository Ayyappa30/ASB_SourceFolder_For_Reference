// core
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  DeviceEventEmitter,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {getTraceToPlantationListRequest} from '../../../../../../redux/slices/main/fieldOfficer/tv/traceModuleSlice';

// constants
import {DEVICE_EVENTS} from '../../../../../../constants/events';

// svg
import ModalClose from '../../../../../../assets/svg/modal/close.svg';
import Filter from '../../../../../../assets/svg/participantsJourney/filter.svg';
import Search from '../../../../../../assets/svg/participantsJourney/search.svg';

// custom components
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import CustomDropdown from '../../../../../../components/dropdown';
import FarmerTraceCard from '../../../../../../components/farmerTraceCard';
import InputField from '../../../../../../components/inputField';
import {NoParticipant} from '../../../../../../components/noDataFound';

interface TraceToPlantationProps {
  collectionCenterList: any;
  locationList: any;
  roleList: any;
}

const TraceToPlantation: React.FC<TraceToPlantationProps> = ({
  collectionCenterList,
  locationList,
  roleList,
}) => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  //state
  const [searchValue, setSearchValue] = useState('');
  const [verifyParticipantsList, setVerifyParticipantsList] = useState<any[]>(
    [],
  );
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filterQuery, setFilterQuery] = useState({
    collectionCentre: '',
    location: '',
    role: '',
  });

  const getTraceToPlantationList = async (targetPage = 1, isFresh = false) => {
    if (loading || (!hasMore && !isFresh)) return;

    setLoading(true);

    const payload = {
      search: searchValue,
      page: targetPage,
      collectionCenter: filterQuery?.collectionCentre || '',
      location: filterQuery?.location || '',
      typesOfParticipant: filterQuery?.role || '',
    };

    dispatch(
      getTraceToPlantationListRequest({
        data: payload,
        async callBack(response: any) {
          console.log('getTraceToPlantationListRequest', response);

          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);

          setVerifyParticipantsList(prev =>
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
      setPage(prevPage => prevPage + 1);
    }
  };

  const handleApplyFilter = () => {
    setPage(1);
    setHasMore(true);
    setVerifyParticipantsList([]);
    setIsFilterModalVisible(false);
    getTraceToPlantationList(1, true);
  };

  const renderItem = ({item, index}: {item: any; index: number}) => {
    const data = {
      ...item,
      mpobCertificationNumber:
        item?.participant?.awaitingToTrace?.mpobCertificationNumber,
      mspoCertificationNumber:
        item?.participant?.awaitingToTrace?.mspoCertificationNumber,
    };
    return (
      <FarmerTraceCard
        navigation={navigation}
        item={data}
        index={index}
        isTraceToPlantationCard={true}
      />
    );
  };

  const eventHanlderRefreshTraceToPlantation = () => {
    setPage(1);
    setHasMore(true);
    setVerifyParticipantsList([]);
    setFilterQuery({collectionCentre: '', location: '', role: ''});
    getTraceToPlantationList(1, true);
  };

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    setVerifyParticipantsList([]);
    setFilterQuery({collectionCentre: '', location: '', role: ''});
    getTraceToPlantationList(1, true);
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setPage(1);
      setHasMore(true);
      setVerifyParticipantsList([]);
      getTraceToPlantationList(1, true); // fetch new search result
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchValue]);

  useEffect(() => {
    if (page !== 1) getTraceToPlantationList(page);
  }, [page]);

  useEffect(() => {
    const eventListener_1 = DeviceEventEmitter.addListener(
      DEVICE_EVENTS.refreshTraceToPlantation,
      eventHanlderRefreshTraceToPlantation,
    );

    return () => {
      eventListener_1.remove();
    };
  }, []);

  return (
    <View style={[styles.flex_1, {backgroundColor: COLORS.gray_21}]}>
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
        data={verifyParticipantsList}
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

      {/* filter modal */}
      <CrazyModal isVisible={isFilterModalVisible}>
        <View style={styles.filterHeader}>
          <Text style={[FONTS.txtStyleFuturaSemiBold(16, COLORS.black_1)]}>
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
        <View style={styles.space}>
          <CustomDropdown
            label="Collection Centre"
            placeholder="Select Collection Centre"
            data={collectionCenterList}
            value={filterQuery?.collectionCentre}
            onChange={item =>
              setFilterQuery(prev => ({...prev, collectionCentre: item?.value}))
            }
            iconStyle={{tintColor: COLORS.primary}}
          />

          <CustomDropdown
            label="Location"
            placeholder="Select Location"
            data={locationList}
            value={filterQuery?.location}
            onChange={item =>
              setFilterQuery(prev => ({...prev, location: item?.value}))
            }
            iconStyle={{tintColor: COLORS.primary}}
          />

          <CustomDropdown
            label="Role"
            placeholder="Select Role"
            data={roleList}
            value={filterQuery?.role}
            onChange={item =>
              setFilterQuery(prev => ({...prev, role: item?.value}))
            }
            iconStyle={{tintColor: COLORS.primary}}
          />
        </View>

        <Button
          buttonStyle={styles.searchButton}
          label="Apply"
          onPress={() => handleApplyFilter()}
        />

        {!!filterQuery?.collectionCentre ||
        !!filterQuery?.location ||
        !!filterQuery?.role ? (
          <Button
            type="outlined"
            buttonStyle={styles.searchButton}
            label="Clear"
            onPress={() => {
              eventHanlderRefreshTraceToPlantation();
            }}
          />
        ) : null}
      </CrazyModal>
    </View>
  );
};

export default TraceToPlantation;
