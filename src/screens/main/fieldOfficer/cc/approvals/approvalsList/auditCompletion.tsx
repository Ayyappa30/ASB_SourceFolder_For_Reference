// core
import React, {useState} from 'react';
import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';
import moment from 'moment';

// styles and themes
import {styles} from './styles';
import {COLORS, FONTS} from '../../../../../../themes';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// svg icons
import Filter from '../../../../../../assets/svg/approvals/filter.svg';
import ModalClose from '../../../../../../assets/svg/modal/close.svg';
import Button from '../../../../../../components/button';

// custom components
import CrazyModal from '../../../../../../components/crazyModal';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import RadioButton from '../../../../../../components/radioButton';

interface CCAuditCompletionTabProps {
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

const CCAuditCompletionTab: React.FC<CCAuditCompletionTabProps> = ({
  noOfItems,
  setNoOfItems,
}) => {
  const navigation = useNavigation<NavigationProp>();

  // state
  const [isDateFilterModalVisible, setIsDateFilterModalVisible] =
    useState<boolean>(false);
  const statusOptions = [
    {id: 'profile_submitted', label: 'Profile Submitted'},
    {id: 'approved', label: 'Approved'},
    {id: 'rejected', label: 'Rejected'},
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
            <View
              style={{
                gap: scale(6),
              }}>
              <Text style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}>
                Isabella Moran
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
              Group Manager
            </Text>
            <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
              Saif Ahamad
            </Text>
          </View>
          <View style={styles.nameContainer}>
            <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
              Location
            </Text>
            <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
              Sabah
            </Text>
          </View>
        </View>

        <View style={styles.detailRow}>
          <View style={[styles.nameContainer, {alignSelf: 'flex-start'}]}>
            <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
              Organization
            </Text>
            <Text style={[FONTS.txtStyleFuturaMedium(14, COLORS.black)]}>
              Pertaniaga 4
            </Text>
          </View>
          <View
            style={[styles.nameContainer, {marginRight: moderateScale(15)}]}>
            <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
              Participants
            </Text>
            {true && (
              <View style={styles.nameContainer}>
                <View style={styles.avatarcontainer}>
                  {[1, 2, 3, 4, 5, 6, 7]?.map((item: any, index: number) => {
                    if (index < 4) {
                      let avatarBgColor;
                      let avatarTextColor;
                      if (index === 0) {
                        avatarBgColor = COLORS.blue_3;
                        avatarTextColor = COLORS.blue_20;
                      } else if (index === 1) {
                        avatarBgColor = COLORS.red_25;
                        avatarTextColor = COLORS.blue_20;
                      } else if (index === 2) {
                        avatarBgColor = COLORS.yellow_1;
                        avatarTextColor = COLORS.blue_20;
                      } else {
                        avatarBgColor = COLORS.violet_4;
                        avatarTextColor = COLORS.blue_20;
                      }
                      return (
                        <View
                          style={[
                            styles.avatar,
                            {
                              backgroundColor: avatarBgColor,
                            },
                          ]}
                          key={item?.id ?? item?.participantName ?? index}>
                          <Text
                            style={FONTS.txtStyleFuturaRegular(
                              10,
                              avatarTextColor,
                            )}>
                            {'Subin S'?.charAt(0).toUpperCase()}
                          </Text>
                        </View>
                      );
                    }
                  })}
                  {[1, 2, 3, 4, 5, 6, 7]?.length > 4 && (
                    <Text style={styles.extraCountTxt}>
                      {[1, 2, 3, 4, 5, 6, 7]?.length - 4}+
                    </Text>
                  )}
                </View>
              </View>
            )}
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
            setIsDateFilterModalVisible(false);
          }}
        />
      </CrazyModal>
    </View>
  );
};
export default CCAuditCompletionTab;
