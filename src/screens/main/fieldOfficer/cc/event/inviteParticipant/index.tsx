// core
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// styles
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  CC_InviteParticipantRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  ccinviteParticipantRequest,
  getCCInviteParticipantListRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/cc/eventModuleSlice';

// svg icons
import Search from '../../../../../../assets/svg/common/search.svg';
import Close1 from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import FarmerCard from '../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import {NavigationHeader} from '../../../../../../components/header';
import {NoParticipant} from '../../../../../../components/noDataFound';
import {showToast} from '../../../../../../components/toastMessage';

const CC_InviteParticipant: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_InviteParticipantRouteProp>();
  const data = route?.params?.data;

  // States
  const [participantList, setParticipantList] = useState<any[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [isHeaderChecked, setIsHeaderChecked] = useState(false);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);
  const [searchText, setSearchText] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const getParticipantList = async (targetPage = 1, isFresh = false) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;

    setBottomLoader(true);

    dispatch(
      getCCInviteParticipantListRequest({
        data: {
          page: targetPage,
          search: searchText,
          eventId: data?.id,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.data?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setParticipantList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(error: any) {
          console.error('Error fetching invite participant list:', error);
          setHasMore(false);
          setBottomLoader(false);
        },
      }),
    ).finally(() => {
      setBottomLoader(false);
    });
  };

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  // Toggle selection for individual items
  const toggleSelection = (id: string) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id],
    );
  };

  // Helper functions to update selected items
  const addParticipantToSelection = (id: string) => {
    setSelectedItems(prev => (prev.includes(id) ? [...prev] : [...prev, id]));
  };

  const removeParticipantFromSelection = (id: string) => {
    setSelectedItems(prev => prev.filter(itemId => itemId !== id));
  };

  // Toggle header checkbox separately
  const toggleHeaderCheck = () => {
    setIsHeaderChecked(!isHeaderChecked);
    if (!isHeaderChecked) {
      participantList.forEach(item => {
        addParticipantToSelection(item?.id);
      });
    } else {
      participantList.forEach(item => {
        removeParticipantFromSelection(item?.id);
      });
    }
  };

  const renderItem = ({item}: {item: any}) => {
    const data = {
      ...item?.participant,
      profileImageUrl: item?.participant?.profileImage,
    };
    return (
      <FarmerCard
        item={data}
        checkBox
        share={true}
        selectedItems={selectedItems}
        toggleSelection={toggleSelection}
      />
    );
  };

  const handleSendEventInvite = () => {
    if (selectedItems?.length == 0) return;

    const selectedParticipants = participantList.filter(participant =>
      selectedItems.includes(participant?.participant?.id),
    );
    const payload = {
      eventId: data?.id,
      participantIds: selectedParticipants.map(item => item?.participant?.id),
    };
    dispatch(
      ccinviteParticipantRequest({
        data: payload,
        async callBack(response: any) {
          setIsUpdateSuccessModalVisible(true);
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  };

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };

  useEffect(() => {
    getParticipantList(1, true);
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setHasMore(true);
      setParticipantList([]);
      getParticipantList(1, true); // fetch new search result
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchText]);

  useEffect(() => {
    if (page !== 1) getParticipantList(page);
  }, [page]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Invite Participant" navigation={navigation} />
      }
      bodyChildren={
        <View style={styles.flex_1}>
          <View style={styles.container}>
            <View style={styles.farmerListContainer}>
              <FarmerListHeader
                title={'Invite Participants'}
                noOfFarmer={participantList?.length}
                checkBox
                isHeaderChecked={isHeaderChecked}
                toggleHeaderCheck={toggleHeaderCheck}
                rightIcon={<Search />}
                headerRightIconPress={() => setShowSearch(!showSearch)}
                showSearch={showSearch}
                onBackFromSearch={() => {
                  setShowSearch(false);
                  setSearchText('');
                }}
                searchText={searchText}
                setSearchText={(text: string) => setSearchText(text)}
              />
              <FlatList
                data={participantList}
                keyExtractor={item => item.id.toString()}
                // stickyHeaderIndices={[0]}
                // ListHeaderComponent={renderHeader}
                renderItem={renderItem}
                nestedScrollEnabled={true}
                onEndReachedThreshold={0.5}
                onEndReached={loadMore}
                ListEmptyComponent={!bottomLoader ? <NoParticipant /> : null}
                ListFooterComponent={
                  bottomLoader ? (
                    <View style={{marginVertical: 10}}>
                      <ActivityIndicator size="small" color={COLORS.primary} />
                    </View>
                  ) : null
                }
              />
            </View>
          </View>
          <View style={styles.buttonContainer}>
            <Button
              label="Send Event Invite"
              disabled={selectedItems?.length == 0}
              onPress={() => handleSendEventInvite()}
            />
          </View>

          <CrazyModal isVisible={isUpdateSuccessModalVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity hitSlop={15} onPress={() => handleClose()}>
                <Close1 />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <SuccessLarge />
              <Text style={styles.promptContainer}>Success!</Text>
              <Text style={[styles.promptContainer_1, {lineHeight: 35}]}>
                Event Invite Sent Successfully!
              </Text>
              <View style={styles.modalFooter}>
                <Button label={'Close'} onPress={() => handleClose()} />
              </View>
            </View>
          </CrazyModal>
        </View>
      }
    />
  );
};

export default CC_InviteParticipant;
