// core
import {useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, View} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_Event_SearchParticipantRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {getTrainingEventParticipantListRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/trainingModuleSlice';

// utility

// svg icons
import Search from '../../../../../../assets/svg/common/search.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import FarmerCard from '../../../../../../components/farmerCard';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import {NoParticipant} from '../../../../../../components/noDataFound';

const Diffusion_Training_searchParticipant: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_Event_SearchParticipantRouteProp>();
  const {id, selectedItems, setSelectedItems} = route?.params ?? {};

  // state
  const [searchParticipant, setSearchParticipant] = useState('');
  const [loading, setLoading] = useState(false);
  const [participantList, setParticipantList] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedParticipent, setSelectedParticipent] = useState(
    selectedItems ?? [''],
  );

  const loadMore = () => {
    if (!loading && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const getParticipantList = async (targetPage = 1, isFresh = false) => {
    if (loading || (!hasMore && !isFresh)) return;

    setLoading(true);

    dispatch(
      getTrainingEventParticipantListRequest({
        data: {
          page: targetPage,
          search: searchParticipant,
          id: id,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setParticipantList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    ).finally(() => {
      setLoading(false);
    });
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setPage(1);
      setHasMore(true);
      setParticipantList([]);
      getParticipantList(1, true); // fetch new search result
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchParticipant]);

  useEffect(() => {
    if (page !== 1) getParticipantList(page);
  }, [page]);

  const toggleSelection = (val: any) => {
    const id = val?.participant.id;

    if (selectedParticipent?.includes(id)) {
      setSelectedParticipent(pre => pre.filter(item => item !== id));
    } else {
      const newData = selectedParticipent;
      setSelectedParticipent([...newData, id]);
    }
  };

  const renderItem = ({item}: {item: any}) => {
    return (
      <FarmerCard
        item={item?.participant}
        participandDetails={item}
        checkBox
        selectedItems={selectedParticipent}
        toggleSelection={() => toggleSelection(item)}
        type={'Attendance'}
        navigationTo={() => {
          navigation.navigate(
            'diffusion_attendanceParticipantDetails_fieldOfficer',
            {
              data: item?.participant,
              eventId: id,
              participandDetails: item,
            },
          );
        }}
      />
    );
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Search Participant" navigation={navigation} />
      }
      bodyChildren={
        <View style={styles.container}>
          <View style={{margin: moderateScale(20)}}>
            <InputField
              placeholder="Search Participant"
              placeholderTextColor={COLORS.gray_1}
              value={searchParticipant}
              onChange={value => {
                setSearchParticipant(value);
              }}
              leftIcon={<Search />}
            />
          </View>

          <FlatList
            contentContainerStyle={{
              paddingBottom: moderateScale(20),
              paddingHorizontal: moderateScale(20),
            }}
            data={participantList}
            renderItem={renderItem}
            keyExtractor={item => item.id.toString()}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListEmptyComponent={!loading ? <NoParticipant /> : null}
            ListFooterComponent={
              loading ? (
                <ActivityIndicator size="small" color={COLORS.primary} />
              ) : null
            }
          />
          <Button
            label="Submit"
            buttonStyle={styles.searchButton}
            onPress={() => {
              if (setSelectedItems) {
                setSelectedItems(selectedParticipent);
              }
              navigation.goBack();
            }}
          />
        </View>
      }
    />
  );
};

export default Diffusion_Training_searchParticipant;
