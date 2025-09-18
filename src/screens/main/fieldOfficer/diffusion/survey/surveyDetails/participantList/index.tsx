import React, {useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, View} from 'react-native';

// styles and themes
import {COLORS} from '../../../../../../../themes';
import {styles} from './styles';

// svg
import Search from '../../../../../../../assets/svg/common/search.svg';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../../redux/hooks';
import {getEventParticipantListRequest} from '../../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';

// custom component
import FarmerCard from '../../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../../components/farmerListHeader';
import {NoParticipant} from '../../../../../../../components/noDataFound';

interface DiffusionParticipantListProps {
  eventData: any;
  listTitle?: string;
}

const DiffusionParticipantList: React.FC<DiffusionParticipantListProps> = ({
  eventData,
  listTitle,
}) => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  // states
  const [participantList, setParticipantList] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [noOfParticipant, setNoOfParticipant] = useState(0);

  const renderHeader = () => {
    return (
      <FarmerListHeader
        title={listTitle}
        noOfFarmer={noOfParticipant}
        rightIcon={<Search />}
        headerRightIconPress={() =>
          navigation.navigate(
            'diffusion_survey_searchParticipants_fieldOfficer',
            {id: eventData?.id},
          )
        }
      />
    );
  };

  const renderItem = ({item}: {item: any}) => {
    return (
      <FarmerCard
        item={item}
        navigationTo={() =>
          navigation.navigate('diffusion_survey_surveyResponse_fieldOfficer', {
            data: item,
          })
        }
      />
    );
  };

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const getParticipantList = async (targetPage = 1, isFresh = false) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;

    setBottomLoader(true);

    dispatch(
      getEventParticipantListRequest({
        data: {
          page: targetPage,
          search: '',
          id: eventData?.id,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setNoOfParticipant(meta.itemCount);
          setParticipantList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    ).finally(() => {
      setBottomLoader(false);
    });
  };

  useEffect(() => {
    getParticipantList();
  }, []);

  useEffect(() => {
    if (page !== 1) getParticipantList(page);
  }, [page]);

  return (
    <View style={[styles.flex1]}>
      <View style={[styles.flex1]}>
        <View style={styles.flatListContainer}>
          <FlatList
            data={participantList}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            ListHeaderComponent={renderHeader}
            stickyHeaderIndices={[0]}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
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
    </View>
  );
};

export default DiffusionParticipantList;
