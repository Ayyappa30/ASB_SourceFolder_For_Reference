// core
import React, {useCallback, useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, Text, View} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {
  CC_AssessmentDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {getEventParticipantListRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';

// svg icons
import Search from '../../../../../../assets/svg/common/search.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import FarmerCard from '../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import {NavigationHeader} from '../../../../../../components/header';
import {NoParticipant} from '../../../../../../components/noDataFound';

const CC_AssessmentDetails: React.FC = () => {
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

  const getParticipantList = async (targetPage = 1, isFresh = false) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;

    setBottomLoader(true);

    dispatch(
      getEventParticipantListRequest({
        data: {
          page: targetPage,
          search: searchText,
          id: 12,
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

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const renderItem = ({item}: {item: any}) => {
    return (
      <FarmerCard
        item={item}
        navigationTo={() =>
          navigation.navigate('cc_participantDocument_fieldOfficer', {
            data: item,
          })
        }
        showRightTile={
          <View style={styles.statusContainer}>
            <Text
              style={[
                FONTS.txtStyleFuturaMedium(12, COLORS.green_7),
                {marginLeft: moderateScale(5)},
              ]}>
              Eligible
            </Text>
          </View>
        }
      />
    );
  };

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      setHasMore(true);
      setParticipantList([]);
      getParticipantList(1, true);
    }, []),
  );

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
        <NavigationHeader title={'Assessment'} navigation={navigation} />
      }
      bodyChildren={
        <View style={styles.flex_1}>
          <View style={[styles.container]}>
            <Text style={styles.headerTxt}>{groupData?.groupName ?? ''}</Text>
            <View
              style={[
                styles.farmerListContainer,
                {
                  marginBottom: showSearch
                    ? moderateScale(60)
                    : moderateScale(40),
                },
              ]}>
              <FarmerListHeader
                title={'Participants'}
                noOfFarmer={noOfItem}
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
        </View>
      }
    />
  );
};

export default CC_AssessmentDetails;
