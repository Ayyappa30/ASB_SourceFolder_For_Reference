// core
import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import moment from 'moment';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {styles} from './styles';
import {COLORS, FONTS} from '../../../../../../themes';

// routes
import {useFocusEffect} from '@react-navigation/native';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {getCCEventRegistrationListRequest} from '../../../../../../redux/slices/main/fieldOfficer/cc/approvalsModuleSlice';

// utility
import {getInitials} from '../../../../../../utility/common';

// svg icons
import Filter from '../../../../../../assets/svg/approvals/filter.svg';
import ModalClose from '../../../../../../assets/svg/modal/close.svg';

// custom components
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import RadioButton from '../../../../../../components/radioButton';
import {NoParticipant} from '../../../../../../components/noDataFound';

interface CCEventRegistrationTabProps {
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

const CCEventRegistrationTab: React.FC<CCEventRegistrationTabProps> = ({
  noOfItems,
  setNoOfItems,
}) => {
  const dispatch = useAppDispatch();

  // state
  const [isDateFilterModalVisible, setIsDateFilterModalVisible] =
    useState<boolean>(false);
  const statusOptions = [
    {id: 'approved_to_attend', label: 'Approved'},
    {id: 'rejected_to_attend', label: 'Rejected'},
    {id: 'registered', label: 'Pending'},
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
      getCCEventRegistrationListRequest({
        data: payload,
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setNoOfItems((prev: any) => ({...prev, eventRegistration: meta?.itemCount}));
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
              id="nameContainer"
              style={{
                gap: scale(9),
              }}>
              <Text style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}>
                {item?.farmerName}
              </Text>
              <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                Participant ID#{item?.ccParticipantId}
              </Text>
              <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                Event: {item?.event}
              </Text>
            </View>
          </View>
          <View
            id="statusContainer"
            style={{
              justifyContent: 'space-between',
              alignItems:'flex-end'
            }}>
            {(() => {
              let statusColor;
              let statusText;

              if (item?.status === 'approved_to_attend') {
                statusColor = COLORS.green_1;
                statusText = 'Approved';
              } else if (item?.status === 'rejected_to_attend') {
                statusColor = COLORS.red_22;
                statusText = 'Rejected';
              } else if (item?.status === 'registered') {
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
            })()}
            <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
              Milestone: {item?.milestone}
            </Text>
          </View>
        </View>
        {item?.status !== 'registered' ? (
        <>
        <View style={styles.separator} />
          <View
            style={{
              gap: scale(8),
            }}>
            <View style={styles.rowWithjustifySpaceBtwn_AlignCenter}>
              <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.black)]}>
                {`${item?.status === 'approved_to_attend' ? 'Approved By:' : 'Rejected By:'} ${item?.actionTakenBy}`}
              </Text>
              <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.black)]}>
                {moment(item?.actionTakenOn).format("DD-MM-YYYY")}
              </Text>
            </View>
            {item?.reason && (
              <Text style={[FONTS.txtStyleFuturaMedium(12, COLORS.red_20)]}>
                Reason: {item?.reason}
              </Text>
            )}
          </View>
          </>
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

export default CCEventRegistrationTab;
