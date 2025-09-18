// core
import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// svg
import Filter from '../../../../../../assets/svg/common/filter.svg';
import ModalClose from '../../../../../../assets/svg/modal/close.svg';

// custom components
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import CustomDateTimePicker from '../../../../../../components/customDatePicker';
import FarmerCard from '../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import RadioButton from '../../../../../../components/radioButton';

interface Participant {
  id: string;
  name: string;
  farmerId: string;
  ICNumber: string;
  reason?: string;
  status?: string;
  approvedBy?: string;
  rejectedBy?: string;
  progress?: string;
}

interface TvApprovalsAssessListProps {
  setNoOfItems: React.Dispatch<
    React.SetStateAction<{
      trace: number;
      assess: number;
    }>
  >;
}

const TV_Approvals_AssessList: React.FC<TvApprovalsAssessListProps> = ({
  setNoOfItems,
}) => {
  //dummy data
  const data = [
    {
      id: '1',
      name: 'John Doe',
      farmerId: 'Farmer ID#00222ID',
      ICNumber: '34689024',
      reason: '',
      status: 'Approved',
      approvedBy: 'Nur Rahiman',
      progress: '70',
    },
    {
      id: '2',
      name: 'Kaylyn Yokel',
      farmerId: 'Farmer ID#00222ID',
      ICNumber: '34689024',
      reason: 'Name mismatched',
      status: 'Rejected',
      rejectedBy: 'Nur Rahiman',
    },
    {
      id: '3',
      name: 'Kimberly Muro',
      farmerId: 'Farmer ID#00222ID',
      ICNumber: '34689024',
      status: 'Pending',
    },
    {
      id: '4',
      name: 'Jack Sause',
      farmerId: 'Farmer ID#00222ID',
      ICNumber: '34689024',
    },
    {
      id: '5',
      name: 'Rebekkah Lafantano',
      farmerId: 'Farmer ID#00222ID',
      ICNumber: '34689024',
    },

    {
      id: '6',
      name: 'Kaylyn Yokel',
      farmerId: 'Farmer ID#00222ID',
      ICNumber: '34689024',
    },
    {
      id: '7',
      name: 'Kimberly Muro',
      farmerId: 'Farmer ID#00222ID',
      ICNumber: '34689024',
    },
    {
      id: '8',
      name: 'Jack Sause',
      farmerId: 'Farmer ID#00222ID',
      ICNumber: '34689024',
    },
    {
      id: '9',
      name: 'Rebekkah Lafantano',
      farmerId: 'Farmer ID#00222ID',
      ICNumber: '34689024',
    },
    {
      id: '10',
      name: 'Kaylyn Yokel',
      farmerId: 'Farmer ID#00222ID',
      ICNumber: '34689024',
    },
    {
      id: '11',
      name: 'Kimberly Muro',
      farmerId: 'Farmer ID#00222ID',
      ICNumber: '34689024',
    },
    {
      id: '12',
      name: 'Jack Sause',
      farmerId: 'Farmer ID#00222ID',
      ICNumber: '34689024',
    },
    {
      id: '13',
      name: 'Rebekkah Lafantano',
      farmerId: 'Farmer ID#00222ID',
      ICNumber: '34689024',
    },
  ];

  const navigation = useNavigation<NavigationProp>();

  //state
  const [isDateFilterModalVisible, setIsDateFilterModalVisible] =
    useState(false);
  const dateOptions = [
    {id: '1', label: 'This Week'},
    {id: '2', label: 'This Month'},
    {id: '3', label: 'This Year'},
    {id: '4', label: 'Custom'},
  ];
  const [selectedDate, setSelectedDate] = useState('1');
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());

  const renderHeader = () => {
    return (
      <FarmerListHeader
        noOfFarmer={data?.length}
        rightIcon={<Filter />}
        headerRightIconPress={() => setIsDateFilterModalVisible(true)}
      />
    );
  };

  const renderItem = ({item}: {item: Participant}) => {
    let statusColor;
    if (item?.status == 'Approved') {
      statusColor = COLORS.green_7;
    } else if (item?.status == 'Rejected') {
      statusColor = COLORS.red_7;
    } else {
      statusColor = COLORS.orange_9;
    }

    return (
      <FarmerCard
        item={item}
        navigationTo={() =>
          navigation.navigate('tv_approvals_participantDetails_fieldOfficer', {
            data: item,
          })
        }
        identifier={
          <Text
            numberOfLines={1}
            style={FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)}>
            {`ICNumber: ${item?.ICNumber}`}
          </Text>
        }
        showRightTile={
          <Text
            style={[
              FONTS.txtStyleFuturaRegular(12, statusColor),
              {marginLeft: moderateScale(5)},
            ]}>
            {item?.status}
          </Text>
        }
      />
    );
  };

  useEffect(() => {
    setNoOfItems((prev: any) => ({...prev, assess: data.length}));
  }, []);

  return (
    <View style={styles.flex_1}>
      <View style={[styles.container_1, {paddingBottom: moderateScale(20)}]}>
        <View style={styles.participantListContainer}>
          <FlatList
            data={data}
            keyExtractor={item => item.id.toString()}
            stickyHeaderIndices={[0]}
            ListHeaderComponent={renderHeader}
            renderItem={renderItem}
            nestedScrollEnabled={true}
            ListEmptyComponent={<View></View>}
          />
        </View>
      </View>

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
        <Text style={styles.title}>Category</Text>
        <RadioButton
          data={dateOptions}
          value={selectedDate}
          onChangeValue={(item: any) => setSelectedDate(item?.id)}
          containerStyle={{marginVertical: moderateScale(7)}}
          labelStyle={[FONTS.txtStyleFuturaRegular(14, COLORS.black_1)]}
        />

        {selectedDate === '4' && (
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
          label="Apply"
          onPress={() => {
            setIsDateFilterModalVisible(false);
          }}
        />
      </CrazyModal>
    </View>
  );
};

export default TV_Approvals_AssessList;
