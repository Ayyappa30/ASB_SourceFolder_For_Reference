import {useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import Filter from '../../../../../../assets/svg/approvals/filter.svg';
import BaseContainer from '../../../../../../components/baseContainer';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import {MainHeader} from '../../../../../../components/header';
import {NavigationProp} from '../../../../../../routes';
import {COLORS, FONTS} from '../../../../../../themes';
import {getInitials} from '../../../../../../utility/common';
import {styles} from './styles';

type Props = {};
const ItemSeparator = () => {
  return <View style={styles.sperator} />;
};
const ParticipantVerificationList: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [trainingParticipantsList] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const [page] = useState(1);
  const [isDateFilterModalVisible, setIsDateFilterModalVisible] =
    useState(false);
  console.log({isDateFilterModalVisible, page});

  const renderHeader = () => {
    return (
      <FarmerListHeader
        noOfFarmer={trainingParticipantsList?.length}
        rightIcon={<Filter />}
        headerRightIconPress={() => setIsDateFilterModalVisible(true)}
      />
    );
  };
  const renderItem = ({item}: any) => {
    return (
      <TouchableOpacity
        onPress={() => {
          navigation.navigate(
            'CC_Participants_Verification_Participant_Detail',
          );
        }}
        style={styles.listContainer}>
        <View style={styles.cardInnerContainer}>
          <View style={styles.cardRow}>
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
            <View style={styles.farmerDetailsContainer}>
              <Text numberOfLines={1} style={styles.farmerName}>
                {'John Doe'}
              </Text>
              <Text numberOfLines={1} style={styles.farmerId}>
                {`Participant ID#00222`}
              </Text>
            </View>
          </View>
          <View style={styles.status}>
            <Text style={[FONTS.txtStyleFuturaMedium(12, COLORS.green_7)]}>
              Eligible
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <BaseContainer
      headerChildStyle={styles.header}
      bodyChildrenStyle={styles.bodyChildren}
      headerChild={<MainHeader navigation={navigation} />}
      bodyChildren={
        <View style={styles.container}>
          <View style={styles.headerContainer}>
            <Text style={styles.listHeaderText}>Verification</Text>
          </View>
          <View style={styles.farmerListContainer}>
            <FlatList
              showsVerticalScrollIndicator={false}
              data={trainingParticipantsList}
              keyExtractor={item => item?.toString()}
              stickyHeaderIndices={[0]}
              ListHeaderComponent={renderHeader}
              renderItem={renderItem}
              ItemSeparatorComponent={ItemSeparator}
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
          {/* </View> */}
        </View>
      }
    />
  );
};

export default ParticipantVerificationList;
