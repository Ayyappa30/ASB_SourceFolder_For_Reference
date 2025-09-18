// core
import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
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
  CC_AuditRouteProp,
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

const dummyParticipantDetails = {
  producerGroup: 'Yes',
  auditType: 'Yes',
  maturePlants: 'Yes',
  HCV: 'Yes',
  infrastructureOthers: 'Yes',
  totalArea: 'Yes',
  percentageOfPlantedArea: 'Yes',
  plantingCycleProducerGroup: 'Yes',
  noOfPlantsOfAge0to3Years: 'Yes',
  noOfPlantsOfAge4to14Years: 'Yes',
  noOfPlantsOfAge5to25Years: 'Yes',
  noOfPlantsOfAgeupto25Years: 'Yes',
  CertifiedTonnageOfFFBProducerGroup: 'Yes',
  CertifiedTonnageOfFFBActualTonnage: 'Yes',
  CertifiedTonnageOfFFBForecasttonnage: 'Yes',
  SurveillanceAuditMillCapacity: 'Yes',
  SurveillanceAuditSelectSCCModel: 'Yes',
  SurveillanceAuditActual: 'Yes',
  SurveillanceAuditForecasttonnage: 'Yes',
};

const CC_InternalAuditReport: React.FC = () => {
  const dispatch = useAppDispatch();

  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_AuditRouteProp>();
  // const groupData = route?.params?.data;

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
    // Using Dummy Api Data --------------------------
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
    const data = {
      ...item,
      participantICNumber: '',
      participantID: '#00222',
      status:''
    };
    return <FarmerCard item={data} />;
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

  // added this for progress bar - Dummy data <><><><><
  let completionStatus = 70;

  const handleReportStatus = () => {
    return (
      <>
        <TouchableOpacity
          activeOpacity={0.5}
          style={styles.formDetailsContainer}
          onPress={() => {
            navigation.navigate('cc_internalAuditSupplyBase', {
              data: dummyParticipantDetails,
            });
          }}>
          <View style={styles.formDetailsContainer_1}>
            <View>
              <Text style={FONTS.txtStyleFuturaMedium(16, COLORS.primary)}>
                {'Internal Audit Report'}
              </Text>
              <Text style={FONTS.txtStyleFuturaMedium(12, COLORS.primary)}>
                {'Incomplete'}
              </Text>
            </View>
          </View>
          {completionStatus > 0 && (
            <View
              style={[
                completionStatus === 100
                  ? styles.progressBar_1
                  : styles.progressBar,
                {width: `${completionStatus}%`},
              ]}
            />
          )}
        </TouchableOpacity>
      </>
    );
  };
  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title={'Internal Audits'} navigation={navigation} />
      }
      bodyChildren={
        <View style={styles.flex_1}>
          <View style={[styles.container]}>
            <Text style={styles.headerTxt}>{'Audit Report'}</Text>
            <View>{handleReportStatus()}</View>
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

export default CC_InternalAuditReport;
