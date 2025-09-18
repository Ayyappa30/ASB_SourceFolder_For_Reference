// core
import {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';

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
import {getEventParticipantListRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// svg icons
import Search from '../../../../../../assets/svg/common/search.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import {NoParticipant} from '../../../../../../components/noDataFound';
const EmptyComponent = ({loading}: {loading: boolean}) => {
  if (loading) return null;
  return <NoParticipant />;
};
const Diffusion_Event_SearchParticipant: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_Event_SearchParticipantRouteProp>();
  const id = route?.params?.id;

  // state
  const [searchParticipant, setsearchParticipant] = useState('');
  const [loading, setLoading] = useState(false);
  const [participantList, setParticipantList] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = () => {
    if (!loading && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const getParticipantList = async (targetPage = 1, isFresh = false) => {
    if (loading || (!hasMore && !isFresh)) return;

    setLoading(true);

    dispatch(
      getEventParticipantListRequest({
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

  const renderItem = ({item}: {item: any}) => {
    return (
      <TouchableOpacity
        style={styles.searchItemContainer}
        onPress={() =>
          navigation.navigate(
            'diffusion_event_participantDetails_fieldOfficer',
            {
              data: item,
            },
          )
        }>
        <View style={styles.container_3}>
          {item?.profileImageUrl ? (
            <FastImage
              source={{
                uri: item?.profileImageUrl,
                priority: FastImage.priority.high,
                cache: FastImage.cacheControl.immutable,
              }}
              style={styles.searchParticipantImg}
            />
          ) : (
            <View style={[styles.searchParticipantImg, styles.letterStyle]}>
              <Text style={styles.letterTxt}>
                {getInitials(item?.participantName)}
              </Text>
            </View>
          )}
          <Text style={styles.ParticipantName_1}>
            {formatString(item?.participantName)}
          </Text>
        </View>
      </TouchableOpacity>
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
          <View style={styles.container_2}>
            <InputField
              placeholder="Search Participant"
              placeholderTextColor={COLORS.gray_1}
              value={searchParticipant}
              onChange={value => {
                setsearchParticipant(value);
              }}
              leftIcon={<Search />}
            />
          </View>

          <FlatList
            contentContainerStyle={styles.contentContainer}
            data={participantList}
            renderItem={renderItem}
            keyExtractor={item => item.id.toString()}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListEmptyComponent={<EmptyComponent loading={loading} />}
            ListFooterComponent={
              loading ? (
                <ActivityIndicator size="small" color={COLORS.primary} />
              ) : null
            }
          />
        </View>
      }
    />
  );
};

export default Diffusion_Event_SearchParticipant;
