import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// custom components
import BaseContainer from '../../../../../components/baseContainer';
import InputField from '../../../../../components/inputField';

// styles and themes
import {COLORS, FONTS, IMAGES} from '../../../../../themes';
import {styles} from './styles';

// redux
import {useAppDispatch, useAppSelector} from '../../../../../redux/hooks';
import {getCCTrainingModuleListRequest_Farmer} from '../../../../../redux/slices/main/farmer/cc/trainingModuleSlice';

// svg icons
import Search from '../../../../../assets/svg/common/search.svg';
import BannerSample from '../../../../../assets/svg/farmer/diffusion/training/banner.svg';

import {useFocusEffect} from '@react-navigation/native';
import {NavigationHeader} from '../../../../../components/header';
import {showToast} from '../../../../../components/toastMessage';
import {screenWidth} from '../../../../../utility/common';

const EmptyData = () => (
  <View style={{alignSelf: 'center'}}>
    <Text style={FONTS.txtStyleFuturaMedium(14, COLORS.gray_1)}>
      No data found
    </Text>
  </View>
);

const CC_Training: React.FC = ({navigation}: any) => {
  const ccFarmerDetails = useAppSelector(
    state => state?.ccHomeModuleSliceFarmer?.ccFarmerDetails,
  );

  const [trainingList, setTrainingList] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const dispatch = useAppDispatch();

  // 🔹 Initial load

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      setHasMore(true);
      setTrainingList([]);
      fetchTrainingModuleList(1, true);
    }, []),
  );

  // 🔹 Debounced search
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (page !== 1) {
        setPage(1); // This will trigger page effect
      } else {
        // Directly fetch if already on page 1
        setHasMore(true);
        setTrainingList([]);
        fetchTrainingModuleList(1, true);
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchValue]);

  // 🔹 Load more on pagination
  useEffect(() => {
    if (page !== 1) fetchTrainingModuleList(page);
  }, [page]);

  const fetchTrainingModuleList = async (targetPage = 1, isFresh = false) => {
    if (loading || (!hasMore && !isFresh)) return;

    setLoading(true);

    dispatch(
      getCCTrainingModuleListRequest_Farmer({
        data: {
          eventId: ccFarmerDetails?.approvedEventId,
          search: searchValue,
          page: targetPage,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setTrainingList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
          setHasMore(false);
          if (typeof error == 'string') {
            showToast('error', error, '');
          }
        },
      }),
    ).finally(() => {
      setLoading(false);
    });
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const renderItem = ({item}: {item: any}) => {
    return (
      <TouchableOpacity
        activeOpacity={0.5}
        style={styles.cardContainer}
        onPress={() =>
          navigation.navigate('cc_trainingList_farmer', {
            moduleDetails: item,
          })
        }>
        <View style={styles.imgContainer}>
          <Image source={IMAGES.CCTrainingModule} style={styles.imageStyle} />
        </View>
        <View style={styles.detailsContainer}>
          <Text numberOfLines={1} style={styles.title}>
            {item?.trainingName}
          </Text>
          <View style={styles.detailsContainer_1}>
            <View style={styles.space}>
              <Text style={styles.labelStyle}>Chapter: {item?.moduleName}</Text>
              <Text style={styles.labelStyle}>
                {`Lessons: ${item?.lessonCount}`}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <BaseContainer
      headerChild={
        <NavigationHeader
          titleStyle={styles.titleStyle}
          title={'Training'}
          navigation={navigation}
        />
      }
      // headerChildStyle={{flex: farmerHomePageDetails?.isVerified ? 0.15 : 0.1}}
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      bodyChildren={
        <>
          <View style={{margin: moderateScale(20)}}>
            <View
              style={{
                // height: moderateScale(144),
                width: '100%',
                marginBottom: moderateScale(20),
              }}>
              <BannerSample width={screenWidth - moderateScale(40)} />
            </View>
            <Text style={styles.headerText}>Training Materials</Text>
            <InputField
              placeholder="Search Event"
              placeholderTextColor={COLORS.gray_1}
              value={searchValue}
              onChange={value => setSearchValue(value)}
              leftIcon={<Search />}
            />
          </View>

          <FlatList
            contentContainerStyle={styles.contentContainer}
            data={trainingList}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${index}`}
            onEndReachedThreshold={0.5}
            ListEmptyComponent={<EmptyData />}
            onEndReached={loadMore}
            ListFooterComponent={
              loading ? (
                <ActivityIndicator size="small" color={COLORS.primary} />
              ) : null
            }
          />
        </>
      }
    />
  );
};

export default CC_Training;
