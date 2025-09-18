import React, {useCallback, useEffect, useState} from 'react';
import moment from 'moment';
import {
  Linking,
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

// styles and themes
import {styles} from './styles';
import {COLORS, FONTS, IMAGES} from '../../../../../../themes';

// route
import {useFocusEffect, useNavigation} from '@react-navigation/native';

// utility
import {formatString, screenHeight} from '../../../../../../utility/common';

// redux
import {useAppSelector} from '../../../../../../redux/hooks';
import {
  ccRegisterEventRequest_Farmer,
  getCCEventDetailsRequest_Farmer,
} from '../../../../../../redux/slices/main/farmer/cc/eventModuleSlice';
import {getCCHomeDetailsRequest_Farmer} from '../../../../../../redux/slices/main/farmer/cc/homeModuleSlice';

// svg icons
import Attachment from '../../../../../../assets/svg/farmerEvent/attachment.svg';
import Calendar from '../../../../../../assets/svg/farmerEvent/calender.svg';
import Clock from '../../../../../../assets/svg/farmerEvent/clock.svg';
import Location from '../../../../../../assets/svg/farmerEvent/location.svg';
import LeftArrow from '../../../../../../assets/svg/modal/arrowLeftCircle.svg';
import RIGHtARROW from '../../../../../../assets/svg/modal/arrowRightCircle.svg';
import ModalClose from '../../../../../../assets/svg/modal/close.svg';
import Close from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {NavigationHeader} from '../../../../../../components/header';
import CrazyModal from '../../../../../../components/crazyModal';
import {NavigationProp} from '../../../../../../routes';
import {showToast} from '../../../../../../components/toastMessage';

const CC_EventDetails: React.FC = ({route}: any) => {
  const dispatch = useDispatch();
  const navigation = useNavigation<NavigationProp>();
  const ccFarmerDetails = useAppSelector(
    state => state?.ccHomeModuleSliceFarmer?.ccFarmerDetails,
  );
  const layout = useWindowDimensions();
  const eventData = route.params?.eventData;

  const [eventDetails, setEventDetails] = useState<any>(null);
  const [isPosterModalVisible, setIsPosterModalVisible] = useState(false);
  const [currentPosterIndex, setCurrentPosterIndex] = useState(0);
  const [fileSteps, setFileSteps] = useState<any[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isRegisterSuccessModalVisible, setIsRegisterSuccessModalVisible] =
    useState(false);

  const registeredEventsId = ccFarmerDetails?.registeredEventsId ?? [];
  const isAlreadyRegistered = registeredEventsId?.includes(eventData?.id);
  const [isRegistered, setIsRegistered] = useState(isAlreadyRegistered);

  const handleNextPoster = () => {
    setCurrentPosterIndex(prevIndex => (prevIndex + 1) % fileSteps.length);
  };

  const handlePreviousPoster = () => {
    setCurrentPosterIndex(
      prevIndex => (prevIndex - 1 + fileSteps.length) % fileSteps.length,
    );
  };

  const getEventDetails = () => {
    dispatch(
      getCCEventDetailsRequest_Farmer({
        data: eventData?.id,
        async callBack(response: any) {
          setEventDetails(response?.data);

          const attachmentForamter = response?.data?.attachementDetails.map(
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

  const _getCCFarmerHomeDetails = async () => {
    dispatch(
      getCCHomeDetailsRequest_Farmer({
        async callBack(response: any) {},
        async errCallBack(response: any) {},
      }),
    ).finally(() => {
      setIsRegisterSuccessModalVisible(false);
      setIsRegistered(true);
    });
  };

  const handleRegisterEvent = () => {
    const payload = {
      cceventId: eventData?.id,
    };
    dispatch(
      ccRegisterEventRequest_Farmer({
        data: payload,
        async callBack(response: any) {
          setIsRegisterSuccessModalVisible(true);
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  };

  const onPressPoster = () => {
    setIsPosterModalVisible(true);
  };

  const imageData: any = eventDetails?.attachementDetails?.filter((item: any) =>
    ['jpg', 'jpeg', 'png'].includes(item?.fileType?.toLowerCase()),
  );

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

  useFocusEffect(
    useCallback(() => {
      getEventDetails();
    }, []),
  );

  useEffect(() => {
    setIsRegistered(isAlreadyRegistered);
  }, [isAlreadyRegistered]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={eventData?.eventName}
          navigation={navigation}
        />
      }
      bodyChildren={
        <View>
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

          {_renderStatus()}
          <ScrollView style={{height: screenHeight * 0.65}}>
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
                {eventDetails?.cceventdetails?.length > 1 ? (
                  <View style={styles.dateContainer}>
                    <Text style={styles.createdText}>
                      {moment
                        .utc(eventDetails?.cceventdetails[0]?.eventDate)
                        .format('DD MMM YY')}{' '}
                      -
                    </Text>
                    <Text style={styles.createdText}>
                      {moment(
                        eventDetails?.cceventdetails[
                          eventDetails?.cceventdetails?.length - 1
                        ]?.eventDate,
                      ).format('DD MMM YY')}
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.createdText}>
                    {moment
                      .utc(eventDetails?.cceventdetails[0]?.eventDate)
                      .format('DD MMM YY')}
                  </Text>
                )}
              </View>
              <View style={styles.seperator2} />
              <View style={styles.createdStyle}>
                <View style={styles.imageArea}>
                  <Clock />
                </View>
                {eventDetails?.cceventdetails?.length > 1 ? (
                  <View style={styles.dateContainer}>
                    <Text style={styles.createdText}>
                      {moment
                        .utc(eventDetails?.cceventdetails[0]?.eventTime)
                        .format('hh:mm A')}
                      -
                    </Text>
                    <Text style={styles.createdText}>
                      {moment
                        .utc(
                          eventDetails?.cceventdetails[
                            eventDetails?.cceventdetails?.length - 1
                          ]?.eventTime,
                        )
                        .format('hh:mm A')}
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.createdText}>
                    {moment
                      .utc(eventDetails?.cceventdetails[0]?.eventTime)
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
                  : {eventDetails?.ccEventId || eventDetails?.cceventId}
                </Text>
              </Text>

              {/* module */}
              {eventDetails?.cceventdetails?.length > 1 ? (
                <View style={styles.dateContainer}>
                  <Text style={styles.eventDetails}>
                    Event Modules
                    <Text style={styles.eventDetailsSubText}>
                      :{' '}
                      {
                        eventDetails?.cceventdetails?.[0].trainingInfo[0]
                          ?.trainingName
                      }
                    </Text>
                  </Text>

                  <Text style={styles.eventDetails}>
                    <Text style={styles.eventDetailsSubText}>
                      {' - '}
                      {
                        eventDetails?.cceventdetails[
                          eventDetails?.cceventdetails?.length - 1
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
                      eventDetails?.cceventdetails?.[0].trainingInfo[0]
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
            <Button
              label={
                isRegistered ? 'Registered Successfully' : 'Register for Event'
              }
              disabled={isRegistered}
              onPress={() => handleRegisterEvent()}
            />
          </View>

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

          <CrazyModal isVisible={isRegisterSuccessModalVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => setIsRegisterSuccessModalVisible(false)}>
                <Close />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <SuccessLarge />
              <Text style={styles.promptContainer}>Success!</Text>
              <Text style={[styles.promptContainer_1, {lineHeight: 35}]}>
                You have Successfully Registered for this Event!
              </Text>
              <View style={styles.modalFooter}>
                <Button
                  label={'Continue'}
                  onPress={() => {
                    _getCCFarmerHomeDetails();
                  }}
                />
              </View>
            </View>
          </CrazyModal>
        </View>
      }
    />
  );
};

export default CC_EventDetails;
