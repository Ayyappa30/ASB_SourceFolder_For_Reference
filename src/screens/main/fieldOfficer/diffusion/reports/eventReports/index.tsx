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
import TotalEvent from '../../../../../../assets/svg/reports/totalEvent.svg';
import TotalParticipants from '../../../../../../assets/svg/training/dashboard/totalParticipants.svg';
import TotalCompletion from '../../../../../../assets/svg/tv/reports/eligible.svg';
import Cancellation from '../../../../../../assets/svg/tv/reports/ineligible.svg';

// custom components
import FarmerCard from '../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import {showToast} from '../../../../../../components/toastMessage';

// download
import RNFS from 'react-native-fs';

const DiffusionEventReports: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  //states
  const [page, setPage] = useState(1);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [statusList, setStatusList] = useState([
    {
      id: 1,
      icon: <TotalCompletion />,
      title: 'Total Completion',
      count: '',
    },
    {
      id: 2,
      icon: <TotalEvent />,
      title: 'Total Event',
      count: '',
    },
    {
      id: 3,
      icon: <TotalParticipants />,
      title: 'Total participants',
      count: '',
    },
    {
      id: 4,
      icon: <Cancellation />,
      title: 'Cancellation %',
      count: '',
    },
  ]);
  const [eventReportList, setEventReportList] = useState([]);
  const [noOfItems, setNoOfItems] = useState(0);

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const getMonthlyReport = () => {
    dispatch(
      getMonthlyReportRequest({
        data: {
          type: 'event',
        },
        async callBack(response: any) {
          const report = response?.report;
          const updatedStatusList = [
            {
              id: 1,
              icon: <TotalCompletion />,
              title: 'Completed Events (%)',
              count: `${
                report?.completedEvents?.toFixed(0)?.toString() ?? ''
              }%`,
            },
            {
              id: 2,
              icon: <TotalEvent />,
              title: 'Total Events',
              count: report?.totalEvents?.toFixed(0)?.toString() ?? '',
            },
            {
              id: 3,
              icon: <TotalParticipants />,
              title: 'Total Participants',
              count: report?.totalParticipants?.toFixed(0)?.toString() ?? '',
            },
            {
              id: 4,
              icon: <Cancellation />,
              title: 'Cancelled Events',
              count: `${
                report?.cancelledEvents?.toFixed(0)?.toString() ?? ''
              }%`,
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
      pageToDownload: 'events',
      format: 'csv',
      module: {},
      order: 'ASC',
      fileName: 'events',
      eventId: item?.id,
    };
    setIsDownloading(true);
    dispatch(
      downloadEventReport({
        data: payload,
        async callBack(response: any) {
          setIsDownloading(false);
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
            setIsDownloading(false);
            showToast('error', 'Failed to download file', '');
          }
        },
        async errCallBack(error: any) {
          setIsDownloading(false);
          showToast('error', error, '');
        },
      }),
    );
  };

  const getEventList = async (targetPage = 1, isFresh = false) => {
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
          setEventReportList(prev =>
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
    return <FarmerListHeader noOfFarmer={noOfItems} title={'Event Reports'} />;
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
          navigation.navigate('diffusion_eventReportDetails_fieldOfficer', {
            data: item,
          })
        }
        showRightTile={
          <View style={styles.optionContainer}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate(
                  'diffusion_eventReportDetails_fieldOfficer',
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
    setEventReportList([]);
    getMonthlyReport();
    getEventList(1, true);
  }, []);

  useEffect(() => {
    if (page !== 1) getEventList(page);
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
            data={eventReportList}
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
      {isDownloading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color={COLORS.primary} />
        </View>
      )}
    </View>
  );
};

export default DiffusionEventReports;
