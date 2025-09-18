// core
import React, {useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, Platform, Text, View} from 'react-native';
import RNFS from 'react-native-fs';
import {scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  getReportsListRequest,
  reportsDownloadRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/tv/reportsModuleSlice';

// custom components
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import {NoParticipant} from '../../../../../../components/noDataFound';
import {showToast} from '../../../../../../components/toastMessage';
import CCReportsCard from '../../../../../../components/ccReportsCard';

const RenderDetails = ({
  label_1,
  value_1,
  label_2,
  value_2,
}: {
  label_1?: string;
  value_1?: string;
  label_2?: string;
  value_2?: string;
}) => {
  return (
    <View style={styles.infoContainer_1}>
      {/* left part */}
      <View style={styles.infoContainer_2}>
        <View style={[styles.infoContainer_3]}>
          <Text style={styles.labelStyle}>{label_1}</Text>
          <Text style={[FONTS.txtStyleFuturaMedium(12, COLORS.black)]}>
            {value_1}
          </Text>
        </View>
      </View>
      {/* right part */}
      <View style={[styles.infoContainer_2]}>
        <View style={[styles.infoContainer_3]}>
          <Text style={styles.labelStyle}>{label_2}</Text>
          <Text style={[FONTS.txtStyleFuturaMedium(12, COLORS.black)]}>
            {value_2}
          </Text>
        </View>
      </View>
    </View>
  );
};

const CC_UploadedReports: React.FC = () => {
  const dispatch = useAppDispatch();

  //states
  const [page, setPage] = useState(1);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [noOfItems, setNoOfItems] = useState(0);
  const [participantReportList, setParticipantReportList] = useState<any[]>([]);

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

  const renderHeader = () => {
    return (
      <FarmerListHeader noOfFarmer={noOfItems} title="Uploaded Reports " />
    );
  };

  const renderPracticipantItem = ({item, index}: any) => {
    const data = {
      ...item?.farmerDetails?.participant,
      status: '',
      farmID: '',
    };
    return (
      <CCReportsCard
        item={data}
        entireData={item}
        onPressDownload={onPressDownload}
        showProfile={false}>
        <View>
          <View style={{gap: scale(5)}}>
            <RenderDetails
              label_1={'Uploaded By'}
              value_1={'Saif'}
              label_2={'Uploaded Date'}
              value_2={'10/05/2025'}
            />
          </View>
        </View>
      </CCReportsCard>
    );
  };

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    setParticipantReportList([]);
    getParticipantList(1, true);
  }, []);

  useEffect(() => {
    if (page !== 1) getParticipantList(page);
  }, [page]);

  return (
    <View style={styles.flex_1}>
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

export default CC_UploadedReports;
