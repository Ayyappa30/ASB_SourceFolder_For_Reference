// core
import {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_LocationPickRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {getLocationListRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';

// svg icons
import Search from '../../../../../../assets/svg/common/search.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';

const Diffusion_LocationPick: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_LocationPickRouteProp>();

  // state
  const [searchLocation, setSearchLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [locationList, setLocationList] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = () => {
    if (!loading && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const getLocationList = async (targetPage = 1, isFresh = false) => {
    if (loading || (!hasMore && !isFresh)) return;

    setLoading(true);

    dispatch(
      getLocationListRequest({
        data: {
          page: targetPage,
          search: searchLocation,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setLocationList(prev =>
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
      setLocationList([]);
      getLocationList(1, true); // fetch new search result
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchLocation]);

  useEffect(() => {
    if (page !== 1) getLocationList(page);
  }, [page]);

  const renderLocation = ({item}: {item: {name: string; id: string}}) => {
    return (
      <TouchableOpacity
        style={styles.locationItemContainer}
        onPress={() => {
          route?.params?.getLocation(item.name);
          navigation.goBack();
        }}>
        <Text style={styles.locationText}>{item?.name}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Location" navigation={navigation} />
      }
      bodyChildren={
        <View style={styles.container}>
          <View style={{marginVertical: moderateScale(10)}}>
            <InputField
              placeholder="Search Location"
              placeholderTextColor={COLORS.gray_1}
              value={searchLocation}
              onChange={value => {
                setSearchLocation(value);
              }}
              leftIcon={<Search />}
            />
          </View>

          <FlatList
            contentContainerStyle={{paddingBottom: moderateScale(20)}}
            data={locationList}
            renderItem={renderLocation}
            keyExtractor={item => item.id.toString()}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListEmptyComponent={<View></View>}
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

export default Diffusion_LocationPick;
