// core
import React, {useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, View} from 'react-native';

// styles and themes
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {getTraceToVerifyListRequest} from '../../../../../../redux/slices/main/fieldOfficer/tv/traceModuleSlice';

// custom components
import {NoParticipant} from '../../../../../../components/noDataFound';
import TraceToVerifyCard from '../../../../../../components/traceToVerifyCard';

interface TraceToVerifyProps {}

const TraceToVerify: React.FC<TraceToVerifyProps> = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  //state
  const [verifyParticipantsList, setVerifyParticipantsList] = useState<any[]>(
    [],
  );
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const getTraceToVerifyList = async (targetPage = 1, isFresh = false) => {
    if (loading || (!hasMore && !isFresh)) return;

    setLoading(true);

    const payload = {
      page: targetPage,
    };

    dispatch(
      getTraceToVerifyListRequest({
        data: payload,
        async callBack(response: any) {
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
          console.error('Error');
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

  const renderItem = ({item}: {item: any}) => (
    <TraceToVerifyCard navigation={navigation} item={item} />
  );

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    setVerifyParticipantsList([]);
    getTraceToVerifyList(1, true);
  }, []);

  useEffect(() => {
    if (page !== 1) getTraceToVerifyList(page);
  }, [page]);

  return (
    <View
      style={[
        styles.flex_1,
        {backgroundColor: COLORS.gray_21, paddingTop: 20},
      ]}>
      <FlatList
        data={verifyParticipantsList}
        keyExtractor={(item: any, index) => index?.toString()}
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
    </View>
  );
};

export default TraceToVerify;
