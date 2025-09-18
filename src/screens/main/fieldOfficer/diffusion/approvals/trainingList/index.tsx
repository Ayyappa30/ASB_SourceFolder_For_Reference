import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// svg
import Filter from '../../../../../../assets/svg/approvals/filter.svg';
import ModalClose from '../../../../../../assets/svg/modal/close.svg';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {getApprovalListRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/approvalsModuleSlice';

// utility
import {formatString} from '../../../../../../utility/common';

// custom component
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import CustomDateTimePicker from '../../../../../../components/customDatePicker';
import FarmerCard from '../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import RadioButton from '../../../../../../components/radioButton';
import { NoParticipant } from '../../../../../../components/noDataFound';

interface DiffusionTrainingListProps {
  noOfItems: number;
  setNoOfItems: React.Dispatch<
    React.SetStateAction<{
      Registration: number;
      TrainingCompleted: number;
    }>
  >;
}

const DiffusionTrainingList: React.FC<DiffusionTrainingListProps> = ({
  noOfItems,
  setNoOfItems,
}) => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  // state
  const [isDateFilterModalVisible, setIsDateFilterModalVisible] = useState(false);
  const statusOptions = [
    {id: 'accepted', label: 'Accepted'},
    {id: 'rejected', label: 'Rejected'},
    {id: 'pending', label: 'Pending'},
  ];
  const dateOptions = [
    {id: 'thisWeek', label: 'This Week'},
    {id: 'thisMonth', label: 'This Month'},
    {id: 'thisYear', label: 'This Year'},
    {id: 'custom', label: 'Custom'},
  ];
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [participantList, setParticipantList] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const renderHeader = () => {
    return (
      <FarmerListHeader
        noOfFarmer={noOfItems}
        rightIcon={<Filter />}
        headerRightIconPress={() => setIsDateFilterModalVisible(true)}
      />
    );
  };

  const renderItem = ({item}: {item: any}) => {
    let statusColor = COLORS.orange_9;
    if (item?.status === 'training_approved') {
      statusColor = COLORS.green_7;
    } else if (item?.status === 'training_rejected') {
      statusColor = COLORS.red_7;
    }

    const getStatusText = (status: string) => {
      switch (status) {
        case 'training_approved':
          return 'Approved';
        case 'training_rejected':
          return 'Rejected';
        case 'in_event_training':
          return 'Pending';
        default:
          return '';
      }
    };

    return (
      <FarmerCard
        item={item}
        navigationTo={() =>
          navigation.navigate('diffusion_trainingFarmerDetails_fieldOfficer', {
            data: item,
          })
        }
        showRightTile={
          <View
            style={{
              gap: scale(5),
              alignItems: 'center',
            }}>
            <Text style={FONTS.txtStyleFuturaSemiBold(12, COLORS.gray_1)}>
              Mode:{' '}
              <Text style={FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)}>
                {formatString(item?.eventParticipationMode)}
              </Text>
            </Text>
            <Text
              style={[
                FONTS.txtStyleFuturaSemiBold(12, statusColor),
                {marginLeft: moderateScale(5)},
              ]}>
              {getStatusText(item?.status)}
            </Text>
          </View>
        }
      />
    );
  };

  const handleFilter = () => {
    setPage(1);
    setHasMore(true);
    setParticipantList([]);
    setIsDateFilterModalVisible(false);
    getApprovalList(1, true);
  };

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const getApprovalList = async (targetPage = 1, isFresh = false) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;

    setBottomLoader(true);

    const payload: any = {
      tab: 'training_approved',
      dateCategory: selectedDate,
      phase: selectedStatus
        ? [selectedStatus]
        : ['pending', 'accepted', 'rejected'],
    };

    if (selectedDate === 'custom') {
      payload.startDate = startDate.toISOString();
      payload.endDate = endDate.toISOString();
    }
    dispatch(
      getApprovalListRequest({
        data: payload,
        page: targetPage,
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setNoOfItems((prev: any) => ({
            ...prev,
            TrainingCompleted: meta?.itemCount,
          }));
          setParticipantList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
          setHasMore(false);
        },
      }),
    ).finally(() => {
      setBottomLoader(false);
    });
  };

  useEffect(() => {
    getApprovalList();
  }, []);

  useEffect(() => {
    if (page !== 1) getApprovalList(page);
  }, [page]);

  return (
    <>
      <View style={styles.flex1}>
        <View style={styles.flex1}>
          <View style={styles.flatListContainer}>
            <FlatList
              data={participantList}
              keyExtractor={item => item.id.toString()}
              renderItem={renderItem}
              ListHeaderComponent={renderHeader}
              stickyHeaderIndices={[0]}
              onEndReachedThreshold={0.5}
              onEndReached={loadMore}
              ListEmptyComponent={!bottomLoader ? <NoParticipant/> : null}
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
        <Text style={styles.title}>Status</Text>
        <RadioButton
          data={statusOptions}
          value={selectedStatus}
          onChangeValue={(item: any) => {
            if (selectedStatus === item?.id) {
              setSelectedStatus('');
            } else {
              setSelectedStatus(item?.id);
            }
          }}
          containerStyle={{marginVertical: moderateScale(7)}}
          labelStyle={[FONTS.txtStyleFuturaRegular(14, COLORS.black_1)]}
        />
        <Text style={styles.title}>Category</Text>
        <RadioButton
          data={dateOptions}
          value={selectedDate}
          onChangeValue={(item: any) => {
            if (selectedDate === item?.id) {
              setSelectedDate('');
            } else {
              setSelectedDate(item?.id);
            }
          }}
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
              onConfirm={date => setStartDate(date)}>
              <TouchableOpacity style={styles.dateBorder}>
                <Text style={[FONTS.txtStyleFuturaRegular(14, COLORS.gray_2)]}>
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
              onConfirm={date => setEndDate(date)}
              limitToDate={startDate}>
              <TouchableOpacity style={styles.dateBorder}>
                <Text style={[FONTS.txtStyleFuturaRegular(14, COLORS.gray_2)]}>
                  {moment(endDate).format('DD-MM-YYYY')}
                </Text>
              </TouchableOpacity>
            </CustomDateTimePicker>
          </>
        )}

        <Button
          buttonStyle={styles.searchButton}
          label="Search"
          onPress={() => handleFilter()}
        />
      </CrazyModal>
    </>
  );
};

export default DiffusionTrainingList;
