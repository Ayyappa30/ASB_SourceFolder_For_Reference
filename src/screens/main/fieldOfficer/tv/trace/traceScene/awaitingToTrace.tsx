// core
import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  DeviceEventEmitter,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  getAwaitingToTraceListRequest,
  verifyTraceRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/tv/traceModuleSlice';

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
import {showToast} from '../../../../../../components/toastMessage';

interface AwaitingToTraceProps {
  collectionCenterList: any;
  locationList: any;
  roleList: any;
}

const AwaitingToTrace: React.FC<AwaitingToTraceProps> = ({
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
  const [isVerifyModalVisible, setIsVerifyModalVisible] = useState(false);
  const [mspoModalVisibility, setMSPOModalVisibility] = useState(false);
  const [selectedIndexForEdit, setSelectedIndexForEdit] = useState<
    null | number
  >(null);
  const [modalType, setModalType] = useState<string | null>(null);
  const [modalInputText, setModalInputText] = useState('');
  const [selectedItem, setSelectedItem] = useState('');

  const verifyTrace = (item: any, status: string) => {
    dispatch(
      verifyTraceRequest({
        data: {
          status: status,
        },
        id: item?.id,
        async callBack(response: any) {
          getAwaitToTraceList(1, true);
          if (status == 'verified') {
            DeviceEventEmitter.emit(DEVICE_EVENTS.refreshTraceToPlantation);
          }
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    ).finally(() => {
      setSelectedItem('');
      setIsVerifyModalVisible(false);
    });
  };

  const getAwaitToTraceList = async (targetPage = 1, isFresh = false) => {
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
      getAwaitingToTraceListRequest({
        data: payload,
        async callBack(response: any) {
          console.log('getTraceToPlantationListRequest first', response);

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

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      setHasMore(true);
      setVerifyParticipantsList([]);
      getAwaitToTraceList(1, true);
    }, []),
  );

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
    getAwaitToTraceList(1, true);
  };

  const handleCancel = () => {
    setSelectedItem('');
    setIsVerifyModalVisible(false);
  };

  const onPressFooterRightButton = (item: any) => {
    setSelectedItem(item);
    if (item?.status === 'in_progress') {
      setIsVerifyModalVisible(true);
    } else if (item?.status === 'not_verified') {
      verifyTrace(item, 'in_progress');
    }
  };

  const onPressAddFromModal = useCallback(() => {
    setVerifyParticipantsList(prev =>
      prev.map((item, index) =>
        index === selectedIndexForEdit
          ? {
              ...item,
              ...(modalType === 'MPOB'
                ? {MPOBNumber: modalInputText}
                : {MSPOPNumber: modalInputText}),
            }
          : item,
      ),
    );
    setMSPOModalVisibility(false);
    setModalInputText('');
    setSelectedIndexForEdit(null);
    setModalType(null);
  }, [modalType, selectedIndexForEdit, modalInputText]);

  const renderItem = ({item, index}: {item: any; index: number}) => (
    <FarmerTraceCard
      navigation={navigation}
      item={item}
      onPressRightButton={onPressFooterRightButton}
      // onPressMSPO={onPressMSPO}
      index={index}
      type={'TV'}
    />
  );

  const eventHanlderRefreshAwaitingToTrace = () => {
    setPage(1);
    setHasMore(true);
    setVerifyParticipantsList([]);
    setFilterQuery({collectionCentre: '', location: '', role: ''});
    getAwaitToTraceList(1, true);
  };

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    setVerifyParticipantsList([]);
    setFilterQuery({collectionCentre: '', location: '', role: ''});
    getAwaitToTraceList(1, true);
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setPage(1);
      setHasMore(true);
      setVerifyParticipantsList([]);
      getAwaitToTraceList(1, true); // fetch new search result
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchValue]);

  useEffect(() => {
    if (page !== 1) getAwaitToTraceList(page);
  }, [page]);

  useEffect(() => {
    const eventListener_1 = DeviceEventEmitter.addListener(
      DEVICE_EVENTS.refreshAwaitingToTrace,
      eventHanlderRefreshAwaitingToTrace,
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
            inputStyle={styles.inputStyle}
            placeholder="Search"
            placeholderTextColor={COLORS.gray_37}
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
          <Filter height={moderateScale(12)} width={moderateScale(18)} />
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
              setFilterQuery({collectionCentre: '', location: '', role: ''});
            }}
          />
        ) : null}
      </CrazyModal>

      {/* verify participant modal */}
      <CrazyModal isVisible={isVerifyModalVisible}>
        <View style={styles.header}>
          <Text style={[FONTS.txtStyleFuturaSemiBold(22, COLORS.black)]}>
            Verify Participant?
          </Text>
          <Text
            style={[
              FONTS.txtStyleFuturaMedium(18, COLORS.black),
              {
                lineHeight: 30,
                marginTop: moderateScale(15),
                textAlign: 'center',
              },
            ]}>
            Are you sure you want to
            <Text
              style={{
                color: COLORS.green_7,
              }}>
              {' Verify '}
            </Text>
            this Participant
          </Text>
        </View>
        <View style={styles.buttonContainer}>
          <Button
            label="No"
            type="outlined"
            buttonStyle={{width: '48%'}}
            onPress={() => handleCancel()}
          />
          <Button
            label="Yes"
            buttonStyle={{width: '48%', backgroundColor: COLORS.green_7}}
            onPress={() => {
              verifyTrace(selectedItem, 'verified');
            }}
          />
        </View>
      </CrazyModal>

      {/* mspo modal */}
      <CrazyModal isVisible={mspoModalVisibility}>
        <View style={styles.header}>
          <Text style={[FONTS.txtStyleFuturaSemiBold(17, COLORS.black)]}>
            {modalType === 'MSPO'
              ? 'Enter MSPO certification detail'
              : 'Enter MPOB certification detail'}
          </Text>
        </View>
        <View style={styles.space}>
          <InputField
            label={modalType === 'MSPO' ? 'MSPO number' : 'MPOB number'}
            placeholder={modalType === 'MSPO' ? 'MSPO/3-1-0032' : '/3-1-0032'}
            placeholderTextColor={COLORS.gray_1}
            value={modalInputText}
            onChange={value => setModalInputText(value)}
          />
        </View>
        <View style={styles.buttonContainer}>
          <Button
            label="Cancel"
            type="outlined"
            buttonStyle={{width: '48%'}}
            onPress={() => {
              setMSPOModalVisibility(false);
              setModalInputText('');
              setSelectedIndexForEdit(null);
              setModalType(null);
            }}
          />
          <Button
            label="Add"
            buttonStyle={{width: '48%'}}
            onPress={() => {
              onPressAddFromModal();
            }}
          />
        </View>
      </CrazyModal>
    </View>
  );
};

export default AwaitingToTrace;
