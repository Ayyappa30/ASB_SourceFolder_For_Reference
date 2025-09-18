import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// svg icons     '../../../../../../../svg/farmerHomeScreen/notification.svg'
import Notification from '../../../../../../assets/svg/farmerHomeScreen/notification.svg';
import Calendar from '../../../../../../assets/svg/survey/calendar.svg';
import WhiteTick from '../../../../../../assets/svg/tvBottomTab/whiteTick.svg';

// custom components
import {scale} from 'react-native-size-matters';
import BaseContainer from '../../../../../../components/baseContainer';
import {showToast} from '../../../../../../components/toastMessage';
import {useAppDispatch, useAppSelector} from '../../../../../../redux/hooks';
import {
  getParticipantsDetails_Farmer,
  getParticipantsHomePageDetails_Farmer,
  updateFarmerPiller,
} from '../../../../../../redux/slices/main/farmer/diffusion/home';
import {getTrainingModuleListRequest_Farmer} from '../../../../../../redux/slices/main/farmer/diffusion/trainingModuleSlice';
import {getTvProgressStatusRequest} from '../../../../../../redux/slices/main/farmer/tv/tvFarmerSlice';
import {getApprovalsParticipantDetailsRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/approvalsModuleSlice';
import navigationServices from '../../../../../../routes/navigationServices';
import FarmerEventCard from '../../component/eventCard/farmerEventCard';
import StepIndicator from '../../component/stepForm';
import VerificationPending from '../../component/verificationPending';

const FarmerHome: React.FC = ({navigation}: any) => {
  const dispatch = useAppDispatch();

  const {userDetails, deeplink} = useAppSelector(state => state?.auth);
  const {farmerHomePageDetails, farmerPiller} = useAppSelector(
    state => state?.home,
  );
  const isTv = false;

  const [isLoading, setIsLoading] = React.useState(true);
  const [data, setData] = React.useState<any>([]);
  const [upcomingEvent, setUpcomingEvent] = React.useState<any>([]);
  const [isAccountVerified, setIsAccountVerified] = React.useState(false);
  const [formFields, setFormFields] = React.useState<any>([]);
  const [trainingList, setTrainingList] = useState([]);

  const onPressSeeAll = () => {
    if(userDetails?.pillar === 'certification_and_compliance'){
      navigationServices.navigate('cc_event_farmer');
    } else {
      navigationServices.navigate('diffusionFarmer_Event');
    }
  };

  const onPressTrainingSeeAll = () => {
    navigationServices.navigate('training');
  };

  useEffect(() => {
    const inProgressData = farmerHomePageDetails?.lessonHistory?.filter(
      (item: any) => item.completionStatus === 'in_progress',
    );

    if (inProgressData?.length) {
      setData({
        ...farmerHomePageDetails,
        upcommingLesson: inProgressData[0],
        lessionData: farmerHomePageDetails?.lessonHistory?.filter(
          (item: any) =>
            item.completionStatus === 'yet_to_start' ||
            item.completionStatus === 'in_progress',
        ),
      });
    } else {
      const nextLession = farmerHomePageDetails?.lessonHistory?.filter(
        (item: any) => item.completionStatus === 'yet_to_start',
      );
      setData({
        ...farmerHomePageDetails,
        upcommingLesson: nextLession?.length ? nextLession[0] : {},
        lessionData: farmerHomePageDetails?.lessonHistory?.filter(
          (item: any) =>
            item.completionStatus === 'yet_to_start' ||
            item.completionStatus === 'in_progress',
        ),
      });
    }
  }, [farmerHomePageDetails]);

  const getParticipantsHomePageDetails = () => {
    dispatch(
      getParticipantsHomePageDetails_Farmer({
        data: {},
        async callBack(response: any) {
          dispatch(updateFarmerPiller(response?.userData?.pillar));
          setIsLoading(false);
          const inProgressData = response?.lessonHistory?.filter(
            (item: any) => item.completionStatus === 'in_progress',
          );
          if (inProgressData?.length) {
            setData({
              ...response,
              upcommingLesson: inProgressData[0],
              lessionData: farmerHomePageDetails?.lessonHistory?.filter(
                (item: any) =>
                  item.completionStatus === 'yet_to_start' ||
                  item.completionStatus === 'in_progress',
              ),
            });
          } else {
            const nextLession = response?.lessonHistory?.filter(
              (item: any) => item.completionStatus === 'yet_to_start',
            );
            setData({
              ...response,
              upcommingLesson: nextLession?.length ? nextLession[0] : {},
              lessionData: farmerHomePageDetails?.lessonHistory?.filter(
                (item: any) =>
                  item.completionStatus === 'yet_to_start' ||
                  item.completionStatus === 'in_progress',
              ),
            });
          }

          setUpcomingEvent([response?.upcomingEvent[0]]);
          setIsAccountVerified(response?.isVerified);
        },
        async errCallBack(response: any) {
          setIsLoading(false);
        },
      }),
    );
  };
  const getParticipantsDetails = () => {
    setIsLoading(true);
    dispatch(
      getParticipantsDetails_Farmer({
        data: {},
        async callBack(response: any) {
          if (response?.id) {
            getTraceFarmerDetailsById(response);
          }
          getParticipantsHomePageDetails();
          // && !response?.id
          if (deeplink && !response?.id) {
            navigation.navigate('farmerEventDetails', {id: deeplink});
          }
          setIsLoading(false);
        },
        async errCallBack(response: any) {
          setIsLoading(false);
        },
      }),
    );
  };

  useFocusEffect(
    useCallback(() => {
      getParticipantsDetails();
      getParticipantsHomePageDetails();
      fetchTrainingModuleList();
    }, [deeplink]),
  );
  const fetchTrainingModuleList = async (targetPage = 1, isFresh = false) => {
    dispatch(
      getTrainingModuleListRequest_Farmer({
        data: {
          searchValue: '',
          order: 'DESC',
          page: targetPage,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];

          setTrainingList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    ).finally(() => {});
  };
  const getTraceFarmerDetailsById = (userDetails: any) => {
    dispatch(
      getApprovalsParticipantDetailsRequest({
        data: userDetails?.id,
        async callBack(response: any) {
          getTvProgressStatus(response?.form?.id ?? userDetails?.id, response);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const getTvProgressStatus = (participantId: any, participantDetails: any) => {
    // To get trace farmer details

    dispatch(
      getTvProgressStatusRequest({
        data: {
          participantId: participantId,
        },
        async callBack(response: any) {
          setFormFields([
            {
              id: 1,
              title: 'Farmer Details',
              onPress: () => {
                navigation.navigate('tv_trace_traceToPlantation', {
                  data: {...participantDetails, activeIndex: 0},
                });
              },
              completionStatus:
                response?.farmerDetails?.farmerCompletionPercentage,
            },
            {
              id: 2,
              title: 'Farm Details',
              onPress: () => {
                navigation.navigate('tv_trace_traceToPlantation', {
                  data: {...participantDetails, activeIndex: 1},
                });
              },
              completionStatus:
                response?.farmDetails?.totalFarmCompletionPercentage,
            },
            {
              id: 3,
              title: 'Worker Details',
              onPress: () => {
                navigation.navigate('tv_trace_traceToPlantation', {
                  data: {...participantDetails, activeIndex: 2},
                });
              },
              completionStatus:
                response?.labourDetails?.totalLabourCompletionPercentage,
            },
            {
              id: 4,
              title: 'FFB Details',
              onPress: () => {
                navigation.navigate('tv_trace_traceToPlantation', {
                  data: {...participantDetails, activeIndex: 3},
                });
              },
              completionStatus:
                response?.ffbDetailsResponse?.totalFFBCompletionPercentage,
            },
            {
              id: 5,
              title: 'Documents',
              onPress: () => {
                navigation.navigate('traceToPlantationDocumentDetails', {
                  data: participantDetails,
                });
              },
              completionStatus:
                response?.documentDetails?.totalFarmDocCompletionPercentage,
            },
          ]);
        },
        async errCallBack(response: any) {
          showToast('error', 'Oops!', response);
          setIsLoading(false);
        },
      }),
    );
  };

  const renderItem = ({item}: any) => {
    return (
      <FarmerEventCard
        item={item}
        // moreOptionVisible={'0'}
        // setMoreOptionVisible={() => {}}
      />
    );
  };

  const renderTrainningModuleCard = ({item}: {item: any}) => {
    return (
      <TouchableOpacity onPress={() => navigation.navigate('training')}>
        <View style={styles.resumeTrainingContainer}>
          <View style={styles.moduleContainer}>
            <Text style={styles.moduleText}>Module</Text>
            <Text style={styles.type}>Diffusion</Text>
          </View>
          <View style={styles.defaultContainer}>
            <Text style={styles.typeText}>{item?.trainingName ?? ''}</Text>
            <Text style={styles.trainingChapterAndLession}>
              Chapter: {item?.moduleName ?? ''}
            </Text>
            <Text style={styles.trainingChapterAndLession}>
              Lessons: {item?.lessonCount ?? ''}
            </Text>
          </View>
          {/* orange Bottom */}
          <View
            style={[
              styles.percentage,
              {
                width: `${item?.totalModuleCompletionPercentage}%`,
                borderBottomRightRadius:
                  item?.totalModuleCompletionPercentage == 100 ? scale(10) : 0,
              },
            ]}
          />
        </View>
      </TouchableOpacity>
    );
  };
  const renderBodyChildren = () => {
    if (isLoading) {
      return <ActivityIndicator size="small" color={COLORS.primary} />;
    }

    if (!isAccountVerified) {
      return <VerificationPending />;
    }

    const renderUpcomingEvents = () =>
      upcomingEvent?.length > 0 ? (
        <FlatList
          contentContainerStyle={styles.contentContainer}
          data={upcomingEvent}
          renderItem={renderItem}
          keyExtractor={item => item?.id}
          ListEmptyComponent={<View />}
        />
      ) : null;

    if (farmerPiller === 'diffusion') {
      return (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.body}>
            <StepIndicator steps={steps} currentStep={-1} />

            {/* Upcoming Events */}
            <View style={[styles.cardContainer, styles.shadowContainer]}>
              <View style={styles.cardTextContainer}>
                <Text style={styles.eventHeader}>Upcoming Events</Text>
                <TouchableOpacity
                  onPress={onPressSeeAll}
                  hitSlop={15}
                  activeOpacity={0.5}>
                  <Calendar />
                </TouchableOpacity>
              </View>
              {renderUpcomingEvents()}
            </View>

            {/* Resume Training */}
            {data?.lessionData?.length > 0 && (
              <View style={[styles.cardContainer, styles.shadowContainer]}>
                <View style={styles.cardTextContainer}>
                  <Text style={styles.eventHeader}>Resume Training</Text>
                  <TouchableOpacity onPress={onPressTrainingSeeAll}>
                    <Text style={styles.seeAll}>See All</Text>
                  </TouchableOpacity>
                </View>
                {trainingList?.length > 0 &&
                  renderTrainningModuleCard({item: trainingList[0]})}
              </View>
            )}
          </View>
        </ScrollView>
      );
    }

    // Default fallback if not 'diffusion'
    return (
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{marginTop: 20}}>
          <View style={styles.indicator}>
            <StepIndicator
              steps={steps}
              currentStep={0}
              lineColor={COLORS.gray_5}
              constainerStyle={{marginBottom: 0}}
            />
          </View>

          {/* Registered Event */}
          <View style={[styles.cardContainer, styles.shadowContainer]}>
            <View style={styles.cardTextContainer}>
              <Text style={styles.eventHeader}>Registered Event</Text>
            </View>
            {renderUpcomingEvents()}
          </View>

          {/* Details Section */}
          <Text style={styles.headerTxt}>Details</Text>
          <View>
            {formFields?.map((item: any) => (
              <TouchableOpacity
                key={item?.title}
                activeOpacity={0.5}
                style={styles.formDetailsContainer}
                onPress={item?.onPress}>
                <View style={styles.formDetailsContainer_1}>
                  <Text style={FONTS.txtStyleFuturaMedium(14, COLORS.gray_34)}>
                    {item?.title}
                  </Text>
                  <Text
                    style={FONTS.txtStyleFuturaMedium(
                      12,
                      item?.completionStatus === 100
                        ? COLORS.green_3
                        : COLORS.primary,
                    )}>
                    {item?.completionStatus === 100
                      ? 'Completed'
                      : 'Incomplete'}
                  </Text>
                </View>
                {item?.completionStatus > 0 && (
                  <View
                    style={[
                      styles.progressBar,
                      {width: `${item?.completionStatus}%`},
                    ]}
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    );
  };

  return (
    <BaseContainer
      headerChild={
        <View style={styles.headerContainer}>
          <View style={styles.container_1}>
            <Text style={FONTS.txtStyleFuturaSemiBold(23, COLORS.white)}>
              Hi {userDetails?.name}!
            </Text>
            <Text
              style={[
                FONTS.txtStyleFuturaRegular(14, COLORS.white),
                styles.welcomeText,
              ]}>
              Welcome to the{' '}
              <Text style={FONTS.txtStyleFuturaSemiBold(14, COLORS.white)}>
                Center for Sustainable Small-owners
              </Text>
            </Text>
          </View>
          <TouchableOpacity activeOpacity={0.5}>
            <Notification />
          </TouchableOpacity>
        </View>
      }
      headerChildStyle={{flex: 0.2}}
      bodyChildrenStyle={{flex: 0.8}}
      bodyChildren={<>{renderBodyChildren()}</>}
    />
  );
};

export default FarmerHome;

const steps = [
  {
    label: 'Phase 1',
    key: 'personal',
    activeIcon: <WhiteTick />,
    inActiveIcon: <></>,
    completedIcon: <></>,
  },
  {
    label: 'Phase 2',
    key: 'address',
    activeIcon: <WhiteTick />,
    inActiveIcon: <></>,
    completedIcon: <></>,
  },
  {
    label: 'Phase 3',
    key: 'others',
    activeIcon: <WhiteTick />,
    inActiveIcon: <></>,
    completedIcon: <></>,
  },
  {
    label: 'Phase 4',
    key: 'document',
    activeIcon: <WhiteTick />,
    inActiveIcon: <></>,
    completedIcon: <></>,
  },
];

const data = {
  id: '1',
  title: 'GAP Workshop',
  dateRange: '02 Mar 25 - 12 Mar 25',
  timeRange: '10:00 AM - 6:00 PM',
  locations: ['Sibu', 'Sarawak'],
  eventType: 'Field Visit',
  eventId: '35688',
  // attendance: ['E', 'S', 'A', 'M', 'K'],
  status: '2',
  statusColor: '#ff9800',
};
