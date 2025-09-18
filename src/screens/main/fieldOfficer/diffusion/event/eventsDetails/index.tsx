// core
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import Pdf from 'react-native-pdf';
import {scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// utility
import {screenHeight} from '../../../../../../utility/common';

// routes
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  getEventDetailsRequest,
  getEventParticipantListRequest,
  getUpdateEventStatusRequest,
  UpdateEventPhase,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';

// svg icons
import Search from '../../../../../../assets/svg/common/search.svg';
import Qr from '../../../../../../assets/svg/event/QR.svg';
import Attachment from '../../../../../../assets/svg/event/attachment.svg';
import LeftArrow from '../../../../../../assets/svg/modal/arrowLeftCircle.svg';
import RIGHtARROW from '../../../../../../assets/svg/modal/arrowRightCircle.svg';
import ModalClose from '../../../../../../assets/svg/modal/close.svg';

// custom components
import moment from 'moment';
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import EventCard from '../../../../../../components/eventCard';
import FarmerCard from '../../../../../../components/farmerCard';
import FarmerListHeader from '../../../../../../components/farmerListHeader';
import {NavigationHeader} from '../../../../../../components/header';
import {NoParticipant} from '../../../../../../components/noDataFound';
import {showToast} from '../../../../../../components/toastMessage';

type AttachmentItem = {
  fileType: string;
  title: string;
  url: string;
};

const Diffusion_EventDetails: React.FC = ({route}: any) => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const eventData = route?.params?.eventData;

  // state
  const [inviteBtnOptionVisible, setInviteBtnOptionVisible] = useState(false);
  const [addBtnOptionVisible, setAddBtnOptionVisible] = useState(false);
  const [moreOptionVisible, setMoreOptionVisible] = useState<string | null>(
    null,
  );
  const [eventDetails, setEventDetails] = useState<any>(null);
  const [participantList, setParticipantList] = useState<any[]>([]);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isEventStarted, setIsEventStarted] = useState(false);
  const [isPosterModalVisible, setIsPosterModalVisible] = useState(false);
  const [currentPosterIndex, setCurrentPosterIndex] = useState(0);
  const [fileSteps, setFileSteps] = useState<AttachmentItem[]>([]);
  const [noOfItem, setNoOfItem] = useState(0);

  const handleNextPoster = () => {
    setCurrentPosterIndex(prevIndex => (prevIndex + 1) % fileSteps.length);
  };

  const handlePreviousPoster = () => {
    setCurrentPosterIndex(
      prevIndex => (prevIndex - 1 + fileSteps.length) % fileSteps.length,
    );
  };

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const renderHeader = () => {
    return (
      <FarmerListHeader
        noOfFarmer={noOfItem}
        rightIcon={noOfItem > 0 ? <Search /> : ''}
        headerRightIconPress={() =>
          navigation.navigate(
            'diffusion_event_searchParticipant_fieldOfficer',
            {id: eventDetails?.id},
          )
        }
      />
    );
  };

  const renderItem = ({item}: {item: any}) => {
    return (
      <FarmerCard
        item={item}
        navigationTo={() =>
          navigation.navigate(
            'diffusion_event_participantDetails_fieldOfficer',
            {
              data: item,
            },
          )
        }
      />
    );
  };

  const hideOptions = () => {
    setMoreOptionVisible(null);
    setInviteBtnOptionVisible(false);
    setAddBtnOptionVisible(false);
  };

  const getEventDetails = () => {
    dispatch(
      getEventDetailsRequest({
        data: eventData?.id,
        date: eventData?.selectedDate ? eventData?.selectedDate : '',
        async callBack(response: any) {
          const firstEventDate = response?.event?.eventDetails?.[0]?.eventDate;
          if (firstEventDate) {
            if (
              moment(firstEventDate).isSameOrBefore(moment(), 'day') &&
              response?.event?.status !== 'completed'
            ) {
              setIsEventStarted(true); // Event is today or in the past
            } else {
              setIsEventStarted(false); // Event is in the future
            }
          } else {
            setIsEventStarted(false); // No date, treat as future
          }
          setEventDetails(response?.event);

          const attachmentForamter = response?.event?.attachementDetails.map(
            (item: any) => {
              return {
                fileType: item?.fileType,
                title: item?.attachementName,
                url: item?.url,
              };
            },
          );
          setFileSteps(attachmentForamter);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const getParticipantList = async (targetPage = 1, isFresh = false) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;

    setBottomLoader(true);

    dispatch(
      getEventParticipantListRequest({
        data: {
          page: targetPage,
          search: '',
          id: eventData?.id,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setNoOfItem(meta?.itemCount);
          setParticipantList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    ).finally(() => {
      setBottomLoader(false);
    });
  };

  const handleEvent = useCallback(() => {
    if (
      eventDetails?.status === 'upcoming' ||
      eventDetails?.subStatus == 'completed_event'
    ) {
      const status =
        eventDetails?.subStatus == 'completed_event' ? 'completed' : 'ongoing';
      updateEventStatus(status);
    } else {
      updateEventPhase();
    }
  }, [eventDetails]);

  const updateEventPhase = () => {
    let eventPhase = eventDetails?.subStatus;
    if (eventDetails?.subStatus === 'pre_survey_started') {
      eventPhase = 'training_started';
    } else if (eventDetails?.subStatus === 'training_started') {
      eventPhase = 'post_survey_started';
    } else if (eventDetails?.subStatus === 'post_survey_started') {
      eventPhase = 'attendance_started';
    } else if (eventDetails?.subStatus === 'attendance_started') {
      eventPhase = 'completed_event';
    }
    dispatch(
      UpdateEventPhase({
        id: eventDetails?.id,
        eventPhase: eventPhase,
        async callBack(response: any) {
          setPage(1);
          setHasMore(true);
          setParticipantList([]);
          getEventDetails();
          getParticipantList(1, true);
        },
        async errCallBack(response: any) {
          if (typeof response === 'string') {
            showToast('error', response, '');
          }
        },
      }),
    );
  };

  const updateEventStatus = (statusOfEvent: string) => {
    const payload = {
      status: statusOfEvent,
    };
    dispatch(
      getUpdateEventStatusRequest({
        data: payload,
        id: eventDetails?.id,
        async callBack(response: any) {
          setPage(1);
          setHasMore(true);
          setParticipantList([]);
          getEventDetails();
          getParticipantList(1, true);
        },
        async errCallBack(response: any) {
          if (typeof response === 'string') {
            showToast('error', response, '');
          }
          console.log('errr', response);
        },
      }),
    );
  };

  const eventModules = eventDetails?.eventDetails
    ?.flatMap((item: any) => item?.trainingInfo ?? [])
    ?.filter((module: any) => module != null);

  const listEventModules = useMemo(() => {
    const filterModulesName = eventDetails?.eventDetails?.find(
      (item: any) =>
        item?.eventDate === eventData?.eventDetails?.[0]?.eventDate,
    );
    let modules = '';
    if (filterModulesName?.trainingInfo?.length > 0) {
      filterModulesName?.trainingInfo?.forEach((element: any) => {
        if (modules?.length > 0) {
          modules = modules + ', ' + element?.trainingName;
        } else {
          modules = element?.trainingName;
        }
      });
    }
    return modules ?? '';
  }, [eventModules]);

  // const listEventModules = useCallback(() => {
  //   const filterModulesName = eventDetails?.eventDetails?.filter(
  //     (item: any) =>
  //       item?.eventDate === eventData?.eventDetails?.[0]?.eventDate,
  //   );

  //   const formattedModules =
  //     filterModulesName?.length === 1
  //       ? filterModulesName?.[0]?.trainingInfo?.[0]?.trainingName
  //       : '';

  //   return formattedModules ?? '';
  // }, [eventDetails, eventModules]);

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      setHasMore(true);
      setParticipantList([]);
      getEventDetails();
      getParticipantList(1, true);
    }, []),
  );

  useEffect(() => {
    if (page !== 1) getParticipantList(page);
  }, [page]);

  const renderStatusButtonLabel = useMemo(() => {
    let buttonLabel = 'Start Event';
    if (eventDetails?.status === 'ongoing') {
      buttonLabel = 'Start Pre survey';
      if (eventDetails?.subStatus === 'training_started') {
        buttonLabel = 'Start Training';
      }
      if (eventDetails?.subStatus === 'post_survey_started') {
        buttonLabel = 'Start Post survey';
      }
      if (eventDetails?.subStatus === 'attendance_started') {
        buttonLabel = 'Start Attendance';
      }
      if (eventDetails?.subStatus === 'completed_event') {
        buttonLabel = 'Complete Event';
      }
    }
    return buttonLabel;
  }, [eventDetails?.subStatus, eventDetails?.status]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={eventDetails?.eventName}
          navigation={navigation}
          rightIcon={<Qr />}
          onRightIconPress={() =>
            navigation.navigate('diffusion_QRCode_fieldOfficer', eventData)
          }
        />
      }
      bodyChildren={
        <>
          <ScrollView
            style={styles.container}
            contentContainerStyle={styles.bodyContentContainer}>
            <TouchableWithoutFeedback onPress={() => hideOptions()}>
              <View>
                <EventCard
                  item={eventDetails}
                  moreOptionVisible={moreOptionVisible}
                  setMoreOptionVisible={setMoreOptionVisible}
                  setEventList={setEventDetails}
                />

                <View style={styles.container_2}>
                  {eventModules?.length > 0 && (
                    <Text style={styles.descriptionText}>
                      {`Event Modules: ${listEventModules}`}
                    </Text>
                  )}
                  {fileSteps?.length > 0 && (
                    <View style={styles.attachmentContainer}>
                      <Attachment />
                      <Text style={styles.descriptionText}>
                        View the event poster:{' '}
                        <Text
                          onPress={() => setIsPosterModalVisible(true)}
                          style={{
                            ...FONTS.txtStyleFuturaRegular(12, COLORS.blue_14),
                            textDecorationLine: 'underline',
                          }}>
                          Open Poster
                        </Text>
                      </Text>
                    </View>
                  )}
                </View>

                <Text style={styles.descriptionText}>
                  {eventDetails?.description}
                </Text>

                <View style={styles.buttonContainer}>
                  {isEventStarted && (
                    <Button
                      label={renderStatusButtonLabel}
                      type="outlined"
                      onPress={() => handleEvent()}
                      disabled={eventDetails?.status == 'cancelled'}
                    />
                  )}
                  <View style={styles.buttonContainer_1}>
                    <Button
                      label="Invite Participants"
                      type="outlined"
                      buttonStyle={{width: '48%'}}
                      onPress={() => {
                        hideOptions();
                        setInviteBtnOptionVisible(!inviteBtnOptionVisible);
                      }}
                      disabled={eventDetails?.status == 'cancelled'}
                    />
                    {inviteBtnOptionVisible && (
                      <View style={styles.optionContainer}>
                        <TouchableOpacity
                          onPress={() => {
                            hideOptions();
                            navigation.navigate(
                              'diffusion_manualInviteParticipant_fieldOfficer',
                              {id: eventDetails?.id},
                            );
                          }}
                          style={styles.option_1}>
                          <Text style={styles.optionTitle}>Manual Entry</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          onPress={() => {
                            hideOptions();
                            navigation.navigate(
                              'diffusion_event_uploadFarmer_fieldOfficer',
                              {id: eventDetails?.id, inviteParticipant: true},
                            );
                          }}
                          style={[styles.option_1, {borderBottomWidth: 0}]}>
                          <Text style={styles.optionTitle}>Upload</Text>
                        </TouchableOpacity>
                      </View>
                    )}

                    <Button
                      label="Add Participant"
                      buttonStyle={{width: '48%'}}
                      onPress={() => {
                        hideOptions();
                        setAddBtnOptionVisible(!addBtnOptionVisible);
                      }}
                      disabled={eventDetails?.status == 'cancelled'}
                    />
                    {addBtnOptionVisible && (
                      <View style={[styles.optionContainer, {right: 0}]}>
                        <TouchableOpacity
                          onPress={() => {
                            setAddBtnOptionVisible(false);
                            navigation.navigate(
                              'diffusion_event_addParticipant_fieldOfficer',
                              {id: eventDetails?.id},
                            );
                          }}
                          style={styles.option_1}>
                          <Text style={styles.optionTitle}>Manual Entry</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          onPress={() => {
                            setAddBtnOptionVisible(false);
                            navigation.navigate(
                              'diffusion_event_uploadFarmer_fieldOfficer',
                              {id: eventDetails?.id, inviteParticipant: false},
                            );
                          }}
                          style={[styles.option_1, {borderBottomWidth: 0}]}>
                          <Text style={styles.optionTitle}>Upload</Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                </View>
                <View style={{height: screenHeight * 0.55}}>
                  <View style={styles.farmerListContainer}>
                    <FlatList
                      data={participantList}
                      keyExtractor={item => item.id.toString()}
                      stickyHeaderIndices={[0]}
                      ListHeaderComponent={renderHeader}
                      renderItem={renderItem}
                      nestedScrollEnabled={true}
                      ListEmptyComponent={
                        !bottomLoader ? <NoParticipant /> : null
                      }
                      onEndReached={loadMore}
                      onEndReachedThreshold={0.5}
                      ListFooterComponent={
                        bottomLoader ? (
                          <ActivityIndicator
                            size="small"
                            color={COLORS.primary}
                          />
                        ) : null
                      }
                    />
                  </View>
                </View>
              </View>
            </TouchableWithoutFeedback>
          </ScrollView>

          <CrazyModal isVisible={isPosterModalVisible}>
            <View style={styles.filterHeader}>
              <Text style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}>
                Poster
              </Text>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setIsPosterModalVisible(false);
                }}>
                <ModalClose />
              </TouchableOpacity>
            </View>
            <View style={styles.headerHR} />

            <View style={styles.posterContainer}>
              <TouchableOpacity
                activeOpacity={0.5}
                onPress={handlePreviousPoster}>
                <LeftArrow />
              </TouchableOpacity>
              <Text style={styles.header} numberOfLines={1}>
                {fileSteps[currentPosterIndex]?.title}
              </Text>
              <TouchableOpacity activeOpacity={0.5} onPress={handleNextPoster}>
                <RIGHtARROW />
              </TouchableOpacity>
            </View>

            <View style={{alignItems: 'center'}}>
              {fileSteps[currentPosterIndex]?.fileType == 'jpg' ||
              fileSteps[currentPosterIndex]?.fileType == 'jpeg' ||
              fileSteps[currentPosterIndex]?.fileType == 'png' ? (
                <FastImage
                  resizeMode="contain"
                  source={{
                    uri: fileSteps[currentPosterIndex]?.url,
                    priority: FastImage.priority.high,
                    cache: FastImage.cacheControl.immutable,
                  }}
                  style={styles.posterContainer_1}
                />
              ) : (
                fileSteps[currentPosterIndex]?.fileType == 'pdf' && (
                  <Pdf
                    trustAllCerts={false}
                    source={{
                      uri: fileSteps[currentPosterIndex]?.url,
                    }}
                    style={[styles.posterContainer_1, {height: scale(250)}]}
                    renderActivityIndicator={() => (
                      <ActivityIndicator color={COLORS.primary} size="small" />
                    )}
                  />
                )
              )}
            </View>
          </CrazyModal>
        </>
      }
    />
  );
};

export default Diffusion_EventDetails;
