import {DrawerScreenProps} from '@react-navigation/drawer';
import React, {useCallback, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';

// components

// images  assets/svg/approvals/filter.svg
import NoFarmer from '../../../../assets/svg/event/noFarmer.svg';

// styles
import {styles} from './styles';

import {useFocusEffect} from '@react-navigation/native';
import {moderateScale, scale} from 'react-native-size-matters';
import {useDispatch} from 'react-redux';
import Search from '../../../../assets/svg/common/search.svg';
import BaseContainer from '../../../../components/baseContainer';
import FarmerListHeader from '../../../../components/farmerListHeader';
import {MainHeader} from '../../../../components/header';
import InputField from '../../../../components/inputField';
import {getCCDataCollectionFarmerListRequest} from '../../../../redux/slices/main/fieldOfficer/cc/dataCollectionModuleSlice';
import {COLORS, FONTS} from '../../../../themes';
import {formatString, getInitials} from '../../../../utility/common';

const RenderEmptyList = ({bottomLoader}: {bottomLoader: boolean}) => {
  if (bottomLoader) return;
  return (
    <View style={styles.emptyListContainer}>
      <NoFarmer />
      <Text style={styles.noFarmerText}>There are no Participants</Text>
    </View>
  );
};

const CC_DataCollection: React.FC<DrawerScreenProps<any>> = ({navigation}) => {
  const [bottomLoader] = useState(false);
  const [participantList, setParticipantList] = useState([]);
  const dispatch = useDispatch();

  const getFarmerList = () => {
    const query = {
      sortBy: 'name',
      order: 'ASC',
      page: 1,
      take: 10,
    };
    dispatch(
      getCCDataCollectionFarmerListRequest({
        query: query,
        async callBack(response: any) {
          if (Array.isArray(response?.data)) {
            setParticipantList(response?.data);
          } else {
            setParticipantList([]);
          }
          console.log('getCCDataCollectionFarmerListRequest', response);
        },
        async errCallBack(response: any) {
          console.log('errr', response);
        },
      }),
    );
  };
  useFocusEffect(
    useCallback(() => {
      getFarmerList();
    }, []),
  );
  const renderHeader = () => {
    return (
      <View
        style={{
          borderBottomWidth: scale(1),
          borderBottomColor: COLORS.gray_5,
        }}>
        <FarmerListHeader
          noOfFarmer={data.length}
          customHeaderStyle={[
            styles.listHeader,
            styles.listEmpty,
            {
              borderBottomWidth: 0,
            },
          ]}
        />
        <InputField
          containerStyle={{
            marginHorizontal: moderateScale(10),
            marginTop: 0,
            marginBottom: moderateScale(15),
          }}
          maxLength={50}
          placeholder="Search Farmers"
          placeholderTextColor={COLORS.gray_1}
          labelStyle={[FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1)]}
          leftIcon={<Search />}
          value={''}
          onFocus={() => {}}
          onBlur={() => {}}
          onChange={(value: string) => {
            console.log('value', value);
          }}
        />
      </View>
    );
  };

  const colors = (item: string) => {
    if (item == 'Eligible') {
      return COLORS.green_20;
    } else if (item == 'pending') {
      return COLORS.orange_10;
    } else if (item == 'partially') {
      return COLORS.blue_21;
    }
  };

  const renderItem = ({item, index}: {item: any; index: number}) => {
    let statusText = {color: COLORS.black_3};
    if (item?.status === 'Eligible') {
      statusText = {color: COLORS.green_7};
    } else if (item?.status === 'pending') {
      statusText = {color: COLORS.orange_6};
    } else if (item?.status === 'partially') {
      statusText = {color: COLORS.blue_4};
    }
    let statusLabel = '';
    if (item.status === 'partially') {
      statusLabel = 'Partially Verified';
    } else if (item.status === 'pending') {
      statusLabel = 'Yet To Verify';
    } else {
      statusLabel = formatString(item.status);
    }
    return (
      <TouchableOpacity
        onPress={() => {
          navigation.navigate('cc_DataCollectionDocument', {
            data: item,
          });
        }}>
        <View style={[index === data.length - 1 && styles.borderRadious]}>
          <View style={styles.listItemContainer}>
            <View style={styles.farmerDetails}>
              {item?.profileImage ? (
                <FastImage
                  source={{
                    uri: item?.profileImage,
                    priority: FastImage.priority.high,
                    cache: FastImage.cacheControl.immutable,
                  }}
                  style={styles.farmerImage}
                />
              ) : (
                <View style={[styles.farmerImage, styles.letterStyle]}>
                  <Text style={styles.letterTxt}>
                    {getInitials(item?.participant?.participantName)}
                  </Text>
                </View>
              )}
              <View style={styles.farmerDetailsContainer}>
                <Text numberOfLines={1} style={styles.farmerName}>
                  {item?.participant?.participantName}
                </Text>
                {item?.id && (
                  <Text
                    style={
                      styles.farmerId
                    }>{`Participant ID#${item?.participant?.id}`}</Text>
                )}
              </View>
            </View>
            {/* <View
              style={[
                styles.farmerStatusContainer,
                {
                  backgroundColor: colors(item?.status) ?? COLORS.gray_2,
                  borderRadius: 10,
                },
              ]}>
              <Text style={[styles.farmerStatus, statusText]}>
                {statusLabel}
              </Text>
            </View> */}
          </View>
          <View style={styles.space} />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <BaseContainer
      headerChild={<MainHeader navigation={navigation} />}
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      bodyChildren={
        <View style={styles.container}>
          <Text style={styles.header}>Data collection</Text>

          <FlatList
            data={participantList}
            keyExtractor={item => item?.id?.toString()}
            stickyHeaderIndices={[0]}
            ListHeaderComponent={renderHeader}
            renderItem={renderItem}
            nestedScrollEnabled={true}
            onEndReachedThreshold={0.5}
            //   onEndReached={loadMore}
            contentContainerStyle={styles.flatList}
            ListEmptyComponent={<RenderEmptyList bottomLoader={bottomLoader} />}
            ListFooterComponent={
              bottomLoader ? (
                <View style={{marginVertical: 10}}>
                  <ActivityIndicator size="small" color={COLORS.primary} />
                </View>
              ) : null
            }
          />
          {/* <View style={styles.nameContainer}>
            <Text style={[FONTS.txtStyleFuturaMedium(16, COLORS.black_3)]}>
              {'Vibin'}
            </Text>
            <Text style={[FONTS.txtStyleFuturaRegular(14, COLORS.gray_6)]}>
              {`Participant ID: ${'45665' ?? '-'}`}
            </Text>
          </View> */}
        </View>
      }
    />
  );
};

export default CC_DataCollection;

const data = [
  {
    participantName: 'Mohammed Afiq',
    id: '12345',
    status: 'Eligible',
  },
  {
    participantName: 'Mohammed Afiq',
    id: '12345',
    status: 'Eligible',
  },
  {
    participantName: 'Mohammed Afiq',
    id: '12345',
    status: 'Eligible',
  },
  {
    participantName: 'Mohammed Afiq',
    id: '12345',
    status: 'Eligible',
  },
  {
    participantName: 'Mohammed Afiq',
    id: '12345',
    status: 'Eligible',
  },
  {
    participantName: 'Afiq',
    id: '12345',
    status: 'Eligible',
  },
];
