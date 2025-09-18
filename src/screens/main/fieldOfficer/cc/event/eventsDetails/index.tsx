// core
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Linking,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import Pdf from 'react-native-pdf';
import {scale} from 'react-native-size-matters';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import moment from 'moment';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {
  CC_EventDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  getCCEventDetailsRequest,
  getCCEventParticipantListRequest,
  getUpdateCCEventStatusRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/cc/eventModuleSlice';

// utility
import {screenHeight} from '../../../../../../utility/common';

// svg icons
import Search from '../../../../../../assets/svg/common/search.svg';
import Qr from '../../../../../../assets/svg/event/QR.svg';
import Attachment from '../../../../../../assets/svg/event/attachment.svg';
import LeftArrow from '../../../../../../assets/svg/modal/arrowLeftCircle.svg';
import RightArrow from '../../../../../../assets/svg/modal/arrowRightCircle.svg';
import ModalClose from '../../../../../../assets/svg/modal/close.svg';
import AddParticipant from '../../../../../../assets/svg/common/addParticipant.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CCEventCard from '../../../../../../components/ccEventCard';
import CrazyModal from '../../../../../../components/crazyModal';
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

const CC_EventDetails: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_EventDetailsRouteProp>();
  const eventData = route?.params?.eventData;

  // state
  const [moreOptionVisible, setMoreOptionVisible] = useState<string | null>(
    null,
  );
  const [eventDetails, setEventDetails] = useState<any>(null);
  const [participantList, setParticipantList] = useState<any[]>([]);
  const [bottomLoader, setBottomLoader] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isPosterModalVisible, setIsPosterModalVisible] = useState(false);
  const [currentPosterIndex, setCurrentPosterIndex] = useState(0);
  const [fileSteps, setFileSteps] = useState<AttachmentItem[]>([]);
  const [noOfItem, setNoOfItem] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [isEventStarted, setIsEventStarted] = useState(false);

  const getEventDetails = () => {
    dispatch(
      getCCEventDetailsRequest({
        data: eventData?.id,
        async callBack(response: any) {
          const firstEventDate = response?.data?.cceventdetails?.[0]?.eventDate;
          if (firstEventDate) {
            if (
              moment(firstEventDate).isSameOrBefore(moment(), 'day') &&
              response?.data?.status !== 'completed'
            ) {
              setIsEventStarted(true); // Event is today or in the past
            } else {
              setIsEventStarted(false); // Event is in the future
            }
          } else {
            setIsEventStarted(false); // No date, treat as future
          }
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

  const getParticipantList = async (targetPage = 1, isFresh = false) => {
    if (bottomLoader || (!hasMore && !isFresh)) return;

    setBottomLoader(true);

    dispatch(
      getCCEventParticipantListRequest({
        data: {
          page: targetPage,
          search: searchText,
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
          console.error('Error fetching event participants:', error);
          setHasMore(false);
        },
      }),
    ).finally(() => {
      setBottomLoader(false);
    });
  };

  const updateEventStatus = (statusOfEvent: string) => {
    const payload = {
      status: statusOfEvent,
    };
    dispatch(
      getUpdateCCEventStatusRequest({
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

  const loadMore = () => {
    if (!bottomLoader && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const handleNextPoster = () => {
    setCurrentPosterIndex(prevIndex => (prevIndex + 1) % fileSteps.length);
  };

  const handlePreviousPoster = () => {
    setCurrentPosterIndex(
      prevIndex => (prevIndex - 1 + fileSteps.length) % fileSteps.length,
    );
  };

  const renderItem = ({item}: {item: any}) => {
    const data = {
      ...item?.diffParticipant,
      id: item?.id,
      profileImageUrl: item?.diffParticipant?.profileImage,
      status: item?.status
    };
    return (
      <FarmerCard
        item={data}
        navigationTo={() =>
          navigation.navigate('cc_eventParticipantsDetails_fieldOfficer', {
            data: item,
          })
        }
      />
    );
  };

  const handleEvent = useCallback(() => {
    if (eventDetails?.status === 'upcoming') {
      updateEventStatus('ongoing');
    } else if (eventDetails?.status === 'ongoing') {
      updateEventStatus('completed');
    }
  }, [eventDetails]);

  const eventModules = eventDetails?.cceventdetails
    ?.flatMap((item: any) => item?.trainingInfo ?? [])
    ?.filter((module: any) => module != null);

  const listEventModules = useCallback(() => {
    const filterModulesName = eventDetails?.cceventdetails
      ?.flatMap((item: any) => item?.trainingInfo ?? [])
      ?.filter((module: any) => module != null);

    const formattedModules =
      filterModulesName?.length > 1
        ? `${filterModulesName
            .slice(0, -1)
            .map((item: any) => item.trainingName)
            .join(', ')} and ${
            filterModulesName[filterModulesName.length - 1]?.trainingName
          }`
        : filterModulesName?.[0]?.trainingName ?? '';

    return formattedModules;
  }, [eventDetails]);

  const renderStatusButtonLabel = useMemo(() => {
    let buttonLabel = 'Start Event';
    if (eventDetails?.status === 'ongoing') {
      buttonLabel = 'Mark As Completed';
    }

    return buttonLabel;
  }, [eventDetails?.status]);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setHasMore(true);
      setParticipantList([]);
      getParticipantList(1, true); // fetch new search result
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchText]);

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      setHasMore(true);
      setSearchText('');
      setShowSearch(false);
      setParticipantList([]);
      getEventDetails();
      getParticipantList(1, true);
    }, []),
  );

  useEffect(() => {
    if (page !== 1) getParticipantList(page);
  }, [page]);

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
            navigation.navigate('cc_qrCode_fieldOfficer', eventData)
          }
        />
      }
      bodyChildren={
        <>
          <KeyboardAwareScrollView
            style={styles.container}
            contentContainerStyle={styles.bodyContentContainer}
            // extraScrollHeight={20}
            keyboardShouldPersistTaps="handled"
            enableOnAndroid={true}
            onScroll={() => setMoreOptionVisible(null)}>
            <View>
              <CCEventCard
                item={eventDetails}
                moreOptionVisible={moreOptionVisible}
                setMoreOptionVisible={setMoreOptionVisible}
                setEventList={setEventDetails}
              />

              <View style={styles.container_2}>
                {eventModules?.length > 0 && (
                  <Text style={styles.descriptionText}>
                    {`Event Modules: ${listEventModules()}`}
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

                {eventDetails?.linkDetails?.length > 0 && (
                  <View style={styles.attachmentContainer}>
                    <Attachment />
                    <Text style={styles.descriptionText}>
                      Link:{' '}
                      {eventDetails?.linkDetails?.map(
                        (item: any, index: number) => (
                          <Text
                            key={index?.toString()}
                            style={{
                              ...FONTS.txtStyleFuturaRegular(
                                12,
                                COLORS.blue_14,
                              ),
                              textDecorationLine: 'underline',
                            }}
                            onPress={() => Linking.openURL(item?.link)}>
                            {item?.link}
                            {index !== eventDetails?.linkDetails?.length - 1
                              ? ', '
                              : ''}
                          </Text>
                        ),
                      )}
                    </Text>
                  </View>
                )}
              </View>

              <Text style={styles.descriptionText}>
                {eventDetails?.description}
              </Text>
              {isEventStarted && (
                <View style={styles.buttonContainer}>
                  <Button
                    label={renderStatusButtonLabel}
                    onPress={() => handleEvent()}
                    disabled={eventDetails?.status == 'cancelled'}
                  />
                </View>
              )}
              <View style={{height: screenHeight * 0.7}}>
                <View style={styles.farmerListContainer}>
                  <FarmerListHeader
                    noOfFarmer={noOfItem}
                    rightIcon={<Search />}
                    headerRightIconPress={() => setShowSearch(!showSearch)}
                    showSearch={showSearch}
                    onBackFromSearch={() => {
                      setShowSearch(false);
                      setSearchText('');
                    }}
                    rightIcon_1={<AddParticipant />}
                    headerRightIcon_1Press={() =>
                      navigation.navigate('cc_inviteParticipant_fieldOfficer', {
                        data: eventDetails,
                      })
                    }
                    disableRightIcon_1={eventDetails?.status == 'cancelled'}
                    searchText={searchText}
                    setSearchText={(text: string) => setSearchText(text)}
                  />
                  <FlatList
                    data={participantList}
                    keyExtractor={item => item.id.toString()}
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
          </KeyboardAwareScrollView>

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
                <RightArrow />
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

export default CC_EventDetails;
