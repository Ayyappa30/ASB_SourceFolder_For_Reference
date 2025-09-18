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
  getReportsParticipantListRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/reportsAndAnalyticsModuleSlice';

// svg icons
import Attendance from '../../../../../../assets/svg/reports/attendance.svg';
import Download from '../../../../../../assets/svg/reports/download.svg';
import Eye from '../../../../../../assets/svg/reports/eye.svg';
import ShowRate from '../../../../../../assets/svg/reports/showRate.svg';
import TotalInvited from '../../../../../../assets/svg/reports/totalInvited.svg';
import TotalParticipants from '../../../../../../assets/svg/training/dashboard/totalParticipants.svg';

// custom components
import FarmerCard from '../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import {showToast} from '../../../../../../components/toastMessage';

const DiffusionParticipantData: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  //states
  const [page, setPage] = useState(1);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [statusList, setStatusList] = useState([
    {
      id: 1,
      icon: <TotalInvited />,
      title: 'Total Invited',
      count: '28',
    },
    {
      id: 2,
      icon: <TotalParticipants />,
      title: 'Total Participants',
      count: '530',
    },
    {
      id: 3,
      icon: <ShowRate />,
      title: 'No - Show Rate',
      count: `8%`,
    },
    {
      id: 4,
      icon: <Attendance />,
      title: 'Attendance%',
      count: `98%`,
    },
  ]);
  const [noOfItems, setNoOfItems] = useState(0);
  const [participantDataList, setParticipantDataList] = useState([]);

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const getMonthlyReport = () => {
    dispatch(
      getMonthlyReportRequest({
        data: {
          type: 'farmer',
        },
        async callBack(response: any) {
          const report = response?.report;
          const updatedStatusList = [
            {
              id: 1,
              icon: <TotalInvited />,
              title: 'Total Invited',
              count: report?.totalInvited?.toFixed(0)?.toString() ?? '',
            },
            {
              id: 2,
              icon: <TotalParticipants />,
              title: 'Total Participants',
              count:
                report?.totalParticipantsCount?.toFixed(0)?.toString() ?? '',
            },
            {
              id: 3,
              icon: <ShowRate />,
              title: 'No - Show Rate',
              count: `${
                report?.totalOrganisation?.toFixed(0)?.toString() ?? ''
              }%`,
            },
            {
              id: 4,
              icon: <Attendance />,
              title: 'Attendance%',
              count: `${
                report?.totalAttendancePercentage?.toFixed(0)?.toString() ?? ''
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
      pageToDownload: 'participants',
      format: 'csv',
      module: {},
      order: 'ASC',
      fileName: 'participants',
      eventId: item?.event?.id,
      participantId: item?.id,
    };
    dispatch(
      downloadEventReport({
        data: payload,
        async callBack(response: any) {
          try {
            const csvData = response; // not response.text()
            const fileName = `${
              item?.participantName
            }_report_${Date.now()}.csv`;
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

  const getParticipantList = async (targetPage = 1, isFresh = false) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;

    setBottomLoader(true);

    dispatch(
      getReportsParticipantListRequest({
        data: {
          page: targetPage,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setNoOfItems(meta?.itemCount);
          setParticipantDataList(prev =>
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
    return (
      <FarmerListHeader
        noOfFarmer={noOfItems}
        // rightIcon={<Filter />}
      />
    );
  };

  const renderParticipantDataListItem = ({
    item,
  }: {
    item: {id: string; name: string; farmerId: string};
  }) => {
    return (
      <FarmerCard
        item={item}
        navigationTo={() =>
          navigation.navigate('diffusion_participantDataDetails_fieldOfficer', {
            data: item,
          })
        }
        showRightTile={
          <View style={styles.optionContainer}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate(
                  'diffusion_participantDataDetails_fieldOfficer',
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
    setParticipantDataList([]);
    getMonthlyReport();
    getParticipantList(1, true);
  }, []);

  useEffect(() => {
    if (page !== 1) getParticipantList(page);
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
            data={participantDataList}
            keyExtractor={item => item.id.toString()}
            stickyHeaderIndices={[0]}
            ListHeaderComponent={renderHeader}
            renderItem={renderParticipantDataListItem}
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

export default DiffusionParticipantData;
