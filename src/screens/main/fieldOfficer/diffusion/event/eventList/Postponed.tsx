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
import {getEventListRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';

// custom components
import EventCard from '../../../../../../components/eventCard';
import IntimationText from '../../../../../../components/intimationText';

interface DiffusionPostponedProps {
  searchText: string;
  eventList: any[];
  setEventLists: React.Dispatch<React.SetStateAction<any>>;
  setNoOfItems: any;
  moreOptionVisible: string | null;
  setMoreOptionVisible: React.Dispatch<React.SetStateAction<string | null>>;
}

interface EmptyComponentProps {
  bottomLoader: boolean;
}

const EmptyComponent: React.FC<EmptyComponentProps> = ({bottomLoader}) => {
  if (bottomLoader) return null;
  return (
    <View style={styles.emptyContainer}>
      <IntimationText fontSize={14} type="default" message="No Data Found" />
    </View>
  );
};

const DiffusionPostponed: React.FC<DiffusionPostponedProps> = ({
  searchText,
  eventList,
  setEventLists,
  setNoOfItems,
  moreOptionVisible,
  setMoreOptionVisible,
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
      status: 'Postponed',
      category: '',
      eventMode: '',
      page: targetPage,
    };
    dispatch(
      getEventListRequest({
        data: payload,
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setNoOfItems((prev: any) => ({...prev, postponed: meta?.itemCount}));
          setHasMore(meta?.hasNextPage ?? false);
          setEventLists((prev: any) => ({
            ...prev,
            postponed:
              targetPage === 1 ? newData : [...prev.postponed, ...newData],
          }));
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    ).finally(() => {
      setBottomLoader(false);
    });
  };

  const renderItem = ({item}: any) => {
    return (
      <EventCard
        item={item}
        moreOptionVisible={moreOptionVisible}
        setMoreOptionVisible={setMoreOptionVisible}
        setEventLists={setEventLists}
        setNoOfItems={setNoOfItems}
        tab={'postponed'}
      />
    );
  };

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      setHasMore(true);
      setEventLists((prev: any) => ({
        ...prev,
        postponed: [],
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
        postponed: [],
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
        ListEmptyComponent={<EmptyComponent bottomLoader={bottomLoader} />}
        ListFooterComponent={
          bottomLoader ? (
            <ActivityIndicator size="small" color={COLORS.primary} />
          ) : null
        }
      />
    </View>
  );
};

export default DiffusionPostponed;
