import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import InputField from '../../../../../../components/inputField';

// styles and themes
import {styles} from './styles';

// redux
import {useAppDispatch, useAppSelector} from '../../../../../../redux/hooks';
import {getCCTrainingModuleLessonListRequest_Farmer} from '../../../../../../redux/slices/main/farmer/cc/trainingModuleSlice';

// svg icons
import Search from '../../../../../../assets/svg/common/search.svg';
import Tick from '../../../../../../assets/svg/common/tick.svg';
import Jpg from '../../../../../../assets/svg/training/jpg.svg';
import Mp4 from '../../../../../../assets/svg/training/mp4.svg';
import PdfSvg from '../../../../../../assets/svg/training/pdf.svg';
import {NavigationHeader} from '../../../../../../components/header';
import {COLORS} from '../../../../../../themes';

import {useFocusEffect} from '@react-navigation/native';

const EmptyData = () => {
  return (
    <View style={{alignSelf: 'center'}}>
      <Text>No data found</Text>
    </View>
  );
};

const CC_TrainingList: React.FC = ({navigation, route}: any) => {
  const {moduleDetails} = route.params;
  const ccFarmerDetails = useAppSelector(
    state => state?.ccHomeModuleSliceFarmer?.ccFarmerDetails,
  );

  const [lessonList, setLessonList] = useState<any[]>([]);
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
      setLessonList([]);
      fetchLessonModuleList(1, true);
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
        setLessonList([]);
        fetchLessonModuleList(1, true);
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchValue]);

  // 🔹 Load more on pagination
  useEffect(() => {
    if (page !== 1) fetchLessonModuleList(page);
  }, [page]);

  const fetchLessonModuleList = async (targetPage = 1, isFresh = false) => {
    if (loading || (!hasMore && !isFresh)) return;

    setLoading(true);

    dispatch(
      getCCTrainingModuleLessonListRequest_Farmer({
        data: {
          id: moduleDetails?.id,
          participantId: ccFarmerDetails?.participantId,
          eventId: moduleDetails?.eventId,
          page: targetPage,
          search: searchValue,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.cclesson?.data) &&
            response?.cclesson?.data?.length > 0
              ? response?.cclesson?.data
              : [];
          const meta = response?.cclesson?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setLessonList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(error: any) {
          console.error('Error fetching lesson:', error);
          setHasMore(false);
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

  const renderItem = ({item, index}: {item: any; index: number}) => {
    const previousItem = index > 0 ? lessonList[index - 1] : item;
    const isLastLesson = index === lessonList.length - 1;

    let IconComponent = null;
    if (item?.profileType === 'text') {
      IconComponent = <PdfSvg />;
    } else if (item?.profileType === 'poster') {
      IconComponent = <Jpg />;
    } else if (item?.profileType === 'video') {
      IconComponent = <Mp4 />;
    }

    return (
      <TouchableOpacity
        activeOpacity={0.5}
        style={styles.cardContainer}
        onPress={() =>
          navigation.navigate('cc_viewLesson_farmer', {
            data: item,
            previousData: previousItem,
            isLastLesson: isLastLesson,
            lessonList: lessonList,
            trainingId: moduleDetails?.id,
          })
        }>
        <View style={styles.imgContainer_1}>{IconComponent}</View>
        <View style={styles.detailsContainer}>
          <Text numberOfLines={1} style={styles.title}>
            {item?.title}
          </Text>

          <View style={styles.detailsContainer_1}>
            <View style={styles.space}>
              <Text style={styles.labelStyle}>Module : {item?.module}</Text>
              <Text style={styles.labelStyle}>
                {`Lesson: ${item?.lessonNumber ?? ''}`}
              </Text>
            </View>
          </View>
        </View>
        {item?.completionStatus == 'completed' && (
          <View
            style={{
              justifyContent: 'center',
              marginRight: moderateScale(10),
            }}>
            <Tick />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <BaseContainer
      headerChild={
        <NavigationHeader
          titleStyle={styles.titleStyle}
          title={moduleDetails?.trainingName}
          navigation={navigation}
          //   rightIcon={<Scanner />}
        />
      }
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      bodyChildren={
        <>
          <View style={{margin: moderateScale(20)}}>
            <InputField
              placeholder="Search"
              placeholderTextColor={COLORS.gray_1}
              value={searchValue}
              onChange={value => setSearchValue(value)}
              leftIcon={<Search />}
            />
          </View>

          <FlatList
            contentContainerStyle={styles.contentContainer}
            data={lessonList}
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

export default CC_TrainingList;
