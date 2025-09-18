// core
import React, {useState} from 'react';
import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import moment from 'moment';
import FastImage from 'react-native-fast-image';
import {moderateScale, scale} from 'react-native-size-matters';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// styles and themes
import {styles} from '../styles';
import {COLORS, FONTS} from '../../../../../../themes';

// svg icons
import Filter from '../../../../../../assets/svg/approvals/filter.svg';
import ModalClose from '../../../../../../assets/svg/modal/close.svg';
import Button from '../../../../../../components/button';

// custom components
import CrazyModal from '../../../../../../components/crazyModal';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import RadioButton from '../../../../../../components/radioButton';

const CCExternalAuditTab = () => {
  const navigation = useNavigation<NavigationProp>();

  // state
  const [isDateFilterModalVisible, setIsDateFilterModalVisible] =
    useState<boolean>(false);

  const renderHeader = () => {
    return (
      <FarmerListHeader
        title="Groups"
        noOfFarmer={55}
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
           navigation.navigate('cc_externalAudit_report', {
            data: item,
          })
        }}
        style={styles.internalAuditCardContainer}>
        <View style={styles.rowWithjustifySpaceBtwn_AlignCenter}>
          <View style={styles.rowWithAlignCenter}>
            <View
              style={{
                gap: scale(6),
              }}>
              <Text style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}>
                RISS Group 1
              </Text>
            </View>
          </View>
          <View
            style={{
              alignItems: 'center',
              gap: scale(10),
            }}></View>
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
            style={[styles.nameContainer,  {marginLeft: moderateScale(95)}]}>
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
                            {'Ayyappa'?.charAt(0).toUpperCase()}
                          </Text>
                        </View>
                      );
                    }
                  })}
                  {[1, 2, 3, 4, 5, 6, 7]?.length > 2 && (
                    <Text style={styles.extraCountTxt}>
                      {[1, 2, 3, 4, 5, 6, 7]?.length - 2}+
                    </Text>
                  )}
                </View>
              </View>
            )}
          </View>
        </View>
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
    </View>
  );
};

export default CCExternalAuditTab;
