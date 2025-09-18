import React, {useCallback, useState} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {NavigationProp} from '../../../../../../routes';

// redux
import {useAppDispatch, useAppSelector} from '../../../../../../redux/hooks';

// svg icons
import Notification from '../../../../../../assets/svg/farmerHomeScreen/notification.svg';

// custom components
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import BaseContainer from '../../../../../../components/baseContainer';
import IntimationText from '../../../../../../components/intimationText';
import {showToast} from '../../../../../../components/toastMessage';
import {getParticipantsDetails_Farmer} from '../../../../../../redux/slices/main/farmer/diffusion/home';
import {getTvProgressStatusRequest} from '../../../../../../redux/slices/main/farmer/tv/tvFarmerSlice';
import {getApprovalsParticipantDetailsRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/approvalsModuleSlice';
import {getInitials} from '../../../../../../utility/common';
import VerificationPending from '../../component/verificationPending';

const RenderProfile = ({
  farmerHomePageDetails,
  tvCompletionPercentage,
}: {
  farmerHomePageDetails: any;
  tvCompletionPercentage: any;
}) => {
  const isVerified = farmerHomePageDetails?.accountStatus?.includes('verified');
  return (
    <View style={styles.profileContainer}>
      <View style={styles.leftLabel}>
        <View style={styles.statusView}>
          <Text style={styles.leftLabelText}>
            {isVerified ? 'Verified' : 'Unverified'}
          </Text>
        </View>
      </View>
      <View style={styles.profileInnerContainer}>
        <View style={styles.letterProfile}>
          <Text style={[FONTS.txtStyleFuturaMedium(15, COLORS.black)]}>
            {getInitials(farmerHomePageDetails?.userData?.name)}
          </Text>
        </View>

        <View style={{gap: 5, flex: 1}}>
          <Text style={styles.farmerName}>
            {farmerHomePageDetails?.userData?.name}
          </Text>

          <Text
            style={
              styles.farmerId
            }>{`Participant ID#${farmerHomePageDetails?.userData?.id}`}</Text>
        </View>
      </View>
      <View style={styles.hr} />

      <View style={styles.progressContainer}>
        <View style={styles.progressTopContainer}>
          <Text style={styles.phaseStyle}>Phase: T&V</Text>
          <Text style={styles.percentageStyle}>
            Participant Traced - {tvCompletionPercentage}%
          </Text>
        </View>
        <View>
          <Text style={styles.phaseStyle}>C&C</Text>
        </View>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={styles.grayBarContainer}>
          <View
            style={[
              {
                width: `${tvCompletionPercentage}%`,
              },
              styles.blueBarContainer,
            ]}
          />
        </View>
        <View style={{flex: 0.1}}>
          <View style={styles.grayBarContainer}>
            <View
              style={[
                {
                  width: 0,
                },
                styles.blueBarContainer,
              ]}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const Documents: React.FC = () => {
  const dispatch = useAppDispatch();
  const {userDetails} = useAppSelector(state => state?.auth);
  const {farmerHomePageDetails, farmerPiller} = useAppSelector(
    state => state?.home,
  );

  const navigation = useNavigation<NavigationProp>();

  const [formFields, setFormFields] = useState<any>([]);
  const [tvCompletionPercentage, setTvCompletionPercentage] = useState<any>(0);

  const getParticipantsDetails = () => {
    dispatch(
      getParticipantsDetails_Farmer({
        data: {},
        async callBack(response: any) {
          if (response?.id) {
            getTraceFarmerDetailsById(response);
          }
        },
        async errCallBack(response: any) {},
      }),
    );
  };
  useFocusEffect(
    useCallback(() => {
      getParticipantsDetails();
    }, []),
  );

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
                  data: {
                    ...participantDetails,
                    activeIndex: 0,
                  },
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
                  data: {
                    ...participantDetails,
                    activeIndex: 1,
                  },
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
                  data: {
                    ...participantDetails,
                    activeIndex: 2,
                  },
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
                  data: {
                    ...participantDetails,
                    activeIndex: 3,
                  },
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
          const totalCompletionPercentage = calculateTotalCompletion([
            {
              id: 1,
              title: 'Farmer Details',
              onPress: () => {
                navigation.navigate('tv_trace_traceToPlantation', {
                  data: {
                    ...participantDetails,
                    activeIndex: 0,
                  },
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
                  data: {
                    ...participantDetails,
                    activeIndex: 1,
                  },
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
                  data: {
                    ...participantDetails,
                    activeIndex: 2,
                  },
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
                  data: {
                    ...participantDetails,
                    activeIndex: 3,
                  },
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
          setTvCompletionPercentage(totalCompletionPercentage);
        },
        async errCallBack(response: any) {
          showToast('error', 'Oops!', response);
        },
      }),
    );
  };

  const calculateTotalCompletion = (fields: any) => {
    const validCompletionValues = fields
      .map((field: any) => field.completionStatus)
      .filter((status: any) => typeof status === 'number');

    if (validCompletionValues.length === 0) return 0;

    const total = validCompletionValues.reduce(
      (sum: any, value: any) => sum + value,
      0,
    );
    return Math.round(total / validCompletionValues.length);
  };
  const renderBodyContent = () => {
    if (!farmerHomePageDetails?.isVerified) {
      return <VerificationPending />;
    }

    if (farmerPiller !== 'diffusion') {
      return (
        <View style={{flex: 1}}>
          <View style={{padding: moderateScale(20)}}>
            <RenderProfile
              farmerHomePageDetails={farmerHomePageDetails}
              tvCompletionPercentage={tvCompletionPercentage}
            />
          </View>

          <Text style={styles.headerTxt}>Details</Text>

          <ScrollView>
            <View>
              {formFields?.map((item: any) => (
                <TouchableOpacity
                  key={item?.title}
                  activeOpacity={0.5}
                  style={styles.formDetailsContainer}
                  onPress={() => item?.onPress()}>
                  <View style={styles.formDetailsContainer_1}>
                    <Text
                      style={FONTS.txtStyleFuturaMedium(14, COLORS.gray_34)}>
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
          </ScrollView>
        </View>
      );
    }

    return (
      <View style={{alignSelf: 'center', marginTop: '20%'}}>
        <IntimationText fontSize={16} message="No data" />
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
          <Notification />
        </View>
      }
      headerChildStyle={{flex: 0.2}}
      bodyChildrenStyle={{flex: 0.8}}
      bodyChildren={<>{renderBodyContent()}</>}
    />
  );
};

export default Documents;
