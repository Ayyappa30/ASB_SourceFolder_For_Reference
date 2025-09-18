import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';
import React, {useCallback, useEffect, useState} from 'react';
import {
  Linking,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import {ActivityIndicator} from 'react-native-paper';
import Pdf from 'react-native-pdf';
import Carousel from 'react-native-reanimated-carousel';
import {scale} from 'react-native-size-matters';
import {useDispatch} from 'react-redux';

// svg icons
import Attachment from '../../../../../../assets/svg/farmerEvent/attachment.svg';
import Calendar from '../../../../../../assets/svg/farmerEvent/calender.svg';
import Clock from '../../../../../../assets/svg/farmerEvent/clock.svg';
import Location from '../../../../../../assets/svg/farmerEvent/location.svg';
import LeftArrow from '../../../../../../assets/svg/modal/arrowLeftCircle.svg';
import RIGHtARROW from '../../../../../../assets/svg/modal/arrowRightCircle.svg';
import ModalClose from '../../../../../../assets/svg/modal/close.svg';

// cpmponent
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {NavigationHeader} from '../../../../../../components/header';
import {COLORS, FONTS, IMAGES} from '../../../../../../themes';

import {STRINGS} from '../../../../../../constants/strings';
import {formatString, screenHeight} from '../../../../../../utility/common';
import {styles} from './styles';

// redux
import CrazyModal from '../../../../../../components/crazyModal';
import {useAppSelector} from '../../../../../../redux/hooks';
import {updateDeepLink} from '../../../../../../redux/slices/authSlice';
import {
  getEventDetailsRequest_farmer,
  getImageURLRequest_farmer,
} from '../../../../../../redux/slices/main/farmer/diffusion/eventModuleSlice';
import {getParticipantsHomePageDetails_Farmer} from '../../../../../../redux/slices/main/farmer/diffusion/home';

const FarmerEventDetails: React.FC = ({navigation, route}: any) => {
  const {eventData, id} = route.params;
  const layout = useWindowDimensions();
  const [isEventStarted, setIsEventStarted] = useState(false);
  const [eventDetails, setEventDetails] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [nextSurvey, setNextSurvey] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [isPosterModalVisible, setIsPosterModalVisible] = useState(false);
  const [currentPosterIndex, setCurrentPosterIndex] = useState(0);
  const [fileSteps, setFileSteps] = useState<any[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const dispatch = useDispatch();
  const {farmerDetails, farmerHomePageDetails} = useAppSelector(
    state => state?.home,
  );

  const handleNextPoster = () => {
    setCurrentPosterIndex(prevIndex => (prevIndex + 1) % fileSteps.length);
  };

  const handlePreviousPoster = () => {
    setCurrentPosterIndex(
      prevIndex => (prevIndex - 1 + fileSteps.length) % fileSteps.length,
    );
  };

  const responseHandler = (response: any, url?: string) => {
    setIsLoading(false);
    handleEventStartStatus(response);
    determineNextSurvey(response?.surveyStatus);
    setEventDetails({
      ...response?.event,
      url: url,
      participant: response?.participant,
      isParticipantMapped: response?.isParticipantMapped,
      surveyStatus: response?.surveyStatus,
      registeredEventFound: response?.registeredEventFound,
    });
  };

  const handleEventStartStatus = (response: any) => {
    const firstEventDate = response?.event?.eventDetails?.[0]?.eventDate;
    console.log('isEventStarted', isEventStarted);

    if (firstEventDate) {
      setIsEventStarted(moment(firstEventDate).isSameOrBefore(moment(), 'day'));
    } else {
      setIsEventStarted(false); // No date, treat as future
    }
  };

  const determineNextSurvey = (surveyStatuses: any) => {
    if (
      !surveyStatuses ||
      (surveyStatuses?.demographicSurvey === null &&
        surveyStatuses?.preSurvey === null &&
        surveyStatuses?.postSurvey === null &&
        surveyStatuses?.post3MonthSurvey === null &&
        surveyStatuses?.consentOfSurvey === null) ||
      ((surveyStatuses?.consentOfSurvey === null ||
        surveyStatuses?.consentOfSurvey === 'pending' ||
        surveyStatuses?.consentOfSurvey === 'sent') &&
        surveyStatuses?.demographicSurvey === 'pending' &&
        surveyStatuses?.preSurvey === 'pending' &&
        surveyStatuses?.postSurvey === 'pending' &&
        surveyStatuses?.post3MonthSurvey === 'pending')
    ) {
      setNextSurvey('consentOfSurvey');
    } else if (
      (surveyStatuses?.demographicSurvey === 'pending' ||
        surveyStatuses?.demographicSurvey === 'sent') &&
      surveyStatuses?.consentOfSurvey === 'submitted'
    ) {
      setNextSurvey('demographicSurvey');
    } else if (
      surveyStatuses?.demographicSurvey === 'submitted' &&
      (surveyStatuses?.preSurvey === 'pending' ||
        surveyStatuses?.preSurvey === 'sent')
    ) {
      setNextSurvey('preSurvey');
    } else if (
      surveyStatuses?.preSurvey === 'submitted' &&
      (surveyStatuses?.postSurvey === 'pending' ||
        surveyStatuses?.postSurvey === 'sent')
    ) {
      setNextSurvey('postSurvey');
    } else if (
      surveyStatuses?.postSurvey === 'submitted' &&
      (surveyStatuses?.post3MonthSurvey === 'pending' ||
        surveyStatuses?.post3MonthSurvey === 'sent')
    ) {
      setNextSurvey('post3MonthSurvey');
    } else {
      setNextSurvey('consentOfSurvey');
    }
  };

  const handleFileUpload = ({val, details}: any) => {
    if (val) {
      dispatch(
        getImageURLRequest_farmer({
          data: val,
          async callBack(response: any) {
            responseHandler(details, response.url);
          },
          async errCallBack(response: any) {
            console.log('errr');
            responseHandler(details);
          },
        }),
      );
    } else {
      responseHandler(details);
    }
  };

  const getEventDetails = () => {
    setIsLoading(true);
    dispatch(
      getEventDetailsRequest_farmer({
        data: {eventId: eventData?.id ?? id, participantId: farmerDetails?.id},
        async callBack(response: any) {
          console.log('response 111111', response);

          if (response?.event?.attachementDetails?.[0]?.attachementLink) {
            handleFileUpload({
              val: response.event.attachementDetails[0].attachementLink,
              details: response,
            });
          } else {
            responseHandler(response);
          }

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
          setIsLoading(false);
          //  post_survey,UI
        },
      }),
    );
  };

  useEffect(() => {
    if (nextSurvey === 'postsurvey') {
      dispatch(
        getParticipantsHomePageDetails_Farmer({
          data: {},
          async callBack(response: any) {
            setIsLoading(false);
          },
          async errCallBack(response: any) {
            setIsLoading(false);
          },
        }),
      );
    }
  }, [nextSurvey]);

  useEffect(() => {
    dispatch(updateDeepLink(''));
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      getEventDetails();
    }, [farmerDetails]),
  );

  const onPressPoster = () => {
    setIsPosterModalVisible(true);
  };

  const onPressButton2 = () => {
    navigation.navigate('farmer_Event_AddParticipant', {
      eventDetails: eventDetails,
    });
  };

  const onSuccess = (val: boolean) => {
    if (val) {
      getEventDetails();
    }
  };

  const disabledButton = () => {
    if (
      !farmerHomePageDetails?.isTrainingCompleted &&
      nextSurvey === 'postSurvey'
    ) {
      return true;
    } else if (
      // eventDetails?.status === 'Completed' &&
      eventDetails?.surveyStatus?.post3MonthSurvey === 'submitted'
    ) {
      return true;
    } else {
      return false;
    }
  };

  const imageData: any = eventDetails?.attachementDetails?.filter((item: any) =>
    ['jpg', 'jpeg', 'png'].includes(item?.fileType?.toLowerCase()),
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      getEventDetails();
    }, 1500);
  }, [farmerDetails, eventData, id]);

  const renderItem = ({item, index}: any) => {
    return (
      <FastImage
        key={index?.toString()}
        source={{
          uri: item?.url,
          priority: FastImage.priority.high,
          cache: FastImage.cacheControl.immutable,
        }}
        resizeMode={FastImage.resizeMode.contain}
        style={{
          height: 222,
          width: '100%',
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
        }}
      />
    );
  };
  const renderEventActionButtons = () => {
    if (!eventDetails?.registeredEventFound) {
      return (
        <Button
          buttonStyle={[styles.searchButton, styles.registerButton]}
          label="Register for Event"
          onPress={onPressButton2}
        />
      );
    }

    if (eventDetails?.participant?.status === 'registered') {
      return (
        <View style={styles.registeredView}>
          <Text style={styles.eventDetails}>Waiting for approval</Text>
        </View>
      );
    }

    const isEligibleForSurvey =
      eventDetails?.isParticipantMapped &&
      eventDetails?.surveyStatus?.post3MonthSurvey !== 'submitted';

    if (isEligibleForSurvey) {
      const isConsentSurvey = nextSurvey === 'consentOfSurvey';

      return (
        <>
          <Button
            buttonStyle={[styles.searchButton, styles.registerButton]}
            disabled={disabledButton()}
            label={
              STRINGS.surveyType[nextSurvey as keyof typeof STRINGS.surveyType]
            }
            onPress={() => {
              const screen =
                nextSurvey === 'consentOfSurvey'
                  ? 'consentOfSurvey'
                  : 'farmerPreSurvey';

              navigation.navigate(screen, {
                eventDetails: {
                  ...eventDetails,
                  title: nextSurvey,
                },
                onSuccess,
              });
            }}
          />

          <Button
            type="outlined"
            buttonStyle={[
              styles.searchButton,
              styles.registerButton,
              isConsentSurvey && styles.disabledViewSurveyButton,
            ]}
            labelStyle={isConsentSurvey && styles.disabledText}
            disabled={isConsentSurvey}
            label="View survey response"
            onPress={() => {
              navigation.navigate('farmerSurveyResponse', {
                eventDetails,
              });
            }}
          />
        </>
      );
    }

    return null;
  };
  console.log('eventDetails?.status', eventDetails?.status);
  const _renderStatus = () => {
    let statusBgColor = COLORS.orange_6;
    if (eventDetails?.status == 'upcoming') {
      statusBgColor = COLORS.orange_6;
    } else if (eventDetails?.status == 'ongoing') {
      statusBgColor = COLORS.orange_11;
    } else if (eventDetails?.status == 'Completed') {
      statusBgColor = COLORS.green_6;
    }
    return (
      <View
        style={[
          styles.statusContainer,
          {
            backgroundColor: statusBgColor,
          },
        ]}>
        <Text style={FONTS.txtStyleFuturaRegular(12, COLORS.white)}>
          {formatString(eventDetails?.status)}
        </Text>
      </View>
    );
  };
  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={eventData?.eventName ?? eventDetails?.eventName}
          navigation={navigation}
          //   rightIcon={<Scanner />}
          titleStyle={styles.titleStyle}
        />
      }
      bodyChildren={
        <View>
          {/* <View
            style={{
              height: 200,
              width: '100%',
              backgroundColor: 'red',
              borderTopRightRadius: 30,
              borderTopLeftRadius: 30,
            }}
          /> */}
          {eventDetails !== null ||
          (eventDetails !== undefined && !isLoading) ? (
            <>
              <View>
                {imageData?.length > 1 ? (
                  <>
                    <Carousel
                      loop={true}
                      width={layout.width}
                      height={222}
                      snapEnabled={true}
                      pagingEnabled={true}
                      autoPlayInterval={2000}
                      data={imageData}
                      style={{width: '100%'}}
                      onSnapToItem={index => setActiveIndex(index)}
                      renderItem={renderItem}
                    />
                    <View style={styles.paginationContainer}>
                      {imageData?.map((_: any, index: any) => (
                        <View
                          key={index?.toString()}
                          style={[
                            styles.dot,
                            index === activeIndex
                              ? styles.activeDot
                              : styles.inactiveDot,
                          ]}
                        />
                      ))}
                    </View>
                  </>
                ) : (
                  <FastImage
                    source={
                      imageData?.length === 1
                        ? {
                            uri: imageData[0]?.url,
                            priority: FastImage.priority.high,
                            cache: FastImage.cacheControl.immutable,
                          }
                        : IMAGES.farmerEventDetailsImage
                    }
                    resizeMode={
                      imageData?.length === 1
                        ? FastImage.resizeMode.contain
                        : FastImage.resizeMode.cover
                    }
                    style={{
                      height: 222,
                      width: '100%',
                      borderTopLeftRadius: 30,
                      borderTopRightRadius: 30,
                      marginTop: imageData?.length === 1 ? 0 : -7,
                    }}
                  />
                )}
              </View>

              {eventDetails?.isParticipantMapped &&
              eventDetails?.participant?.status === 'approved_to_attend' ? (
                <Text style={styles.eventStatus}>Registered</Text>
              ) : null}
              {_renderStatus()}
              <ScrollView
                style={{height: screenHeight * 0.65}}
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                  />
                }>
                <View style={styles.eventDetailsContainer}>
                  <Text style={styles.title}>
                    {eventData?.eventName ?? eventDetails?.eventName}
                  </Text>
                  <Text style={styles.description}>
                    {eventDetails?.description}
                  </Text>
                  <View style={styles.line} />
                  <View style={styles.createdStyle}>
                    <View style={styles.imageArea}>
                      <Calendar />
                    </View>
                    {eventDetails?.eventDetails?.length > 1 ? (
                      <View style={styles.dateContainer}>
                        <Text style={styles.createdText}>
                          {moment
                            .utc(eventDetails?.eventDetails[0]?.eventDate)
                            .format('DD MMM YY')}{' '}
                          -
                        </Text>
                        <Text style={styles.createdText}>
                          {moment(
                            eventDetails?.eventDetails[
                              eventDetails?.eventDetails?.length - 1
                            ]?.eventDate,
                          ).format('DD MMM YY')}
                        </Text>
                      </View>
                    ) : (
                      <Text style={styles.createdText}>
                        {moment
                          .utc(eventDetails?.eventDetails[0]?.eventDate)
                          .format('DD MMM YY')}
                      </Text>
                    )}
                  </View>
                  <View style={styles.seperator2} />
                  <View style={styles.createdStyle}>
                    <View style={styles.imageArea}>
                      <Clock />
                    </View>
                    {eventDetails?.eventDetails?.length > 1 ? (
                      <View style={styles.dateContainer}>
                        <Text style={styles.createdText}>
                          {moment
                            .utc(eventDetails?.eventDetails[0]?.eventTime)
                            .format('hh:mm A')}
                          -
                        </Text>
                        <Text style={styles.createdText}>
                          {moment
                            .utc(
                              eventDetails?.eventDetails[
                                eventDetails?.eventDetails?.length - 1
                              ]?.eventTime,
                            )
                            .format('hh:mm A')}
                        </Text>
                      </View>
                    ) : (
                      <Text style={styles.createdText}>
                        {moment
                          .utc(eventDetails?.eventDetails[0]?.eventTime)
                          .format('hh:mm A')}
                      </Text>
                    )}
                  </View>
                  <View style={styles.locationContainer}>
                    <View style={styles.imageArea}>
                      <Location />
                    </View>
                    <Text style={[styles.createdText]} numberOfLines={1}>
                      {eventDetails?.location}
                    </Text>
                  </View>
                  <Text style={styles.eventDetails}>
                    Event Type
                    <Text style={styles.eventDetailsSubText}>
                      :{' '}
                      {formatString(
                        eventData?.eventMode ?? eventDetails?.eventMode,
                      ) || 'Online'}
                    </Text>
                  </Text>
                  <Text style={styles.eventDetails}>
                    Event ID
                    <Text style={styles.eventDetailsSubText}>
                      : {eventDetails?.eventId}
                    </Text>
                  </Text>

                  {/* module */}
                  {eventDetails?.eventDetails?.length > 1 ? (
                    <View style={styles.dateContainer}>
                      <Text style={styles.eventDetails}>
                        Event Modules
                        <Text style={styles.eventDetailsSubText}>
                          :{' '}
                          {
                            eventDetails?.eventDetails?.[0].trainingInfo[0]
                              ?.trainingName
                          }
                        </Text>
                      </Text>

                      <Text style={styles.eventDetails}>
                        <Text style={styles.eventDetailsSubText}>
                          {' - '}
                          {
                            eventDetails?.eventDetails[
                              eventDetails?.eventDetails?.length - 1
                            ]?.trainingInfo[0]?.trainingName
                          }
                        </Text>
                      </Text>
                      {/* <Text style={styles.createdText}>
                      {moment
                        .utc(eventDetails?.eventDetails[ eventDetails?.eventDetails?.length - 1]?.eventTime)
                        .format('hh:mm A')}
                    </Text> */}
                    </View>
                  ) : (
                    <Text style={styles.eventDetails}>
                      Event Modules
                      <Text style={styles.eventDetailsSubText}>
                        :{' '}
                        {
                          eventDetails?.eventDetails?.[0].trainingInfo[0]
                            ?.trainingName
                        }
                      </Text>
                    </Text>
                  )}

                  {eventDetails?.attachementDetails?.length > 0 &&
                    eventDetails?.attachementDetails?.[0].fileType != 'pdf' &&
                    eventDetails?.url && (
                      <View style={styles.attachement}>
                        <Attachment />
                        <TouchableOpacity onPress={onPressPoster}>
                          <Text style={styles.url}>
                            View the event poster:{' '}
                            <Text style={[styles.link]}>Open Poster</Text>
                          </Text>
                        </TouchableOpacity>
                      </View>
                    )}

                  {eventDetails?.linkDetails &&
                    eventDetails?.linkDetails?.length > 0 && (
                      <View style={styles.attachement}>
                        <Attachment />
                        <Text style={styles.url}>
                          URL:{' '}
                          {eventDetails?.linkDetails?.map(
                            (item: any, index: number) => (
                              <Text
                                key={index?.toString()}
                                style={styles.link}
                                onPress={() => Linking.openURL(item?.link)}>
                                {item.link}
                                {index !== eventDetails?.linkDetails?.length - 1
                                  ? ', '
                                  : ''}
                              </Text>
                            ),
                          )}
                        </Text>
                      </View>
                    )}
                  <View style={styles.line} />
                </View>
              </ScrollView>
              <View style={styles.buttonView}>
                {renderEventActionButtons()}
              </View>
            </>
          ) : (
            <ActivityIndicator size="small" color={COLORS.primary} />
          )}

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
        </View>
      }
    />
  );
};

export default FarmerEventDetails;
