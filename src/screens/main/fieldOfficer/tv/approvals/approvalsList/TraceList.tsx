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
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// svg
import Filter from '../../../../../../assets/svg/common/filter.svg';
import ModalClose from '../../../../../../assets/svg/modal/close.svg';

// custom components
import moment from 'moment';
import {useDispatch} from 'react-redux';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import CustomDateTimePicker from '../../../../../../components/customDatePicker';
import {ParticipantsApprovalCard} from '../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import IntimationText from '../../../../../../components/intimationText';
import RadioButton from '../../../../../../components/radioButton';
import {getTVApprovalStatus} from '../../../../../../redux/slices/main/fieldOfficer/tv/approval';

interface Participant {
  id: string;
  name: string;
  farmerId: string;
  ICNumber: string;
  reason?: string;
  status?: string;
  score?: string;
  ttpCompleteness?: string;
  documentationStatus?: string;
  fieldOfficerName?: string;
  date?: string;
  rejectedReason?: string;
  approvedBy?: string;
  rejectedBy?: string;
}

interface TvApprovalsTraceListProps {}

const TVApprovalsTraceList: React.FC<TvApprovalsTraceListProps> = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useDispatch();

  //state
  const [isDateFilterModalVisible, setIsDateFilterModalVisible] =
    useState(false);
  const dateOptions = [
    {id: 'thisWeek', label: 'This Week'},
    {id: 'thisMonth', label: 'This Month'},
    {id: 'thisYear', label: 'This Year'},
    {id: 'custom', label: 'Custom'},
  ];
  const [approvalData, setApprovalData] = useState<any>();
  const [selectedDate, setSelectedDate] = useState('');
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [hasMore, setHasMore] = useState(false);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [page, setPage] = useState(1);

  useFocusEffect(
    useCallback(() => {
      getApprovalData({
        category: '',
        startDate: '',
        endDate: '',
        page: 1,
      });
    }, []),
  );

  const getApprovalData = (data: any) => {
    setBottomLoader(true);
    dispatch(
      getTVApprovalStatus({
        data: data,
        async callBack(response: any) {
          console.log('response', response?.data);
          let data = response?.data;
          if (page > 1) {
            setApprovalData((pre: any) => [
              ...pre,
              ...(Array.isArray(response?.data) ? response.data : []),
            ]);
          } else {
            setApprovalData(Array.isArray(response?.data) ? response.data : []);
          }
          setApprovalData(Array.isArray(response?.data) ? response.data : []);
          setHasMore(data.meta?.hasNextPage ?? false);
          setBottomLoader(false);
        },
        async errCallBack(response: any) {
          setBottomLoader(false);
        },
      }),
    );
  };

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  useEffect(() => {
    let data = {
      category: selectedDate,
      startDate: startDate,
      endDate: endDate,
      page: page,
    };
    if (page !== 1) getApprovalData(data);
  }, [page]);

  const onPressFilter = () => {
    let data = {
      category: selectedDate,
      startDate: startDate,
      endDate: endDate,
      page: page,
    };
    getApprovalData(data);
    setIsDateFilterModalVisible(false);
  };

  const renderItem = ({item}: {item: Participant}) => {
    return (
      <View style={styles.participantListContainer}>
        <ParticipantsApprovalCard
          item={item}
          navigationTo={() =>
            navigation.navigate(
              'tv_approvals_participantDetails_fieldOfficer',
              {
                data: item,
              },
            )
          }
        />
      </View>
    );
  };

  return (
    <View style={styles.flex_1}>
      <View style={[styles.container_1, {paddingBottom: moderateScale(20)}]}>
        <FarmerListHeader
          customRightIcon={styles.customRightIcon}
          customHeaderStyle={styles.customHeaderStyle}
          noOfFarmer={approvalData?.length}
          rightIcon={<Filter />}
          headerRightIconPress={() => setIsDateFilterModalVisible(true)}
        />
        <View style={{marginBottom: 50}}>
          <FlatList
            data={approvalData}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            nestedScrollEnabled={true}
            ListEmptyComponent={
              !bottomLoader ? (
                <View style={styles.emptyContainer}>
                  <IntimationText type="default" message="No Data Found" />
                </View>
              ) : (
                <></>
              )
            }
            onEndReached={loadMore}
            ListFooterComponent={
              bottomLoader ? (
                <ActivityIndicator size="small" color={COLORS.primary} />
              ) : null
            }
          />
        </View>
      </View>

      <CrazyModal isVisible={isDateFilterModalVisible}>
        <View style={styles.dateFilterHeader}>
          <Text style={[FONTS.txtStyleFuturaSemiBold(16, COLORS.black_1)]}>
            Filter
          </Text>
          <TouchableOpacity
            hitSlop={15}
            onPress={() => {
              setIsDateFilterModalVisible(false);
            }}>
            <ModalClose />
          </TouchableOpacity>
        </View>
        <View style={styles.headerHR} />
        <Text style={styles.title}>Category</Text>
        <RadioButton
          data={dateOptions}
          value={selectedDate}
          onChangeValue={(item: any) => setSelectedDate(item?.id)}
          containerStyle={{marginVertical: moderateScale(7)}}
          labelStyle={[FONTS.txtStyleFuturaRegular(14, COLORS.black_1)]}
        />

        {selectedDate === 'custom' && (
          <>
            <View style={styles.spacer15} />
            <Text
              style={[
                FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
                styles.dateHeading,
              ]}>
              Start Date
            </Text>
            <CustomDateTimePicker
              mode="date"
              limitFromDate={new Date()}
              onConfirm={date => setStartDate(date)}>
              <TouchableOpacity style={styles.dateBorder}>
                <Text style={[FONTS.txtStyleFuturaRegular(14, COLORS.gray_1)]}>
                  {moment(startDate).format('DD-MM-YYYY')}
                </Text>
              </TouchableOpacity>
            </CustomDateTimePicker>
            <View style={styles.spacer15} />
            <Text
              style={[
                FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
                styles.dateHeading,
              ]}>
              End Date
            </Text>
            <CustomDateTimePicker
              mode="date"
              limitFromDate={new Date()}
              onConfirm={date => setEndDate(date)}
              limitToDate={startDate}>
              <TouchableOpacity style={styles.dateBorder}>
                <Text style={[FONTS.txtStyleFuturaRegular(14, COLORS.gray_1)]}>
                  {moment(endDate).format('DD-MM-YYYY')}
                </Text>
              </TouchableOpacity>
            </CustomDateTimePicker>
          </>
        )}

        <Button
          labelStyle={styles.filterButtonLabel}
          buttonStyle={styles.searchButton}
          label="Apply"
          onPress={onPressFilter}
        />
      </CrazyModal>
    </View>
  );
};

export default TVApprovalsTraceList;
