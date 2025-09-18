// core
import React, {useState} from 'react';
import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import moment from 'moment';
import FastImage from 'react-native-fast-image';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {styles} from './styles';
import {COLORS, FONTS} from '../../../../../../themes';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// utility
import {getInitials} from '../../../../../../utility/common';

// svg icons
import Filter from '../../../../../../assets/svg/approvals/filter.svg';
import ModalClose from '../../../../../../assets/svg/modal/close.svg';
import Eye from '../../../../../../assets/svg/reports/eye.svg';

// custom components
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import RadioButton from '../../../../../../components/radioButton';

interface CCAuditReviewTabProps {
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

const CCAuditReviewTab: React.FC<CCAuditReviewTabProps> = ({
  noOfItems,
  setNoOfItems,
}) => {
  const navigation = useNavigation<NavigationProp>();
  const [isDateFilterModalVisible, setIsDateFilterModalVisible] =
    useState<boolean>(false);
  const statusOptions = [
    {id: 'training_completed', label: 'Training Completed'},
    {id: 'approved', label: 'Approved'},
    {id: 'rejected', label: 'Rejected'},
    {id: 'pending', label: 'Pending'},
  ];
  const [selectedStatus, setSelectedStatus] = useState('');

  const renderHeader = () => {
    return (
      <FarmerListHeader
        noOfFarmer={5}
        rightIcon={<Filter />}
        headerRightIconPress={() => {
          setIsDateFilterModalVisible(true);
        }}
      />
    );
  };

  const renderItem = ({item, index}: any) => {
    return (
      <TouchableOpacity
        onPress={() => {
          // navigation.navigate('CC_ApprovalDetail', {
          //   data: item,
          //   fromDataCollection: false,
          // });
        }}
        style={styles.auditCardContainer}>
        <View style={styles.rowWithjustifySpaceBtwn_AlignCenter}>
          <View style={styles.rowWithAlignCenter}>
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
                <Text style={styles.letterTxt}>{getInitials('Subin S')}</Text>
              </View>
            )}
            <View
              style={{
                gap: scale(6),
              }}>
              <Text style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}>
                Isabella Moran
              </Text>
              <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                IC: 1234 5678 2345
              </Text>
            </View>
          </View>
          <View
            style={{
              alignItems: 'center',
              gap: scale(10),
            }}>
            {/*
              Extract color based on index to avoid nested ternary in style prop
            */}
            {(() => {
              let statusColor;
              let statusText;
              let statusBgColor;

              if (index === 0) {
                statusColor = COLORS.green_1;
                statusBgColor = COLORS.green_2;
                statusText = 'Approved';
              } else if (index === 1) {
                statusColor = COLORS.red_22;
                statusBgColor = COLORS.red_15;
                statusText = 'Rejected';
              } else {
                statusColor = COLORS?.yellow_5;
                statusBgColor = COLORS.yellow_6;
                statusText = 'Pending';
              }

              return (
                <View
                  style={[
                    styles.statusContainer,
                    {backgroundColor: statusBgColor},
                  ]}>
                  <Text style={[FONTS.txtStyleFuturaSemiBold(12, statusColor)]}>
                    {statusText}
                  </Text>
                </View>
              );
            })()}
          </View>
        </View>
        <View style={styles.detailRow}>
          <View style={styles.nameContainer}>
            <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
              Data Completeness
            </Text>
            <TouchableOpacity
              activeOpacity={0.5}
              onPress={() => {}}
              style={styles.statusEyeRow}>
              <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
                {100}
              </Text>
              <Eye width={moderateScale(20)} height={moderateScale(20)} />
            </TouchableOpacity>
          </View>
          <View style={styles.nameContainer}>
            <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
              Document Completeness
            </Text>
            <TouchableOpacity
              activeOpacity={0.5}
              onPress={() => {}}
              style={styles.statusEyeRow}>
              <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
                {100}
              </Text>
              <Eye width={moderateScale(20)} height={moderateScale(20)} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.detailRow}>
          <View style={styles.nameContainer}>
            <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
              Farmer Journey
            </Text>
            <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
              Milestone A
            </Text>
          </View>
        </View>

        {(index == 0 || index == 1) && <View style={styles.separator} />}

        {index == 0 || index == 1 ? (
          <View
            style={{
              gap: scale(8),
            }}>
            <View style={styles.rowWithjustifySpaceBtwn_AlignCenter}>
              <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.black)]}>
                {`${index == 0 ? 'Approved By:' : 'Rejected By:'} Nur Rahiman`}
              </Text>
              <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.black)]}>
                {moment().format('DD-MM-YYYY')}
              </Text>
            </View>
            {index == 1 && (
              <Text style={[FONTS.txtStyleFuturaMedium(12, COLORS.red_20)]}>
                Reason: Training not completed
              </Text>
            )}
          </View>
        ) : null}
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <FlatList
        style={styles.flatListStyle}
        showsVerticalScrollIndicator={false}
        data={[1, 2, 3, 4, 5]}
        keyExtractor={item => item?.toString()}
        stickyHeaderIndices={[0]}
        ListHeaderComponent={renderHeader}
        renderItem={renderItem}
        ItemSeparatorComponent={ItemSeparatorComponent}
        nestedScrollEnabled={true}
        // onEndReached={loadMore}
        // onEndReachedThreshold={0.5}
        // ListEmptyComponent={!loading ? <NoParticipant /> : null}
        // ListFooterComponent={
        //   loading ? (
        //     <ActivityIndicator size="small" color={COLORS.primary} />
        //   ) : null
        // }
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
          onPress={() => {
            console.log("FILTER", selectedStatus)
            setIsDateFilterModalVisible(false);
          }}
        />
      </CrazyModal>
    </View>
  );
};
export default CCAuditReviewTab;
