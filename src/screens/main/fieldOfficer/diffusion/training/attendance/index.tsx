import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

// Styles
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// Routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// Redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  getTrainingEventListRequest,
  getTrainingEventParticipantListRequest,
  markAttendanceRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/trainingModuleSlice';

// SVG Icons
import Search from '../../../../../../assets/svg/common/search.svg';
import Close1 from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';
import SelectEvent from '../../../../../../assets/svg/training/selectEvent.svg';

// Custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import CustomDropdown from '../../../../../../components/dropdown';
import FarmerCard from '../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import {NavigationHeader} from '../../../../../../components/header';
import {NoParticipant} from '../../../../../../components/noDataFound';
import {showToast} from '../../../../../../components/toastMessage';

const RenderEmptyList = ({bottomLoader}: {bottomLoader: boolean}) => {
  if (bottomLoader) return null;
  return <NoParticipant />;
};
const renderActivityIndicator = () => (
  <ActivityIndicator size="small" color={COLORS.primary} />
);

const renderFooterContent = (bottomLoader: boolean) => {
  if (bottomLoader) {
    return renderActivityIndicator();
  }
  return null;
};

const ListFooter = ({bottomLoader}: {bottomLoader: boolean}) => {
  return renderFooterContent(bottomLoader);
};
const Diffusion_Attendance: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  // States
  const [eventList, setEventList] = useState<any[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<any>('');
  const [participantList, setParticipantList] = useState<any[]>([]);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [isHeaderChecked, setIsHeaderChecked] = useState(false);
  const [addBtnOptionVisible, setAddBtnOptionVisible] = useState(false);
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);

  // Toggle selection for individual items
  const toggleSelection = (id: string) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id],
    );
  };

  // Toggle header checkbox separately
  const toggleHeaderCheck = () => {
    setIsHeaderChecked(!isHeaderChecked);
    if (!isHeaderChecked) {
      let selectedId = [''];
      setSelectedItems([]);
      participantList?.map(item => {
        if (item?.attendanceMarked !== true) {
          selectedId.push(item?.participant?.id);
        }
      });
      setSelectedItems(selectedId);
    } else {
      setSelectedItems([]);
    }
  };

  const renderHeader = () => {
    const isDataAvailabel = participantList.filter(
      item => item.attendanceMarked !== true,
    );
    return (
      <FarmerListHeader
        noOfFarmer={participantList?.length}
        disabled={participantList?.length === 0 || isDataAvailabel.length === 0}
        checkBox
        isHeaderChecked={isHeaderChecked}
        toggleHeaderCheck={toggleHeaderCheck}
        rightIcon={<Search />}
        headerRightIconPress={() => {
          setAddBtnOptionVisible(false);
          navigation.navigate(
            'diffusion_training_searchParticipant_fieldOfficer',
            {
              id: selectedEvent,
              selectedItems: selectedItems,
              setSelectedItems: setSelectedItems,
            },
          );
        }}
      />
    );
  };

  const renderItem = ({item}: {item: any}) => {
    return (
      <FarmerCard
        item={item?.participant}
        participandDetails={item}
        checkBox
        selectedItems={selectedItems}
        toggleSelection={toggleSelection}
        type={'Attendance'}
        navigationTo={() => {
          setAddBtnOptionVisible(false);
          navigation.navigate(
            'diffusion_attendanceParticipantDetails_fieldOfficer',
            {
              data: item?.participant,
              eventId: selectedEvent,
              participandDetails: item,
            },
          );
        }}
      />
    );
  };

  const loadMore = () => {
    if (!bottomLoader && hasMore && selectedEvent) {
      setPage(prev => prev + 1);
    }
  };

  const getEventList = async () => {
    setBottomLoader(true);
    dispatch(
      getTrainingEventListRequest({
        data: {status: 'ongoing,upcoming,completed'},
        async callBack(response: any) {
          const events = response?.data?.map(
            ({eventName, id}: {eventName: string; id: number}) => ({
              value: id,
              label: eventName,
            }),
          );
          setEventList(events);
          setSelectedEvent(events[0]?.value);
          getParticipantList(1, true, events[0]?.value);
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
          setBottomLoader(false);
        },
      }),
    ).finally(() => {});
  };

  const getParticipantList = async (
    targetPage = 1,
    isFresh = false,
    eventId = '',
  ) => {
    if (!hasMore && !isFresh) return;

    setBottomLoader(true);

    dispatch(
      getTrainingEventParticipantListRequest({
        data: {
          search: '',
          page: targetPage,
          id: eventId,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);

          if (targetPage === 1) {
            setParticipantList(newData);
          } else {
            setParticipantList(prev => [...prev, ...newData]);
          }
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    ).finally(() => {
      setBottomLoader(false);
    });
  };

  const handleMarkAttendance = () => {
    if (selectedItems?.length == 0) return;

    const selectedParticipants = participantList.filter(participant =>
      selectedItems.includes(participant?.participant?.id),
    );

    const payload = {
      eventId: selectedEvent,
      updateAttendanceMarkParticipantDto: selectedParticipants.map(item => ({
        participantId: item.participant?.id,
        attendanceMarked: true,
      })),
    };
    dispatch(
      markAttendanceRequest({
        data: payload,
        async callBack(response: any) {
          setIsUpdateSuccessModalVisible(true);
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  };

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };

  useEffect(() => {
    getEventList();
  }, []);

  const onSelectEvent = (item: any) => {
    setSelectedEvent(item?.value);
    setPage(1);
    setHasMore(true);
    setParticipantList([]);

    getParticipantList(1, true, item?.value);
  };

  useEffect(() => {
    if (page !== 1) getParticipantList(page, false, selectedEvent);
  }, [page]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Attendance" navigation={navigation} />
      }
      bodyChildren={
        <>
          <TouchableWithoutFeedback
            onPress={() => setAddBtnOptionVisible(false)}>
            <View style={styles.container}>
              <View style={styles.buttonContainer}>
                <CustomDropdown
                  data={eventList}
                  value={selectedEvent}
                  onChange={onSelectEvent}
                  containerStyle={styles.dropdownContainer}
                  selectedTextStyle={FONTS.txtStyleFuturaRegular(
                    14,
                    COLORS.primary,
                  )}
                  iconStyle={{tintColor: COLORS.primary}}
                  leftIcon={<SelectEvent />}
                  placeholder="Select Event"
                  search
                />
                <View style={styles.buttonContainer_1}>
                  {/* <Button
                    label="Add Participant"
                    type="outlined"
                    buttonStyle={{width: '48%'}}
                    onPress={() => setAddBtnOptionVisible(!addBtnOptionVisible)}
                  /> */}
                  {addBtnOptionVisible && (
                    <View style={styles.optionContainer}>
                      <TouchableOpacity
                        onPress={() => {
                          setAddBtnOptionVisible(false);
                          navigation.navigate(
                            'diffusion_training_addParticipant_fieldOfficer',
                            {id: selectedEvent},
                          );
                        }}
                        style={styles.option_1}>
                        <Text style={styles.optionTitle}>Manual Entry</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        onPress={() => {
                          setAddBtnOptionVisible(false);
                          navigation.navigate(
                            'diffusion_training_uploadParticipants_fieldOfficer',
                            {id: selectedEvent},
                          );
                        }}
                        style={[styles.option_1, {borderBottomWidth: 0}]}>
                        <Text style={styles.optionTitle}>Upload</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                  <Button
                    label="Mark Attendance"
                    // buttonStyle={{width: '96%'}}
                    disabled={selectedItems?.length == 0}
                    onPress={() => handleMarkAttendance()}
                  />
                </View>
              </View>
              <View style={styles.container_1}>
                <View style={styles.farmerListContainer}>
                  <FlatList
                    data={participantList}
                    keyExtractor={item => item.id.toString()}
                    stickyHeaderIndices={[0]}
                    ListHeaderComponent={renderHeader}
                    renderItem={renderItem}
                    nestedScrollEnabled={true}
                    onEndReached={loadMore}
                    ListEmptyComponent={
                      <RenderEmptyList bottomLoader={bottomLoader} />
                    }
                    ListFooterComponent={
                      <ListFooter bottomLoader={bottomLoader} />
                    }
                  />
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>

          {/* mark attendance success modal */}
          <CrazyModal isVisible={isUpdateSuccessModalVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity hitSlop={15} onPress={() => handleClose()}>
                <Close1 />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <SuccessLarge />
              <Text style={styles.promptContainer}>Success!</Text>
              <Text style={[styles.promptContainer_1, {lineHeight: 35}]}>
                Attendance Has Been Marked Successfully
              </Text>
              <View style={styles.modalFooter}>
                <Button label={'Close'} onPress={() => handleClose()} />
              </View>
            </View>
          </CrazyModal>
        </>
      }
    />
  );
};

export default Diffusion_Attendance;
