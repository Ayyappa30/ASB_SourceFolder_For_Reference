import {DrawerScreenProps} from '@react-navigation/drawer';
import React, {useCallback, useMemo, useState} from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch} from 'react-redux';
import HomePrint from '../../../../../assets/svg/cc/common/home_print.svg';
import QRScan from '../../../../../assets/svg/cc/common/qr_scan.svg';

import Notification from '../../../../../assets/svg/farmerHomeScreen/notification.svg';
import WhiteTick from '../../../../../assets/svg/tvBottomTab/whiteTick.svg';

import {scale} from 'react-native-size-matters';
import BaseContainer from '../../../../../components/baseContainer';
import FarmerEventCardCC from '../../../../../components/ccEventCardFarmer';
import CircularProgress from '../../../../../components/circularProgress';
import ProgressBar from '../../../../../components/progressBar';
import {showToast} from '../../../../../components/toastMessage';
import {useAppSelector} from '../../../../../redux/hooks';
import {getCCHomeDetailsRequest_Farmer} from '../../../../../redux/slices/main/farmer/cc/homeModuleSlice';
import {getCCTrainingModuleListRequest_Farmer} from '../../../../../redux/slices/main/farmer/cc/trainingModuleSlice';
import {COLORS, FONTS, IMAGES} from '../../../../../themes';
import StepIndicator from '../../diffusion/component/stepForm';
import {styles} from './styles';
import { useFocusEffect } from '@react-navigation/native';

type Props = {};

const CC_FarmerHome: React.FC<DrawerScreenProps<any>> = ({navigation}) => {
  const [isLoading, setIsLoading] = React.useState(true);
  const {userDetails} = useAppSelector(state => state?.auth);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [farmerDetails, setFarmerDetails] = useState<any>(null);
  const [trainingModulesList, setTrainingModuleList] = useState([]);
  const dispatch = useDispatch();

  const _getCCFarmerHomeDetails = async () => {
    dispatch(
      getCCHomeDetailsRequest_Farmer({
        async callBack(response: any) {
          if (response?.milestone === 'Milestone_E') {
            if (
              Array.isArray(
                response?.milestone_E_data?.upcomingAndOngoingEvents,
              ) &&
              response?.milestone_E_data?.upcomingAndOngoingEvents?.length > 0
            ) {
              setUpcomingEvents(
                response?.milestone_E_data?.upcomingAndOngoingEvents,
              );
            } else {
              setUpcomingEvents([]);
            }

            setFarmerDetails(response?.milestone_E_data);
            if (response?.milestone_E_data?.eventApproved) {
              getTrainingModules(response?.milestone_E_data?.approvedEventId);
            }
          }
          if (response?.milestone === 'Milestone_A') {
            if (
              Array.isArray(
                response?.milestone_A_data?.upcomingAndOngoingEvents,
              ) &&
              response?.milestone_A_data?.upcomingAndOngoingEvents?.length > 0
            ) {
              setUpcomingEvents(
                response?.milestone_A_data?.upcomingAndOngoingEvents,
              );
            } else {
              setUpcomingEvents([]);
            }

            setFarmerDetails(response?.milestone_A_data);
            if (response?.milestone_A_data?.eventApproved) {
              getTrainingModules(response?.milestone_A_data?.approvedEventId);
            }
          }
          if (response?.milestone === 'Milestone_B') {
            if (
              Array.isArray(
                response?.milestone_B_data?.upcomingAndOngoingEvents,
              ) &&
              response?.milestone_B_data?.upcomingAndOngoingEvents?.length > 0
            ) {
              setUpcomingEvents(
                response?.milestone_B_data?.upcomingAndOngoingEvents,
              );
            } else {
              setUpcomingEvents([]);
            }

            setFarmerDetails(response?.milestone_B_data);
            if (response?.milestone_B_data?.eventApproved) {
              getTrainingModules(response?.milestone_B_data?.approvedEventId);
            }
          }
        },
        async errCallBack(response: any) {
          setIsLoading(false);
        },
      }),
    );
  };
  useFocusEffect(
    useCallback(() => {
      _getCCFarmerHomeDetails();
    }, []),
  );

  const getTrainingModules = (eventID: any) => {
    dispatch(
      getCCTrainingModuleListRequest_Farmer({
        data: {
          eventId: eventID,
          page: 1,
          search:'',
        },
        async callBack(response: any) {
          setTrainingModuleList(response?.data);
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
          if (typeof error == 'string') {
            showToast('error', error, '');
          }
        },
      }),
    ).finally(() => {});
  };
  const renderItem = ({item}: any) => {
    return <FarmerEventCardCC item={item} />;
  };
  const approvedEvent = useMemo(() => {
    if (farmerDetails?.eventApproved) {
      const findEvent = farmerDetails?.registeredEvents?.find(
        (item: any) => item?.id === farmerDetails?.approvedEventId,
      );
      return findEvent;
    }
    return null;
  }, [farmerDetails]);
  const renderTainingModulesItem = ({item}: {item: any}) => {
    return (
      <TouchableOpacity
        activeOpacity={0.5}
        style={styles.trainingcardContainer}
        onPress={() =>
          navigation.navigate('cc_trainingList_farmer', {
            moduleDetails: item,
          })
        }>
        <View style={styles.imgContainer}>
          <Image source={IMAGES.CCTrainingModule} style={styles.imageStyle} />
        </View>
        <View style={styles.detailsContainer}>
          <Text numberOfLines={1} style={styles.title}>
            {item?.trainingName}
          </Text>
          <View style={styles.detailsContainer_1}>
            <View style={styles.space}>
              <Text style={styles.labelStyle}>Chapter: {item?.moduleName}</Text>
              <Text style={styles.labelStyle}>
                {`Lessons: ${item?.lessonCount}`}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  const renderBodyChildren = () => {
    return (
      <View
        style={{
          margin: 15,
          gap: scale(15),
        }}>
        <View style={styles.progressCard}>
          <StepIndicator
            steps={steps}
            currentStep={1}
            lineColor={COLORS.gray_5}
          />
          <View style={styles.percentageContainer}>
            <View style={styles.phasePercentageContainer}>
              <View style={styles.percentageTitle}>
                <Text
                  style={[FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3)]}>
                  Stage: Milestone E
                </Text>
                <Text style={[FONTS.txtStyleFuturaMedium(10, COLORS.gray_7)]}>
                  80%
                </Text>
              </View>
              <ProgressBar barColor={COLORS.green_7} percentage="80%" />
            </View>
            <View style={styles.liPercentageContainer}>
              <View style={styles.percentageTitle}>
                <Text
                  style={[FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3)]}>
                  Milestone A
                </Text>
              </View>
              <ProgressBar barColor={COLORS.orange_5} percentage="0" />
            </View>
          </View>
        </View>
        <View style={[styles.successFullCard]}>
          <View style={styles.successFullIconMainContainer}>
            <View style={styles.successFullIconMainContainer}>
              <HomePrint height={20} width={20} />
            </View>
          </View>
          <Text style={FONTS.txtStyleFuturaMedium(17, COLORS.green_16)}>
            Phase 2 Verification Successful
          </Text>
        </View>
        <View
          style={[
            styles.cardContainer,
            {flexDirection: 'row', alignItems: 'stretch', gap: scale(10)},
          ]}>
          <CircularProgress size={60} strokeWidth={5} progress={25} />
          <View
            style={{
              justifyContent: 'space-between',
              paddingVertical: 7,
            }}>
            <Text style={FONTS.txtStyleFuturaRegular(16, COLORS.gray_1)}>
              Data Completeness
            </Text>
            <Text style={FONTS.txtStyleFuturaRegular(14, COLORS.primary)}>
              25% completed
            </Text>
          </View>
        </View>
        <View style={[styles.cardContainer]}>
          {farmerDetails?.eventApproved && approvedEvent ? (
            // renderItem(approvedEvent)
            <>
              <View style={styles.eventsListHeader}>
                <Text style={FONTS.txtStyleFuturaSemiBold(16, COLORS.gray_1)}>
                  Approved Event
                </Text>
              </View>
              <FarmerEventCardCC item={approvedEvent} />
            </>
          ) : (
            <FlatList
              ListHeaderComponent={() => {
                return (
                  <View style={styles.eventsListHeader}>
                    <Text
                      style={FONTS.txtStyleFuturaSemiBold(16, COLORS.gray_1)}>
                      Upcoming Events
                    </Text>
                    <TouchableOpacity
                      onPress={() => {
                        navigation.navigate('cc_event_farmer');
                      }}>
                      <Text
                        style={FONTS.txtStyleFuturaRegular(12, COLORS.primary)}>
                        See All
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              }}
              data={upcomingEvents}
              renderItem={renderItem}
            />
          )}
        </View>
        {trainingModulesList?.length > 0 && (
          <View style={[styles.cardContainer]}>
            <FlatList
              ListHeaderComponent={() => {
                return (
                  <View style={styles.eventsListHeader}>
                    <Text
                      style={FONTS.txtStyleFuturaSemiBold(16, COLORS.gray_1)}>
                      Resume Training
                    </Text>
                    <TouchableOpacity
                      onPress={() => {
                        navigation.navigate('cc_event_farmer');
                      }}>
                      <Text
                        style={FONTS.txtStyleFuturaRegular(12, COLORS.primary)}>
                        See All
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              }}
              data={trainingModulesList}
              renderItem={renderTainingModulesItem}
            />
          </View>
        )}
      </View>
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
          <View
            style={{
              justifyContent: 'space-between',
            }}>
            <TouchableOpacity activeOpacity={0.5}>
              <Notification />
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.5}>
              <QRScan />
            </TouchableOpacity>
          </View>
        </View>
      }
      headerChildStyle={{flex: 0.2}}
      bodyChildrenStyle={{flex: 0.8}}
      bodyChildren={<ScrollView>{renderBodyChildren()}</ScrollView>}
    />
  );
};

export default CC_FarmerHome;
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
