// core
import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// components
import BaseContainer from '../../../../../components/baseContainer';
import FarmerListHeader from '../../../../../components/farmerListHeader';
import {MainHeader} from '../../../../../components/header';

// images  assets/svg/approvals/filter.svg
import Filter from '../../../../../assets/svg/approvals/filter.svg';
import ModalClose from '../../../../../assets/svg/modal/close.svg';

// styles
import {COLORS} from '../../../../../themes';
import {styles} from './styles';

// custom components
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import Button from '../../../../../components/button';
import CrazyModal from '../../../../../components/crazyModal';
import CustomDropdown from '../../../../../components/dropdown';
import InputField from '../../../../../components/inputField';
import {NoParticipant} from '../../../../../components/noDataFound';
import {useAppDispatch} from '../../../../../redux/hooks';
import {
  getCCPotentialISHModuleListRequest,
  getCollectionCenterListRequest,
} from '../../../../../redux/slices/main/fieldOfficer/cc/potentialModuleSlice';
import {getLocationListRequest} from '../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';
import {
  CC_AssessmentDetailsRouteProp,
  NavigationProp,
} from '../../../../../routes';
import {getInitials} from '../../../../../utility/common';

const CC_PotentialFieldOfficer: React.FC = () => {
  const dispatch = useAppDispatch();

  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_AssessmentDetailsRouteProp>();
  const groupData = route?.params?.data;
  // state
  const [page, setPage] = useState(1);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [participantList, setParticipantList] = useState<any[]>([]);
  const [noOfItem, setNoOfItem] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [isDateFilterModalVisible, setIsDateFilterModalVisible] =
    useState<boolean>(false);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [filterQuery, setFilterQuery] = useState({
    collectionCentre: '',
    location: '',
    searchText: '',
  });
  const [collectionCenterList, setCollectionCenterList] = useState([]);
  const [locationList, setLocationList] = useState([]);

  const getParticipantList = async (targetPage = 1, isFresh = false) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;

    setBottomLoader(true);
    dispatch(
      getCCPotentialISHModuleListRequest({
        data: {
          search: filterQuery?.searchText,
          page: targetPage,
          collectionCenter: filterQuery?.collectionCentre || '',
          location: filterQuery?.location || '',
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setNoOfItem(meta?.itemCount);
          setParticipantList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(error: any) {
          console.error('Error fetching participant:', error);
        },
      }),
    ).finally(() => {
      setBottomLoader(false);
    });
  };

  const getLocationList = () => {
    dispatch(
      getLocationListRequest({
        data: {
          page: 1,
          search: '',
        },
        async callBack(response: any) {
          const locationOption = response?.data?.map(
            (element: {name: string}) => ({
              value: element.name,
              label: element.name,
            }),
          );
          setLocationList(locationOption);
          console.log('response?.data?', response?.data);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const getCollectionCenterList = () => {
    dispatch(
      getCollectionCenterListRequest({
        data: {},
        async callBack(response: any) {
          if (response?.data && Array.isArray(response?.data)) {
            //  setCollectionCenterList(response?.data)
            console.log(
              'first<><><><><><><12',
              response.data.map((item: any) => item.collectionCenterName),
            );
            setCollectionCenterList(
              response.data.map((item: {collectionCenterName: string}) => ({
                value: item?.collectionCenterName,
                label: item?.collectionCenterName,
              })),
            );
          }
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      setHasMore(true);
      // setParticipantList([]);
      getParticipantList(1, true);
    }, []),
  );

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setHasMore(true);
      setParticipantList([]);
      getParticipantList(1, true);
      getCollectionCenterList();
      getLocationList();
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [searchText]);

  useEffect(() => {
    if (page !== 1) getParticipantList(page);
  }, [page]);

  const handleApplyFilter = () => {
    setPage(1);
    setHasMore(true);
    setParticipantList([]);
    setIsDateFilterModalVisible(false);
    getParticipantList(1, true);
    setFilterQuery({
      collectionCentre: '',
      location: '',
      searchText: '',
    });
  };
  const renderHeader = () => {
    return (
      <FarmerListHeader
        // title={'Registered Participants'}
        noOfFarmer={participantList?.length}
        customHeaderStyle={[
          styles.listHeader,
          // bottomLoader && styles.listEmpty,
        ]}
        rightIcon={<Filter />}
        headerRightIconPress={
          () => {
            setIsDateFilterModalVisible(true);
          }
          //   navigation.navigate(
          //     'diffusion_survey_searchParticipant_fieldOfficer',
          //     // {
          //     //   id: id,
          //     //   surveyId: surveyId,
          //     //   selectedItems: selectedItems,
          //     //   setSelectedItems: setSelectedItems,
          //     // },
          //   )
        }
      />
    );
  };

  const colors = (item: string) => {
    if (item == 'verified') {
      return COLORS.green_20;
    } else if (item == 'not_verified') {
      return COLORS.orange_10;
    } else if (item == 'in_progress') {
      return COLORS.blue_21;
    }
  };

  const handleFilter = () => {
    setIsDateFilterModalVisible(false);
  };

  const renderItem = ({item, index}: {item: any; index: number}) => {
    let statusText = {color: COLORS.black_3};
    if (item?.ishstatus === 'verified') {
      statusText = {color: COLORS.green_7};
    } else if (item?.ishstatus === 'not_verified') {
      statusText = {color: COLORS.orange_6};
    } else if (item?.ishstatus === 'in_progress') {
      statusText = {color: COLORS.blue_4};
    } else if (item?.ishstatus === 'rejected') {
      statusText = {color: COLORS.white};
    }
    return (
      <TouchableOpacity
        onPress={() => {
          navigation.navigate('cc_ParticipantDetails', {
            data: item,
          });
        }}>
        <View
          style={[
            index === participantList.length - 1 && styles.borderRadious,
          ]}>
          <View style={styles.listItemContainer}>
            <View style={styles.farmerDetails}>
              {item?.profileImage ? (
                <FastImage
                  source={{
                    uri: item?.profilepicurl,
                    priority: FastImage.priority.high,
                    cache: FastImage.cacheControl.immutable,
                  }}
                  style={styles.farmerImage}
                />
              ) : (
                <View style={[styles.farmerImage, styles.letterStyle]}>
                  <Text style={styles.letterTxt}>
                    {getInitials(item?.farmerName)}
                  </Text>
                </View>
              )}
              <View style={styles.farmerDetailsContainer}>
                <Text numberOfLines={1} style={styles.farmerName}>
                  {item?.farmerName}
                </Text>
                {item?.farmerId && (
                  <Text
                    style={
                      styles.farmerId
                    }>{`Participant ID#${item?.farmerId}`}</Text>
                )}
              </View>
            </View>
            <View
              style={[
                styles.farmerStatusContainer,
                {
                  backgroundColor: colors(item?.ishstatus) ?? COLORS.gray_2,
                  borderRadius: 10,
                },
              ]}>
              {/*
                Extract the nested ternary operation into an independent statement
              */}
              {(() => {
                let statusLabel = '';
                if (item.ishstatus === 'verified') {
                  statusLabel = 'Verified';
                } else if (item.ishstatus === 'not_verified') {
                  statusLabel = 'Yet To Verify';
                } else if (item.ishstatus === 'in_progress') {
                  statusLabel = 'Partially Verified';
                } else if (item.ishstatus === 'rejected') {
                  statusLabel = 'Rejected';
                }

                return (
                  <Text style={[styles.farmerStatus, statusText]}>
                    {statusLabel}
                  </Text>
                );
              })()}
            </View>
          </View>
          <View style={styles.space} />
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <BaseContainer
      headerChild={<MainHeader navigation={navigation} />}
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      bodyChildren={
        <View style={styles.container}>
          <Text style={styles.header}>Potential ISH</Text>

          <FlatList
            data={participantList}
            keyExtractor={(item, index) => index?.toString()}
            stickyHeaderIndices={[0]}
            ListHeaderComponent={renderHeader}
            renderItem={renderItem}
            nestedScrollEnabled={true}
            onEndReachedThreshold={0.5}
            onEndReached={loadMore}
            contentContainerStyle={styles.flatList}
            ListEmptyComponent={!bottomLoader ? <NoParticipant /> : null}
            ListFooterComponent={
              bottomLoader ? (
                <View style={{marginVertical: 10}}>
                  <ActivityIndicator size="small" color={COLORS.primary} />
                </View>
              ) : null
            }
          />

          <CrazyModal isVisible={isDateFilterModalVisible}>
            <View style={styles.modalContainer}>
              {/* Header */}
              <View style={styles.dateFilterHeader}>
                <Text style={styles.modalTitle}>Filter</Text>
                <TouchableOpacity
                  hitSlop={15}
                  onPress={() => {
                    setFilterQuery({
                      collectionCentre: '',
                      location: '',
                      searchText: '',
                    });
                    setIsDateFilterModalVisible(false);
                  }}>
                  <ModalClose /> {/* Your custom close icon */}
                </TouchableOpacity>
              </View>

              {/* Divider */}
              <View style={styles.divider} />

              {/* Search Input */}

              <InputField
                label="Search"
                isRequired
                placeholder="Search by name, ID, contact,…"
                placeholderTextColor={COLORS.gray_1}
                maxLength={45}
                value={filterQuery?.searchText}
                onChange={item => {
                  setFilterQuery(prev => ({...prev, searchText: item}));
                }}
              />

              {/* Collection Centre Dropdown */}
              <CustomDropdown
                label="Collection Centre"
                placeholder="Select Collection Centre"
                data={collectionCenterList}
                value={filterQuery?.collectionCentre}
                onChange={item =>
                  setFilterQuery(prev => ({
                    ...prev,
                    collectionCentre: item?.value,
                  }))
                }
                iconStyle={{tintColor: COLORS.primary}}
              />

              {/* Location Dropdown */}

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

              {/* Apply Button */}
              <Button
                buttonStyle={styles.searchButton}
                label="Apply"
                onPress={() => {
                  handleApplyFilter();
                }}
              />
            </View>
          </CrazyModal>
        </View>
      }
    />
  );
};

export default CC_PotentialFieldOfficer;

const data = [
  {
    participantName: 'Mohammed Afiq',
    id: '12345',
    status: 'verified',
  },
  {
    participantName: 'Mohammed Afiq',
    id: '12345',
    status: 'pending',
  },
  {
    participantName: 'Mohammed Afiq',
    id: '12345',
    status: 'partially',
  },
  {
    participantName: 'Mohammed Afiq',
    id: '12345',
    status: 'verified',
  },
  {
    participantName: 'Mohammed Afiq',
    id: '12345',
    status: 'verified',
  },
  {
    participantName: 'Afiq',
    id: '12345',
    status: 'verified',
  },
];

const statusOptions = [
  {id: 'Verified', label: 'Verified'},
  {id: 'Partially Verified', label: 'Partially Verified'},
  {id: 'Yet To Verify', label: 'Yet To Verify'},
];
function dispatch(arg0: any) {
  throw new Error('Function not implemented.');
}
