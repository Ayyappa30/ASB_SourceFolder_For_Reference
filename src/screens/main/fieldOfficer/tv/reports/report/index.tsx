// core
import React, {ReactNode, useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, Platform, Text, View} from 'react-native';
import RNFS from 'react-native-fs';
import {scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  getReportsCountRequest,
  getReportsListRequest,
  reportsDownloadRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/tv/reportsModuleSlice';

// svg icons
import Close from '../../../../../../assets/svg/approvals/close.svg';
import Tick from '../../../../../../assets/svg/participantsJourney/tick.svg';
import TotalParticipant from '../../../../../../assets/svg/training/dashboard/totalParticipants.svg';
import TotalCompletion from '../../../../../../assets/svg/tv/reports/eligible.svg';

// custom components
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import {NoParticipant} from '../../../../../../components/noDataFound';
import ParticipantReports from '../../../../../../components/participantReports';
import {showToast} from '../../../../../../components/toastMessage';

const RenderDetails = ({
  label_1,
  value_1,
  label_2,
  value_2,
}: {
  label_1?: string;
  value_1?: string | ReactNode;
  label_2?: string;
  value_2?: string | ReactNode;
}) => {
  return (
    <View style={styles.infoContainer_1}>
      {/* left part */}
      <View style={styles.infoContainer_2}>
        <View style={[styles.infoContainer_3, styles.infoContainer_4]}>
          <Text style={styles.labelStyle}>{label_1}</Text>
          {typeof value_1 === 'string' ? (
            <Text style={[FONTS.txtStyleFuturaMedium(12, COLORS.green_7)]}>
              {value_1}
            </Text>
          ) : (
            value_1
          )}
        </View>
      </View>
      {/* right part */}
      <View style={[styles.infoContainer_2, {alignItems: 'flex-end'}]}>
        <View style={[styles.infoContainer_3, styles.infoContainer_4]}>
          <Text style={styles.labelStyle}>{label_2}</Text>
          {typeof value_2 === 'string' ? (
            <Text style={[FONTS.txtStyleFuturaMedium(12, COLORS.green_7)]}>
              {value_2}
            </Text>
          ) : (
            value_2
          )}
        </View>
      </View>
    </View>
  );
};

const TV_Report: React.FC = () => {
  const dispatch = useAppDispatch();

  const navigation = useNavigation<NavigationProp>();

  //states
  const [statusList, setStatusList] = useState([
    {
      id: 1,
      icon: <TotalParticipant />,
      title: 'Total Participants',
      count: '',
    },
    {
      id: 2,
      icon: <TotalCompletion />,
      title: 'Avg MSPO Status',
      count: '',
    },
    {
      id: 3,
      icon: <TotalCompletion />,
      title: 'Avg MPOB Status',
      count: '',
    },
    {
      id: 4,
      icon: <TotalCompletion />,
      title: 'Avg RSPO Status',
      count: '',
    },
  ]);
  const [page, setPage] = useState(1);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [noOfItems, setNoOfItems] = useState(0);
  const [participantReportList, setParticipantReportList] = useState<any[]>([]);

  const getMonthlyReport = () => {
    dispatch(
      getReportsCountRequest({
        data: {
          type: 'farmerreport',
        },
        async callBack(response: any) {
          const report = response;
          const updatedStatusList = [
            {
              id: 1,
              icon: <TotalParticipant />,
              title: 'Total Participants',
              count: report?.totalParticipants ?? '-',
            },
            {
              id: 2,
              icon: <TotalCompletion />,
              title: 'Avg MSPO Status',
              count: report?.avgMspoStatus ?? '',
            },
            {
              id: 3,
              icon: <TotalCompletion />,
              title: 'Avg MPOB Status',
              count: report?.avgMpobStatus ?? '',
            },
            {
              id: 4,
              icon: <TotalCompletion />,
              title: 'Avg RSPO Status',
              count: report?.avgRspoStatus ?? '',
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

  const getParticipantList = async (targetPage = 1, isFresh = false) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;

    setBottomLoader(true);

    dispatch(
      getReportsListRequest({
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
          setParticipantReportList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(error: any) {
          console.error('Error');
        },
      }),
    ).finally(() => {
      setBottomLoader(false);
    });
  };

  const onPressDownload = (item: any) => {
    const payload = {
      pageToDownload: 'farm_Report',
      format: 'csv',
      module: {},
      order: 'ASC',
      fileName: 'farm_Report',
      farmID: item?.id,
    };
    dispatch(
      reportsDownloadRequest({
        data: payload,
        async callBack(response: any) {
          try {
            const csvData = response; // not response.text()
            const fileName = `${item?.id}_report_${Date.now()}.csv`;
            const path =
              Platform.OS === 'android'
                ? `${RNFS.DownloadDirectoryPath}/${fileName}`
                : `${RNFS.DocumentDirectoryPath}/${fileName}`;

            await RNFS.writeFile(path, csvData, 'utf8');
            showToast('success', 'File downloaded successfully', '');
          } catch (error) {
            console.log('Error downloading file:', error);
            showToast('error', 'Failed to download file', '');
          }
        },
        async errCallBack(error: any) {
          showToast('error', error, '');
        },
      }),
    );
  };

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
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
    return <FarmerListHeader noOfFarmer={noOfItems} />;
  };

  const renderPracticipantItem = ({item, index}: any) => {
    const data = {
      ...item?.farmerDetails?.participant,
      status: item?.farmerDetails?.approvalStatus,
      profilePicUrl: item?.farmerDetails?.profilePicUrl,
    };
    return (
      <ParticipantReports
        item={data}
        entireData={item}
        navigationTo={() =>
          navigation.navigate('tv_participantReportDetails_fieldOfficer', {
            data: item,
          })
        }
        onPressDownload={onPressDownload}>
        <View>
          <View style={{gap: scale(5)}}>
            <RenderDetails
              label_1={''}
              value_1={''}
              label_2={'MPOB Status:'}
              value_2={item?.mpobStatus ? <Tick /> : <Close />}
            />

            <RenderDetails
              label_1={'RSPO Status:'}
              value_1={item?.rspoStatus ? <Tick /> : <Close />}
              label_2={'MSPO Status:'}
              value_2={item?.mspoStatus ? <Tick /> : <Close />}
            />
          </View>
        </View>
      </ParticipantReports>
    );
  };

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    setParticipantReportList([]);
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
            data={participantReportList}
            keyExtractor={item => item.id.toString()}
            stickyHeaderIndices={[0]}
            ListHeaderComponent={renderHeader}
            renderItem={renderPracticipantItem}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListEmptyComponent={!bottomLoader ? <NoParticipant /> : null}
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

export default TV_Report;
