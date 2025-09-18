// core
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import RNFS from 'react-native-fs';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  downloadEventReport,
  getMonthlyReportRequest,
  getReportsEventListRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/reportsAndAnalyticsModuleSlice';

// svg icons
import Download from '../../../../../../assets/svg/reports/download.svg';
import Eye from '../../../../../../assets/svg/reports/eye.svg';
import Docs from '../../../../../../assets/svg/training/dashboard/form.svg';

// custom components
import FarmerCard from '../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import {showToast} from '../../../../../../components/toastMessage';

const DiffusionSurveyReports: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  //states
  const [page, setPage] = useState(1);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [statusList, setStatusList] = useState([
    {
      id: 1,
      icon: <Docs />,
      title: 'Pre Survey',
      count: '1471',
    },
    {
      id: 2,
      icon: <Docs />,
      title: 'Post Survey',
      count: '1471',
    },
    {
      id: 3,
      icon: <Docs />,
      title: 'Post 3 month Survey',
      count: '530',
    },
  ]);
  const [noOfItems, setNoOfItems] = useState(0);

  const [surveyReportList, setSurveyReportList] = useState([]);

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const getMonthlyReport = () => {
    dispatch(
      getMonthlyReportRequest({
        data: {
          type: 'survey',
        },
        async callBack(response: any) {
          const report = response?.report;
          const updatedStatusList = [
            {
              id: 1,
              icon: <Docs />,
              title: 'Pre Survey',
              count: report?.preSurveysSubmitted?.toFixed(0)?.toString() ?? '',
            },
            {
              id: 2,
              icon: <Docs />,
              title: 'Post Survey',
              count: report?.postSurveysSubmitted?.toFixed(0)?.toString() ?? '',
            },
            {
              id: 3,
              icon: <Docs />,
              title: 'Post 3 month Survey',
              count:
                report?.post3MonthSurveysSubmitted?.toFixed(0)?.toString() ??
                '',
            },
          ];

          setStatusList(updatedStatusList);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const onPressDownload = (item: any) => {
    const payload = {
      pageToDownload: 'survey_response',
      format: 'csv',
      module: {},
      order: 'ASC',
      fileName: 'survey_response',
      eventId: item?.id,
      // participantId: 25
    };
    dispatch(
      downloadEventReport({
        data: payload,
        async callBack(response: any) {
          try {
            const csvData = response; // not response.text()
            const fileName = `${item?.eventName}_report_${Date.now()}.csv`;
            const path =
              Platform.OS === 'android'
                ? `${RNFS.DownloadDirectoryPath}/${fileName}`
                : `${RNFS.DocumentDirectoryPath}/${fileName}`;

            await RNFS.writeFile(path, csvData, 'utf8');
            showToast('success', 'File downloaded successfully', '');
          } catch (error) {
            console.log('Error writing file:', error);

            showToast('error', 'Failed to download file', '');
          }
        },
        async errCallBack(error: any) {
          showToast('error', error, '');
        },
      }),
    );
  };

  const getSurveyList = async (targetPage = 1, isFresh = false) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;

    setBottomLoader(true);

    const payload = {
      page: targetPage,
    };
    dispatch(
      getReportsEventListRequest({
        data: payload,
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setNoOfItems(meta?.itemCount);
          setSurveyReportList(prev =>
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

  const renderItem = ({
    item,
  }: {
    item: {id: number; icon: any; title: string; count: string};
  }) => {
    return (
      <View style={styles.statusContainer}>
        {item?.icon}
        <View style={styles.statusTextContainer}>
          <Text
            style={FONTS.txtStyleFuturaRegular(14, COLORS.gray_1)}
            numberOfLines={1}>
            {item?.title}
          </Text>
          <Text style={FONTS.txtStyleFuturaSemiBold(16, COLORS.primary)}>
            {item?.count}
          </Text>
        </View>
      </View>
    );
  };

  const renderHeader = () => {
    return <FarmerListHeader noOfFarmer={noOfItems} title="Survey Response" />;
  };

  const renderEventReportsItem = ({item}: {item: any}) => {
    const event = {
      ...item,
      participantName: item?.eventName,
    };
    return (
      <FarmerCard
        item={event}
        navigationTo={() =>
          navigation.navigate('diffusion_surveyReportDetails_fieldOfficer', {
            data: item,
          })
        }
        showRightTile={
          <View style={styles.optionContainer}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate(
                  'diffusion_surveyReportDetails_fieldOfficer',
                  {
                    data: item,
                  },
                );
              }}
              style={styles.optionContainer_1}
              activeOpacity={0.5}>
              <Eye />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                onPressDownload(item);
              }}
              style={styles.optionContainer_2}
              activeOpacity={0.5}>
              <Download />
            </TouchableOpacity>
          </View>
        }
      />
    );
  };

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    setSurveyReportList([]);
    getMonthlyReport();
    getSurveyList(1, true);
  }, []);

  useEffect(() => {
    if (page !== 1) getSurveyList(page);
  }, [page]);

  return (
    <View style={styles.flex_1}>
      <View>
        <FlatList
          contentContainerStyle={styles.overViewContentContainer}
          showsVerticalScrollIndicator={false}
          data={statusList}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
        />
      </View>
      <View style={styles.container}>
        <View style={styles.participantListContainer}>
          <FlatList
            data={surveyReportList}
            keyExtractor={item => item.id.toString()}
            stickyHeaderIndices={[0]}
            ListHeaderComponent={renderHeader}
            renderItem={renderEventReportsItem}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListEmptyComponent={<></>}
            ListFooterComponent={
              bottomLoader ? (
                <ActivityIndicator size="small" color={COLORS.primary} />
              ) : null
            }
          />
        </View>
      </View>
    </View>
  );
};

export default DiffusionSurveyReports;
