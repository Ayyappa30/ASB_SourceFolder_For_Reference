// core
import React, {useCallback, useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, Text, TouchableOpacity, View} from 'react-native';
import moment from 'moment';
import FastImage from 'react-native-fast-image';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {styles} from './styles';
import {COLORS, FONTS} from '../../../../../../themes';

// routes
import { useFocusEffect } from '@react-navigation/native';

// redux
import { useAppDispatch } from '../../../../../../redux/hooks';
import { getCCTrainingCompletionListRequest } from '../../../../../../redux/slices/main/fieldOfficer/cc/approvalsModuleSlice';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// svg icons
import Filter from '../../../../../../assets/svg/approvals/filter.svg';
import ModalClose from '../../../../../../assets/svg/modal/close.svg';

// custom components
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import ProgressBar from '../../../../../../components/progressBar';
import RadioButton from '../../../../../../components/radioButton';
import { NoParticipant } from '../../../../../../components/noDataFound';

interface CCTrainingCompletionTabProps {
  noOfItems: number;
  setNoOfItems: React.Dispatch<React.SetStateAction<any>>;
}

const ItemSeparatorComponent = () => (
  <View
    style={{
      borderBottomWidth: scale(1),
      borderBottomColor: COLORS.gray_5,
    }}
  />
);

const CCTrainingCompletionTab: React.FC<CCTrainingCompletionTabProps> = ({
  noOfItems,
  setNoOfItems,
}) => {
  const dispatch = useAppDispatch();

  // state
  const [isDateFilterModalVisible, setIsDateFilterModalVisible] =
    useState<boolean>(false);
  const statusOptions = [
    {id: 'training_approved', label: 'Approved'},
    {id: 'training_rejected', label: 'Rejected'},
    {id: 'in_event_training', label: 'Pending'},
  ];
  const [selectedStatus, setSelectedStatus] = useState('');
  const [page, setPage] = useState(1);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [participantList, setParticipantList] = useState<any[]>([]);

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const getParticipantList = async (targetPage = 1, isFresh = false) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;

    setBottomLoader(true);

    const payload = {
      status: selectedStatus,
      page: targetPage,
    };
    dispatch(
      getCCTrainingCompletionListRequest({
        data: payload,
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setNoOfItems((prev: any) => ({
            ...prev,
            trainingCompletion: meta?.itemCount,
          }));
          setHasMore(meta?.hasNextPage ?? false);
          setParticipantList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(error: any) {
          setHasMore(false);
          setBottomLoader(false);
        },
      }),
    ).finally(() => {
      setBottomLoader(false);
    });
  };

  const handleFilter = () => {
    setPage(1);
    setHasMore(true);
    setParticipantList([]);
    setIsDateFilterModalVisible(false);
    getParticipantList(1, true);
  };

  const renderHeader = () => {
    return (
      <FarmerListHeader
        noOfFarmer={noOfItems}
        rightIcon={<Filter />}
        headerRightIconPress={() => {
          setIsDateFilterModalVisible(true);
        }}
      />
    );
  };

  const renderItem = ({item, index}: any) => {
    return (
      <View style={styles.auditCardContainer}>
        <View
          style={[
            styles.rowWithjustifySpaceBtwn_AlignCenter,
            {
              alignItems: 'stretch',
            },
          ]}>
          <View
            style={[
              styles.rowWithAlignCenter,
              {
                alignItems: 'flex-start',
              },
            ]}>
            {item?.profileImageUrl ? (
              <FastImage
                source={{
                  uri: item?.profileImageUrl,
                  priority: FastImage.priority.high,
                  cache: FastImage.cacheControl.immutable,
                }}
                style={styles.profileImg}
              />
            ) : (
              <View style={[styles.profileImg, styles.letterStyle]}>
                <Text style={styles.letterTxt}>
                  {getInitials(item?.farmerName)}
                </Text>
              </View>
            )}
            <View
              style={{
                gap: scale(9),
              }}>
              <Text style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}>
                {item?.farmerName}
              </Text>
              <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                Participant ID#{item?.ccParticipantId}
              </Text>
            </View>
          </View>
          <View
            style={{
              justifyContent: 'space-between',
            }}>
            <Text style={[FONTS.txtStyleFuturaSemiBold(12, COLORS.gray_1)]}>
              {'Mode: '}
              <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                {formatString(item?.eventMode)}
              </Text>
            </Text>

            {(() => {
              let statusColor;
              let statusText;

              if (item?.trainingApprovalStatus === 'approved') {
                statusColor = COLORS.green_1;
                statusText = 'Approved';
              } else if (item?.trainingApprovalStatus === 'rejected') {
                statusColor = COLORS.red_22;
                statusText = 'Rejected';
              } else if (item?.trainingApprovalStatus === 'pending') {
                statusColor = COLORS?.yellow_5;
                statusText = 'Pending';
              }

              if (statusColor && statusText) {
                return (
                  <Text style={[FONTS.txtStyleFuturaSemiBold(12, statusColor)]}>
                    {statusText}
                  </Text>
                );
              }

              return null;
            })()}
          </View>
        </View>
        <ProgressBar
          percentage={'0%'}
          barColor={item?.trainingApprovalStatus === 'approved' ? COLORS.green_23 : COLORS.orange_5}
        />
        <View style={styles.detailRow}>
          <View style={styles.nameContainer}>
            <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
              Event
            </Text>
            <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
              {item?.event}
            </Text>
          </View>
          <View style={[styles.nameContainer]}>
            <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
              Milstone
            </Text>
            <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
              {item?.milestone}
            </Text>
          </View>
          <View
            style={[
              styles.nameContainer,
              {
                alignItems: 'flex-end',
              },
            ]}>
            <View style={styles.nameContainer}>
              <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                Module
              </Text>
              <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
                {item?.trainingModules[0]}
              </Text>
            </View>
          </View>
        </View>
        {item?.trainingApprovalStatus !== 'pending' ? (
          <View
            style={{
              gap: scale(8),
            }}>
            <View style={styles.rowWithjustifySpaceBtwn_AlignCenter}> 
              <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.black)]}>
                {`${item?.trainingApprovalStatus === 'approved' ? 'Approved By:' : 'Rejected By:'} ${item?.actionTakenBy}`}
              </Text>
              <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.black)]}>
                {moment(item?.trainingApprovalDate).format("DD-MM-YYYY")}
              </Text>
            </View>
            {item?.reason && (
              <Text style={[FONTS.txtStyleFuturaMedium(12, COLORS.red_20)]}>
                Reason: {item?.reason}
              </Text>
            )}
          </View>
        ) : null}
      </View>
    );
  };

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      setHasMore(true);
      setSelectedStatus('');
      setParticipantList([]);
      getParticipantList(1, true);
    }, []),
  );

  useEffect(() => {
    if (page !== 1) getParticipantList(page);
  }, [page]);

  return (
    <View>
      <FlatList
        style={styles.flatListStyle}
        showsVerticalScrollIndicator={false}
        data={participantList}
        keyExtractor={item => item?.ccParticipantId?.toString()}
        stickyHeaderIndices={[0]}
        ListHeaderComponent={renderHeader}
        renderItem={renderItem}
        ItemSeparatorComponent={ItemSeparatorComponent}
        nestedScrollEnabled={true}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={!bottomLoader ? <NoParticipant /> : null}
        ListFooterComponent={
          bottomLoader ? (
            <ActivityIndicator size="small" color={COLORS.primary} />
          ) : null
        }
      />
      <CrazyModal isVisible={isDateFilterModalVisible}>
        <View style={styles.dateFilterHeader}>
          <Text style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}>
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
          onChangeValue={(item: any) => setSelectedStatus(item?.id)}
          containerStyle={{marginVertical: moderateScale(7)}}
          labelStyle={[FONTS.txtStyleFuturaRegular(14, COLORS.black_1)]}
        />
        <Button
          buttonStyle={styles.searchButton}
          label="Apply"
          onPress={() => handleFilter()}
        />
      </CrazyModal>
    </View>
  );
};

export default CCTrainingCompletionTab;
