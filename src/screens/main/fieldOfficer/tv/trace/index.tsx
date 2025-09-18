// core
import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Animated,
  DeviceEventEmitter,
  FlatList,
  ImageBackground,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import {TabView} from 'react-native-tab-view';

// styles and themes
import {COLORS, FONTS, IMAGES} from '../../../../../themes';
import {styles} from './styles';

// routes
import {DrawerScreenProps} from '@react-navigation/drawer';

// redux
import {useAppDispatch} from '../../../../../redux/hooks';
import {
  awaitingToTraceAddParticipantRequest,
  getCollectionCenterListRequest,
  getLocationListRequest,
  getRoleListRequest,
  getTraceParticipantListRequest,
} from '../../../../../redux/slices/main/fieldOfficer/tv/traceModuleSlice';

// utility
import {getInitials} from '../../../../../utility/common';

// constants
import {DEVICE_EVENTS} from '../../../../../constants/events';

// svg
import Search from '../../../../../assets/svg/participantsJourney/search.svg';
import Add from '../../../../../assets/svg/tv/trace/addSquare.svg';
import Close from '../../../../../assets/svg/tv/trace/closeSquare.svg';

// custom components
import BaseContainer from '../../../../../components/baseContainer';
import Button from '../../../../../components/button';
import CrazyModal from '../../../../../components/crazyModal';
import {NavigationHeader} from '../../../../../components/header';
import InputField from '../../../../../components/inputField';
import {NoParticipant} from '../../../../../components/noDataFound';
import {showToast} from '../../../../../components/toastMessage';
import AwaitingToTrace from './traceScene/awaitingToTrace';
import TraceToPlantation from './traceScene/traceToPlantation';
import TraceToVerify from './traceScene/traceToVerify';

const TV_Trace: React.FC<DrawerScreenProps<any>> = ({navigation}) => {
  const dispatch = useAppDispatch();
  const layout = useWindowDimensions();

  //state
  const [index, setIndex] = useState(0);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [participantsList, setParticipantsList] = useState<any[]>([]);
  const [selectedParticipant, setSelectedParticipant] = useState<string[]>([]);
  const [isSelectAll, setIsSelectAll] = useState(false);
  const [collectionCenterList, setCollectionCenterList] = useState([]);
  const [locationList, setLocationList] = useState([]);
  const [roleList, setRoleList] = useState([]);

  const getCollectionCenterList = () => {
    dispatch(
      getCollectionCenterListRequest({
        data: {},
        async callBack(response: any) {
          const data =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const collectionCenter = data?.map(
            ({
              id,
              collectionCenterName,
            }: {
              id: any;
              collectionCenterName: string;
            }) => ({
              label: collectionCenterName,
              value: collectionCenterName,
            }),
          );

          setCollectionCenterList(collectionCenter);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const getRoleList = () => {
    dispatch(
      getRoleListRequest({
        data: {
          type: 'types_of_participant',
        },
        async callBack(response: any) {
          const roleOption = response?.types_of_participant?.map(
            (element: {name: string; beValue: string}) => ({
              value: element.beValue,
              label: element.name,
            }),
          );
          setRoleList(roleOption);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const getLocationList = async (targetPage = 1, isFresh = false) => {
    dispatch(
      getLocationListRequest({
        async callBack(response: any) {
          const data =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const locationOption = data?.map(
            (element: {name: string; id: number}) => ({
              value: element.id.toString(),
              label: element.name,
            }),
          );
          setLocationList(locationOption);
        },
        async errCallBack(error: any) {
          console.log('errr');
        },
      }),
    );
  };
  const getParticipantList = useCallback(
    async (targetPage = 1, isFresh = false) => {
      if (loading || (!hasMore && !isFresh)) return;

      setLoading(true);

      const payload = {
        search: searchValue,
        page: targetPage,
      };

      dispatch(
        getTraceParticipantListRequest({
          data: payload,
          async callBack(response: any) {
            const newData =
              Array.isArray(response?.data) && response?.data?.length > 0
                ? response?.data
                : [];
            const meta = response?.meta;

            setHasMore(meta?.hasNextPage ?? false);

            if (isSelectAll) {
              const newIdsToAdd = newData
                ?.map((item: any) => item?.id)
                ?.filter((id: any) => !selectedParticipant.includes(id));

              if (newIdsToAdd.length > 0) {
                setSelectedParticipant(prev => [...prev, ...newIdsToAdd]);
              }
            }

            setParticipantsList(prev =>
              targetPage === 1 ? newData : [...prev, ...newData],
            );
          },
          async errCallBack(error: any) {
            console.error('Error fetching participant:', error);
            setHasMore(false);
          },
        }),
      ).finally(() => {
        setLoading(false);
      });
    },
    [searchValue, isSelectAll, selectedParticipant],
  );

  const toggleParticipantSelection = (id: string) => {
    setSelectedParticipant(prev =>
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id],
    );
    setIsSelectAll(false);
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      setPage(prevPage => prevPage + 1);
    }
  };

  const toggleSelectAll = () => {
    setIsSelectAll(!isSelectAll);
    if (!isSelectAll) {
      participantsList.forEach(item => {
        setSelectedParticipant(prev =>
          prev.includes(item?.id) ? [...prev] : [...prev, item?.id],
        );
      });
    } else {
      setSelectedParticipant([]);
    }
  };

  const renderScene = ({route}: {route: any}) => {
    switch (route.key) {
      case 'first':
        return (
          <AwaitingToTrace
            collectionCenterList={collectionCenterList}
            locationList={locationList}
            roleList={roleList}
          />
        );
      case 'second':
        return (
          <TraceToPlantation
            collectionCenterList={collectionCenterList}
            locationList={locationList}
            roleList={roleList}
          />
        );
      case 'third':
        return <TraceToVerify />;
      default:
        return null;
    }
  };

  const routes = [
    {key: 'first', title: 'Awaiting To Trace'},
    {key: 'second', title: 'Trace To Plantation'},
    {key: 'third', title: 'Trace To Verify'},
  ];

  const renderTabBar = (props: any) => {
    return (
      <ImageBackground source={IMAGES.AppBackgroundImage} resizeMode="cover">
        <View style={styles.tabBarContainer}>
          {props.navigationState.routes.map((route: any, i: any) => {
            const isActive = props.navigationState.index === i;
            return (
              <TouchableOpacity
                key={i?.toString()}
                style={[
                  styles.tabHeaderContainer,
                  {
                    backgroundColor: isActive ? COLORS.gray_21 : 'transparent',
                  },
                ]}
                onPress={() => setIndex(i)}>
                <Animated.Text
                  style={FONTS.txtStyleFuturaMedium(
                    14,
                    isActive ? COLORS.primary : COLORS.white,
                  )}>
                  {route.title}
                </Animated.Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ImageBackground>
    );
  };

  const renderItem = ({item}: {item: any}) => {
    const isSelected = selectedParticipant.includes(item.id);
    return (
      <TouchableOpacity
        activeOpacity={0.5}
        style={[
          styles.addParticipantListContainer,
          {
            borderColor: isSelected ? COLORS.primary : COLORS.gray_2,
            backgroundColor: isSelected ? COLORS.red_11 : COLORS.white,
          },
        ]}
        onPress={() => toggleParticipantSelection(item?.id)}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          {item?.profileImage ? (
            <FastImage
              source={{
                uri: item?.profileImage,
                priority: FastImage.priority.high,
                cache: FastImage.cacheControl.immutable,
              }}
              style={styles.profileImg}
            />
          ) : (
            <View
              style={[
                styles.letterProfile,
                {backgroundColor: isSelected ? COLORS.white : COLORS.red_11},
              ]}>
              <Text style={[FONTS.txtStyleFuturaMedium(15, COLORS.black)]}>
                {getInitials(item?.participantName)}
              </Text>
            </View>
          )}
          <View style={styles.farmerDetailsContainer}>
            <Text numberOfLines={1} style={styles.farmerName}>
              {item?.participantName}
            </Text>
            <Text numberOfLines={1} style={styles.farmerId}>
              {`IC: ${item?.participantICNumber ?? '-'}`}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const handleAddParticipant = () => {
    if (selectedParticipant?.length == 0) return;

    const payload = {
      participantIds: isSelectAll ? 'ALL' : selectedParticipant,
    };
    dispatch(
      awaitingToTraceAddParticipantRequest({
        data: payload,
        async callBack(response: any) {
          DeviceEventEmitter.emit(DEVICE_EVENTS.refreshAwaitingToTrace);
          showToast('success', 'Participant Added Successfully', '');
          setIsModalVisible(false);
          setSelectedParticipant([]);
          setIsSelectAll(false);
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  };

  useEffect(() => {
    getCollectionCenterList();
    getLocationList();
    getRoleList();
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setPage(1);
      setHasMore(true);
      setParticipantsList([]);
      getParticipantList(1, true); // fetch new search result
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchValue]);

  useEffect(() => {
    if (page !== 1) getParticipantList(page);
  }, [page]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={'Trace'}
          navigation={navigation}
          rightIcon={<Add />}
          onRightIconPress={() => setIsModalVisible(true)}
        />
      }
      bodyChildren={
        <View style={styles.container}>
          <TabView
            navigationState={{index, routes}}
            renderScene={renderScene}
            renderTabBar={renderTabBar}
            onIndexChange={setIndex}
            initialLayout={{width: layout.width}}
          />

          <CrazyModal
            isVisible={isModalVisible}
            containerStyle={{justifyContent: 'flex-end'}}
            modalContainerStyle={styles.modalContainerStyle}
            disableScroll={true}>
            <View style={styles.filterHeader}>
              <Text style={[FONTS.txtStyleFuturaSemiBold(20, COLORS.primary)]}>
                Add Participants
              </Text>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setIsModalVisible(false);
                  setSelectedParticipant([]);
                  setIsSelectAll(false);
                }}>
                <Close />
              </TouchableOpacity>
            </View>
            <View style={styles.searchFieldContainer}>
              <View style={{flex: 1}}>
                <InputField
                  placeholderTextColor={COLORS.gray_1}
                  placeholder="Search"
                  value={searchValue}
                  onChange={value => {
                    setSearchValue(value);
                  }}
                  leftIcon={<Search />}
                />
              </View>
              <Button
                label={!isSelectAll ? 'Select All' : 'UnSelect All'}
                type="outlined"
                buttonStyle={styles.selectAllBtn}
                onPress={() => toggleSelectAll()}
              />
            </View>

            <FlatList
              data={participantsList}
              contentContainerStyle={styles.contentContainerStyle}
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
            <View style={styles.addButton}>
              <Button
                label="Add Participant"
                onPress={() => handleAddParticipant()}
                disabled={selectedParticipant?.length == 0}
              />
            </View>
          </CrazyModal>
        </View>
      }
    />
  );
};

export default TV_Trace;
