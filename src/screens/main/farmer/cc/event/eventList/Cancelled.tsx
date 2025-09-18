// core
import React, {useCallback, useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, View} from 'react-native';

// styles and themes
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// navigation
import {useFocusEffect} from '@react-navigation/native';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {getCCEventListRequest_Farmer} from '../../../../../../redux/slices/main/farmer/cc/eventModuleSlice';

// custom components
import {NoEvent} from '../../../../../../components/noDataFound';
import FarmerEventCardCC from '../../../../../../components/ccEventCardFarmer';

interface CCCancelledProps {
  searchText: string;
  eventList: any[];
  setEventLists: React.Dispatch<React.SetStateAction<any>>;
  setNoOfItems: any;
  ccFarmerDetails: any;
}

const CCCancelled: React.FC<CCCancelledProps> = ({
  searchText,
  eventList,
  setEventLists,
  setNoOfItems,
  ccFarmerDetails,
}) => {
  const dispatch = useAppDispatch();

  // states
  const [page, setPage] = useState(1);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const getEventList = async (targetPage = 1, isFresh = false) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;

    setBottomLoader(true);

    const payload = {
      search: searchText,
      status: 'cancelled',
      page: targetPage,
      participantId: ccFarmerDetails?.participantId,
      eventType: ccFarmerDetails?.milestone,
    };
    dispatch(
      getCCEventListRequest_Farmer({
        data: payload,
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setNoOfItems((prev: any) => ({...prev, cancelled: meta?.itemCount}));
          setHasMore(meta?.hasNextPage ?? false);
          setEventLists((prev: any) => ({
            ...prev,
            cancelled:
              targetPage === 1 ? newData : [...prev.cancelled, ...newData],
          }));
        },
        async errCallBack(error: any) {
          setHasMore(false);
          setBottomLoader(false);
        },
      }),
    ).finally(() => {
      setBottomLoader(false);
    });
  };

  const renderItem = ({item}: any) => {
    return <FarmerEventCardCC item={item} />;
  };

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      setHasMore(true);
      setEventLists((prev: any) => ({
        ...prev,
        cancelled: [],
      }));
      getEventList(1, true);
    }, []),
  );

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setPage(1);
      setHasMore(true);
      setEventLists((prev: any) => ({
        ...prev,
        cancelled: [],
      }));
      getEventList(1, true); // fetch new search result
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchText]);

  useEffect(() => {
    if (page !== 1) getEventList(page);
  }, [page]);

  return (
    <View style={styles.container}>
      <FlatList
        contentContainerStyle={styles.contentContainer}
        data={eventList}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={!bottomLoader ? <NoEvent /> : null}
        ListFooterComponent={
          bottomLoader ? (
            <ActivityIndicator size="small" color={COLORS.primary} />
          ) : null
        }
      />
    </View>
  );
};

export default CCCancelled;
