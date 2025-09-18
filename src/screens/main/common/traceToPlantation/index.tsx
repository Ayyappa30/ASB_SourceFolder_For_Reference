// core
import React, {useCallback, useEffect, useState} from 'react';
import {
  Alert,
  Animated,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  NavigationProp,
  TV_Trace_TraceToPlantationRouteProp,
} from '../../../../routes';

// types
import {ErrorType, FormType} from './types';

// custom components
import {useFormik} from 'formik';
import {useDispatch} from 'react-redux';
import SuccessLarge from '../../../../assets/svg/training/dashboard/successLarge.svg';
import BaseContainer from '../../../../components/baseContainer';
import Button from '../../../../components/button';
import CrazyModal from '../../../../components/crazyModal';
import {NavigationHeader} from '../../../../components/header';
import {showToast} from '../../../../components/toastMessage';
import {
  ERROR_INTIAL_VALUES,
  INTIAL_VALUES,
} from '../../../../constants/traceIntialValues';
import {useAppSelector} from '../../../../redux/hooks';
import {
  getAllDropdownOptions,
  updateCollectionCenters,
} from '../../../../redux/slices/commonSlice';
import {getTvProgressStatusRequest} from '../../../../redux/slices/main/farmer/tv/tvFarmerSlice';
import {getCollectionCenterListRequest} from '../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';
import {
  getTraceFarmDetailsByID,
  getTraceFarmerDetailsByID,
  getTraceFFBDetailsByID,
  getTraceLabourDetailsByID,
  updateFFBDetailsByFarmID,
  updateLabourDetailsByFarmID,
  updateTraceFarmDetails,
  updateTraceFarmerDetails,
  upsertTraceData,
} from '../../../../redux/slices/main/fieldOfficer/trace/ttpDataSlice';
import {
  disableTraceInputFields,
  replaceEmptyStringsWithNull,
} from '../../../../utility/common';
import {
  handleValidationForFarmDetailsSection,
  handleValidationForFarmerDetails,
  handleValidationForFFBDetailsItem,
  handleValidationForLabourDetailsItem,
  transformedFarmDetails,
  transformFfbDetailsFromBE,
  transformLabourDetails,
} from '../../../../utility/traceFormikHelpers';
import {traceToPlantationSchema} from '../../../../validationSchemas/traceToPlantation';
import {
  certificationDetailsSchema,
  farmInfoSchema,
  managementDetailsSchema,
  ownershipDetailsSchema,
} from '../../../../validationSchemas/traceToPlantation/farmDetails';
import {
  addressDetailsSchema,
  otherDetailsSchema,
  personalDetailsSchema,
} from '../../../../validationSchemas/traceToPlantation/farmerDetails';
import {ffbSchema} from '../../../../validationSchemas/traceToPlantation/ffbDetails';
import {labourSchema} from '../../../../validationSchemas/traceToPlantation/labourDetails';
import TVFarmDetails from './farmDetails';
import TVFarmerDetails from './farmerDetails';
import TVFFBDetails from './ffbDetails';
import TVLabourDetails from './labourDetails';

const TV_Trace_TraceToPlantation: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<TV_Trace_TraceToPlantationRouteProp>();
  const dispatch = useDispatch();
  const ttpData = useAppSelector(state => state?.ttpData?.ttpDataByFarmerId);
  const participantDetails = route?.params?.data;
  const isCC = route?.params?.type === 'CC';

  const role = useAppSelector(state => state?.common?.role);
  //state
  const [index, setIndex] = useState(route?.params?.data?.activeIndex ?? 0);
  const [farmDetailsFarmIndex, setFarmDetailsFarmIndex] = useState(0);
  const [labourFarmIndex, setLabourFarmIndex] = useState(0);
  const [ffbFarmIndex, setFFBFarmIndex] = useState(0);
  const [disableBottomButton, setDisableBottomButtons] = useState(false);
  const findTTPDataByFarmerID = ttpData?.[participantDetails?.id];
  const isDataAvailableInStore = findTTPDataByFarmerID ? true : false;
  const [farmerDetails,setFarmerDetails]= useState({});
  const [intialValues, setIntialValues] = useState<FormType>(
    !findTTPDataByFarmerID
      ? {
          ...INTIAL_VALUES,
        }
      : findTTPDataByFarmerID,
  );
  const [formData, setFormData] = useState<FormType>({...INTIAL_VALUES});

  const [error, setError] = useState<ErrorType>({...ERROR_INTIAL_VALUES});
  const [isSuccessModalVisible, setSuccessModalVisible] = useState(false);
  const routes = [
    {key: 'first', title: 'Farmer Details'},
    {key: 'second', title: 'Farm Details'},
    {key: 'third', title: 'Labour Details'},
    {key: 'fourth', title: 'FFB Details'},
  ];
  const [farmerDetailsCurrentStep, setFarmerDetailsCurrentStep] = useState(0);
  const [farmDetailsCurrentStep, setFarmDetailsCurrentStep] = useState(0);

  const [statusOfField, setStatusOFField] = useState<any>(null);

  const formik = useFormik<FormType>({
    initialValues: intialValues,
    enableReinitialize: true,
    validationSchema: traceToPlantationSchema,
    onSubmit: values => {
      // values is now strongly typed!
    },
  });
  useEffect(() => {
    // const findTTPDataByFarmerID = ttpData[participantDetails?.id];
    // if (findTTPDataByFarmerID !== null) {
    //   setIntialValues({...findTTPDataByFarmerID});
    // }
    if (participantDetails?.form?.id) {
      getTvProgressStatus();
    }
    getAllDropDownOption();
    getCollectionCenterList();
    // getTraceFarmDetailsById();
  }, []);

  useEffect(() => {
    if (participantDetails?.form?.id && statusOfField) {
      getTraceFarmerDetailsById();
    }

    return () => {};
  }, [statusOfField]);

  const getAllDropDownOption = () => {
    const query = {
      type: 'ALL',
    };
    dispatch(getAllDropdownOptions({query}));
  };

  const getCollectionCenterList = () => {
    dispatch(
      getCollectionCenterListRequest({
        data: {},
        async callBack(response: any) {
          if (response?.data && Array.isArray(response?.data)) {
            dispatch(updateCollectionCenters(response?.data));
          }
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };
  const findFieldStatusForFarmerDetails = (data: any, keyName: string) => {
    let fromBackend = false;
    if (data?.farmerDetails?.[keyName] == 100) {
      fromBackend = true;
    }
    return fromBackend;
  };
  // To get trace farmer details
  const getTraceFarmerDetailsById = useCallback(() => {
    dispatch(
      getTraceFarmerDetailsByID({
        data: {
          farmerId: participantDetails?.form?.id,
        },
        async callBack(response: any) {
          if (response?.id) {
            setFarmerDetails(response?.participant)
            const homeAddress = {
              ...formik.values?.farmerDetails?.homeAddress,
              cityTownId: response?.homeAddress?.cityTown?.id ?? '',
              districtId: response?.homeAddress?.district?.id ?? '',
              stateId: response?.homeAddress?.state?.id ?? '',
              building: response?.homeAddress?.building ?? '',
              street: response?.homeAddress?.street ?? '',
            };

            const updatedInitialValues = {
              ...formik.values,
              farmerDetails: {
                ...formik.values.farmerDetails,

                // only merge the progress is 100%
                ...((findFieldStatusForFarmerDetails(
                  statusOfField,
                  'othersCompletionRate',
                ) ||
                  !isDataAvailableInStore) && {
                  otherDetails: {
                    ...formik.values?.farmerDetails?.otherDetails,
                    ...response?.otherDetails,
                  },
                }),

                // only merge the progress is 100%
                ...((findFieldStatusForFarmerDetails(
                  statusOfField,
                  'personalDetailsCompletionRate',
                ) ||
                  !isDataAvailableInStore) && {
                  personalDetails: {
                    ...formik.values.farmerDetails.personalDetails,
                    contactName: response?.contactName ?? '',
                  },
                }),

                // only merge the progress is 100%
                ...((findFieldStatusForFarmerDetails(
                  statusOfField,
                  'adressCompletionRate',
                ) ||
                  !isDataAvailableInStore) && {
                  homeAddress: {
                    ...homeAddress,
                  },
                }),
              },
            };
            formik.setValues({
              ...updatedInitialValues,
            });

            getTraceFarmDetailsById(updatedInitialValues);
          }
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  }, [formik, statusOfField, isDataAvailableInStore]);
  const mergeFarmDetailsByProgress = useCallback(
    ({
      offline,
      online,
      progress,
    }: {
      offline: any[];
      online: any[];
      progress: any;
    }) => {
      const progressFarmIDs = progress.farmData.map(
        (farmProgress: any) => farmProgress.farmData.farmID,
      );

      const mergedFarms = progress.farmData.map((farmProgress: any) => {
        const farmID = farmProgress.farmData.farmID;
        const onlineFarm = online.find(f => f.farmID === farmID) ?? {};
        const offlineFarm = offline.find(f => f.farmID === farmID) ?? {};

        return {
          farmID,
          farmIDFromBE:
            onlineFarm.farmIDFromBE ?? offlineFarm.farmIDFromBE ?? '',

          farm:
            farmProgress.farmdetailsCompletionPercentage === 100 ||
            !isDataAvailableInStore
              ? onlineFarm.farm
              : offlineFarm.farm,

          ownershipDetails:
            farmProgress.farmOwnershipCompletionPercentage === 100 ||
            !isDataAvailableInStore
              ? onlineFarm.ownershipDetails
              : offlineFarm.ownershipDetails,

          managementDetails:
            farmProgress.farmManagementCompletionPercentage === 100 ||
            !isDataAvailableInStore
              ? onlineFarm.managementDetails
              : offlineFarm.managementDetails,

          certificationDetails:
            farmProgress.farmCertificationCompletionPercentage === 100 ||
            !isDataAvailableInStore
              ? onlineFarm.certificationDetails
              : offlineFarm.certificationDetails,
        };
      });

      // Add any offline farms not present in progress list
      const offlineOnlyFarms = offline.filter(
        f => !progressFarmIDs.includes(f.farmID),
      );

      return [...mergedFarms, ...offlineOnlyFarms];
    },
    [isDataAvailableInStore],
  );

  const getTraceFarmDetailsById = useCallback(
    (formikValues: any) => {
      dispatch(
        getTraceFarmDetailsByID({
          data: {
            farmerDetailsId: participantDetails?.form?.id,
          },
          async callBack(response: any) {
            if (Array.isArray(response) && response?.length > 0) {
              const online = transformedFarmDetails(response);
              let data = mergeFarmDetailsByProgress({
                offline: formikValues?.farmDetails,
                online,
                progress: statusOfField?.farmDetails,
              });
              if (data?.length > 1) {
                data = data?.filter((item: any) => item?.farmID);
              }

              const updatedInitialValues = {
                ...formikValues,
                // farmDetails:transformedFarmDetails(response),
                farmDetails: data,
              };
              formik.setValues({
                ...updatedInitialValues,
              });
              getTraceLabourDetailsById(updatedInitialValues);
            }
          },
          async errCallBack(response: any) {
            console.log('errr');
          },
        }),
      );
    },
    [formik.values, statusOfField],
  );

  const mergeLabourDetailsByProgress = useCallback(
    ({
      offline,
      online,
      progress,
    }: {
      offline: any[];
      online: any[];
      progress: any;
    }) => {
      const progressFarmIDs = progress.labourData.map(
        (farmProgress: any) => farmProgress.farmData.farmID,
      );

      const mergedFarms = progress.labourData.map((farmProgress: any) => {
        const farmID = farmProgress.farmData.farmID;
        const onlineFarm = online.find(f => f.farmID === farmID) ?? {};
        const offlineFarm = offline.find(f => f.farmID === farmID) ?? {};

        if (farmProgress?.percentage === 100 || !isDataAvailableInStore) {
          return {
            farmID,
            farmIDFromBE:
              onlineFarm.farmIDFromBE ?? offlineFarm.farmIDFromBE ?? '',
            ...onlineFarm,
          };
        } else {
          return {
            farmID,
            farmIDFromBE:
              onlineFarm.farmIDFromBE ?? offlineFarm.farmIDFromBE ?? '',
            ...offlineFarm,
          };
        }
      });

      // Add offline-only farms not in progress
      const offlineOnlyFarms = offline.filter(
        f => !progressFarmIDs.includes(f.farmID),
      );

      return [...mergedFarms, ...offlineOnlyFarms];
    },
    [isDataAvailableInStore],
  );

  const getTraceLabourDetailsById = useCallback(
    (updatedFarmInitialValues: any) => {
      dispatch(
        getTraceLabourDetailsByID({
          data: {
            farmerDetailsId: participantDetails?.form?.id,
          },
          async callBack(response: any) {
            if (
              Array.isArray(response?.getData) &&
              response?.getData?.length > 0
            ) {
              const online = transformLabourDetails(response?.getData);
              let data = mergeLabourDetailsByProgress({
                offline: updatedFarmInitialValues?.labourDetails,
                online,
                progress: statusOfField?.labourDetails,
              });
              if (data?.length > 1) {
                data = data?.filter((item: any) => item?.farmID);
              }

              const updatedInitialValues = {
                ...updatedFarmInitialValues,
                labourDetails: data,
              };

              formik.setValues({
                ...updatedInitialValues,
              });
              getFFBDetailsById(updatedInitialValues);
            }
          },
          async errCallBack(response: any) {
            console.log('errr');
          },
        }),
      );
    },
    [formik],
  );
  const getFFBDetailsById = useCallback(
    (updatedLabourInitialValues: any) => {
      dispatch(
        getTraceFFBDetailsByID({
          data: {
            farmerDetailsId: participantDetails?.form?.id,
          },
          async callBack(response: any) {
            if (
              Array.isArray(response?.getData) &&
              response?.getData?.length > 0
            ) {
              let ffbDetailsArray = [
                ...transformFfbDetailsFromBE(response?.getData),
                ...updatedLabourInitialValues.ffbDetails.filter(
                  (existing: any) =>
                    !transformedFarmDetails(response?.getData).some(
                      incoming => incoming.farmID === existing.farmID,
                    ),
                ),
              ];
              if (ffbDetailsArray?.length > 1) {
                ffbDetailsArray = ffbDetailsArray?.filter(
                  (item: any) => item?.farmID,
                );
              }
              const updatedInitialValues = {
                ...updatedLabourInitialValues,
                ffbDetails: ffbDetailsArray,
              };
              formik.setValues({
                ...updatedInitialValues,
              });
            }
          },
          async errCallBack(response: any) {
            console.log('errr');
          },
        }),
      );
    },
    [formik],
  );

  const getTvProgressStatus = () => {
    dispatch(
      getTvProgressStatusRequest({
        data: {
          participantId: participantDetails?.form?.id,
        },
        async callBack(response: any) {
          setStatusOFField({...response});
        },
        async errCallBack(response: any) {
          showToast('error', 'Oops!', response);
        },
      }),
    );
  };

  const RenderTabBar = () => {
    return (
      <View style={styles.tabBarContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{}}>
          {routes.map((route: any, i: any) => {
            const isActive = index === i;
            return (
              <TouchableOpacity
                key={i}
                style={[
                  styles.tabHeaderContainer,
                  {
                    backgroundColor: isActive ? COLORS.white : 'transparent',
                  },
                ]}
                onPress={() => setIndex(i)}>
                <Animated.Text
                  style={FONTS.txtStyleFuturaMedium(
                    14,
                    isActive ? COLORS.primary : COLORS.white,
                  )}>
                  {route.title}
                </Animated.Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  };
  const saveFormDataToStore = (values: any, participantId: any) => {
    showToast(
      'success',
      'Saved offline. You can save as draft after confirming changes."',
      '',
    );
    dispatch(
      upsertTraceData({
        farmerId: participantId?.toString(),
        data: values,
      }),
    );
  };

  const handleNextFarmerDetails = useCallback(() => {
    const shouldSavePersonal =
      farmerDetailsCurrentStep === 0 &&
      !disableTraceInputFields(role) &&
      statusOfField?.farmerDetails?.personalDetailsCompletionRate !== 100;
    const shouldSaveAddress =
      farmerDetailsCurrentStep === 1 &&
      !disableTraceInputFields(role) &&
      statusOfField?.farmerDetails?.adressCompletionRate !== 100;
    const shouldSaveOthers =
      farmerDetailsCurrentStep === 2 &&
      !disableTraceInputFields(role) &&
      statusOfField?.farmerDetails?.othersCompletionRate !== 100;

    if (farmerDetailsCurrentStep < 2) {
      if (
        shouldSavePersonal ||
        shouldSaveAddress ||
        disableTraceInputFields(role)
      ) {
        saveFormDataToStore(formik?.values, participantDetails?.id);
      }
      setFarmerDetailsCurrentStep(farmerDetailsCurrentStep + 1);
    } else {
      if (shouldSaveOthers || disableTraceInputFields(role)) {
        saveFormDataToStore(formik?.values, participantDetails?.id);
      }
      setIndex(index + 1);
    }
  }, [
    index,
    farmerDetailsCurrentStep,
    formik,
    statusOfField,
    role,
    participantDetails?.id,
  ]);

  const handleNextFarmDetails = useCallback(() => {
    const currentActiveFarmID =
      formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE;
    const farmDetails =
      Array.isArray(statusOfField?.farmDetails?.farmData) &&
      statusOfField?.farmDetails?.farmData?.length > 0
        ? statusOfField?.farmDetails?.farmData
        : [];
    const findFarm = farmDetails?.find(
      (item: any) => item?.farmData?.id == currentActiveFarmID,
    );

    const shouldSaveFarm =
      farmDetailsCurrentStep === 0 &&
      !disableTraceInputFields(role) &&
      findFarm &&
      findFarm?.farmdetailsCompletionPercentage !== 100;
    const shouldSaveManagement =
      farmDetailsCurrentStep === 1 &&
      !disableTraceInputFields(role) &&
      findFarm &&
      findFarm?.farmManagementCompletionPercentage !== 100;
    const shouldSaveOwnership =
      farmDetailsCurrentStep === 2 &&
      !disableTraceInputFields(role) &&
      findFarm &&
      findFarm?.farmOwnershipCompletionPercentage !== 100;
    const shouldSaveCertification =
      farmDetailsCurrentStep === 3 &&
      !disableTraceInputFields(role) &&
      findFarm &&
      findFarm?.farmCertificationCompletionPercentage !== 100;

    if (farmDetailsCurrentStep < 3) {
      if (
        shouldSaveFarm ||
        shouldSaveManagement ||
        shouldSaveOwnership ||
        disableTraceInputFields(role)
      ) {
        saveFormDataToStore(formik?.values, participantDetails?.id);
      }
      setFarmDetailsCurrentStep(farmDetailsCurrentStep + 1);
    } else if (farmDetailsFarmIndex + 1 < formik?.values?.farmDetails?.length) {
      if (shouldSaveCertification || disableTraceInputFields(role)) {
        saveFormDataToStore(formik?.values, participantDetails?.id);
      }
      setFarmDetailsFarmIndex(farmDetailsFarmIndex + 1);
      setFarmDetailsCurrentStep(0);
    } else {
      if (shouldSaveCertification || disableTraceInputFields(role)) {
        saveFormDataToStore(formik?.values, participantDetails?.id);
      }
      setIndex(index + 1);
    }
  }, [
    index,
    farmDetailsCurrentStep,
    formik,
    farmDetailsFarmIndex,
    statusOfField,
    role,
    participantDetails?.id,
  ]);

  const handleNextLabourDetails = useCallback(() => {
    const currentActiveFarmID =
      formik?.values?.labourDetails[labourFarmIndex]?.farmIDFromBE;
    const farmDetails =
      Array.isArray(statusOfField?.labourDetails?.labourData) &&
      statusOfField?.labourDetails?.labourData?.length > 0
        ? statusOfField?.labourDetails?.labourData
        : [];
    const findFarm = farmDetails?.find(
      (item: any) => item?.farmData?.id == currentActiveFarmID,
    );
    if (
      (!disableTraceInputFields(role) &&
        findFarm &&
        findFarm?.percentage !== 100) ||
      disableTraceInputFields(role)
    ) {
      saveFormDataToStore(formik?.values, participantDetails?.id);
    }
    if (labourFarmIndex + 1 < formik?.values?.labourDetails?.length) {
      setLabourFarmIndex(labourFarmIndex + 1);
    } else {
      setIndex(index + 1);
    }
  }, [
    index,
    labourFarmIndex,
    formik,
    statusOfField,
    role,
    participantDetails?.id,
  ]);

  const handleNextFFBDetails = useCallback(() => {
    const currentActiveFarmID =
      formik?.values?.ffbDetails[ffbFarmIndex]?.farmIDFromBE;
    const farmDetails =
      Array.isArray(statusOfField?.ffbDetailsResponse?.farmWiseFFBData) &&
      statusOfField?.ffbDetailsResponse?.farmWiseFFBData?.length > 0
        ? statusOfField?.ffbDetailsResponse?.farmWiseFFBData
        : [];
    const findFarm = farmDetails?.find(
      (item: any) => item?.farmData?.id == currentActiveFarmID,
    );
    if (
      (!disableTraceInputFields(role) &&
        findFarm &&
        findFarm?.farmFFBCompletionPercentage !== 100) ||
      disableTraceInputFields(role)
    ) {
      saveFormDataToStore(formik?.values, participantDetails?.id);
    }
    if (ffbFarmIndex + 1 < formik?.values?.ffbDetails?.length) {
      setFFBFarmIndex(ffbFarmIndex + 1);
    }
  }, [
    index,
    ffbFarmIndex,
    formik,
    statusOfField,
    role,
    participantDetails?.id,
  ]);

  const handleNext = useCallback(() => {
    if (isCC) {
      if (farmerDetailsCurrentStep < 2) {
        setFarmerDetailsCurrentStep(farmerDetailsCurrentStep + 1);
      } else {
        setIndex(index + 1);
      }
      return;
    }
    if (index === 0) {
      handleNextFarmerDetails();
    } else if (index === 1) {
      handleNextFarmDetails();
    } else if (index === 2) {
      handleNextLabourDetails();
    } else if (index === 3) {
      handleNextFFBDetails();
    }
  }, [
    index,
    farmDetailsCurrentStep,
    formik,
    farmDetailsFarmIndex,
    labourFarmIndex,
    ffbFarmIndex,
    statusOfField,
    isCC,
    role,
    farmerDetailsCurrentStep,
    participantDetails?.id,
    formik?.values,
  ]);

  // API Requests

  const callUpdateLabourDetailsAPI = (payload: any): Promise<boolean> => {
    return new Promise(resolve => {
      const body = {...payload};
      dispatch(
        updateLabourDetailsByFarmID({
          body: body,
          async callBack(response: any) {
            showToast('success', response?.message, '');
            resolve(true); // ✅ Resolves the outer Promise
          },
          async errCallBack(response: any) {
            showToast('error', response, '');
            resolve(false); // ✅ Resolves the outer Promise
          },
        }),
      );
    });
  };

  const callUpdateFarmDetailsAPI = useCallback(
    (payload: any): Promise<boolean> => {
      return new Promise(resolve => {
        const body = replaceEmptyStringsWithNull(payload);
        dispatch(
          updateTraceFarmDetails({
            body: body,
            async callBack(response: any) {
              const farmDetails = response['0']?.farmDetails;

              if (
                farmDetails?.id &&
                !formik.values.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE
              ) {
                formik.setFieldValue(
                  `farmDetails[${farmDetailsFarmIndex}].farmIDFromBE`,
                  farmDetails?.id,
                );
                formik.setFieldValue(
                  `labourDetails[${farmDetailsFarmIndex}].farmIDFromBE`,
                  farmDetails?.id,
                );
                formik.setFieldValue(
                  `ffbDetails[${farmDetailsFarmIndex}].farmIDFromBE`,
                  farmDetails?.id,
                );
              }
              showToast('success', response?.message, '');
              resolve(true); // ✅ Resolves the outer Promise
            },
            async errCallBack(response: any) {
              showToast('error', response, '');
              resolve(false); // ✅ Resolves the outer Promise
            },
          }),
        );
      });
    },
    [farmDetailsFarmIndex, formik],
  );
  const callUpdateFarmerDetailsAPI = (payload: any): Promise<boolean> => {
    return new Promise(resolve => {
      const body = {...payload};
      dispatch(
        updateTraceFarmerDetails({
          body: body,
          async callBack(response: any) {
            showToast('success', response?.message, '');
            resolve(true); // ✅ Resolves the outer Promise
          },
          async errCallBack(response: any) {
            showToast('error', response, '');
            resolve(false); // ✅ Resolves the outer Promise
          },
        }),
      );
    });
  };

  const callUpdateFFBDetailsAPI = (payload: any): Promise<boolean> => {
    return new Promise(resolve => {
      // const body = {...payload};
      const body = replaceEmptyStringsWithNull(payload);
      dispatch(
        updateFFBDetailsByFarmID({
          body: body,
          async callBack(response: any) {
            showToast('success', response?.message, '');
            resolve(true); // ✅ Resolves the outer Promise
          },
          async errCallBack(response: any) {
            showToast('error', response, '');
            resolve(false); // ✅ Resolves the outer Promise
          },
        }),
      );
    });
  };

  const handleSaveAsDraft = useCallback(async () => {
    if (index === 0) {
      // farmer details
      if (farmerDetailsCurrentStep === 0) {
        const isValid = await handleValidationForFarmerDetails(
          formik,
          personalDetailsSchema,
          'personalDetails',
        );

        if (!isValid) {
          showToast('error', 'Please fill all mandatory fields', '');
          return;
        }
        const payload = {
          participantId: participantDetails?.id,
          personalDetails: {
            ...formik.values.farmerDetails.personalDetails,
            farmerId: participantDetails?.farmerID,
          },
        };

        const apiSuccess = await callUpdateFarmerDetailsAPI(payload);
        if (!apiSuccess) return;
      } else if (farmerDetailsCurrentStep === 1) {
        const isValid = await handleValidationForFarmerDetails(
          formik,
          addressDetailsSchema,
          'homeAddress',
        );

        if (!isValid) {
          showToast('error', 'Please fill all mandatory fields', '');
          return;
        }
        const payload = {
          participantId: participantDetails?.id,
          homeAddress: {
            ...formik.values.farmerDetails.homeAddress,
          },
        };

        const apiSuccess = await callUpdateFarmerDetailsAPI(payload);
        if (!apiSuccess) return;
      } else if (farmerDetailsCurrentStep === 2) {
        const isValid = await handleValidationForFarmerDetails(
          formik,
          otherDetailsSchema,
          'otherDetails',
        );

        if (!isValid) {
          showToast('error', 'Please fill all mandatory fields', '');
          return;
        }

        const payload = {
          participantId: participantDetails?.id,
          otherDetails: {
            ...formik.values.farmerDetails.otherDetails,
          },
        };
        const apiSuccess = await callUpdateFarmerDetailsAPI(payload);
        if (!apiSuccess) return;
      }

      // Let validation finish before proceeding, or move this inside the .then()
      if (farmerDetailsCurrentStep < 2) {
        setFarmerDetailsCurrentStep(farmerDetailsCurrentStep + 1);
      } else {
        setIndex(index + 1);
      }
    } else if (index === 1) {
      // Farm details
      if (farmDetailsCurrentStep === 0) {
        const isValid = await handleValidationForFarmDetailsSection(
          formik,
          farmInfoSchema,
          farmDetailsFarmIndex,
          'farm',
        );

        if (!isValid) {
          showToast('error', 'Please fill all mandatory fields', '');
          return;
        }

        const payload = {
          farms: [
            {
              farmerDetailsId: participantDetails?.form?.id,
              farmID: formik.values.farmDetails[farmDetailsFarmIndex]?.farmID,
              farm: {
                ...formik.values.farmDetails[farmDetailsFarmIndex]?.farm,
              },
            },
          ],
        };

        const apiSuccess = await callUpdateFarmDetailsAPI(payload);
        if (!apiSuccess) return;
      } else if (farmDetailsCurrentStep === 1) {
        const isValid = await handleValidationForFarmDetailsSection(
          formik,
          managementDetailsSchema,
          farmDetailsFarmIndex,
          'managementDetails',
        );
        if (!isValid) {
          showToast('error', 'Please fill all mandatory fields', '');
          return;
        }
        const payload = {
          farms: [
            {
              farmerDetailsId: participantDetails?.form?.id,
              farmID: formik.values.farmDetails[farmDetailsFarmIndex]?.farmID,
              farmManagementDetails: {
                ...formik.values.farmDetails[farmDetailsFarmIndex]
                  ?.managementDetails,
              },
            },
          ],
        };

        const apiSuccess = await callUpdateFarmDetailsAPI(payload);
        if (!apiSuccess) return;
      } else if (farmDetailsCurrentStep === 2) {
        const isValid = await handleValidationForFarmDetailsSection(
          formik,
          ownershipDetailsSchema,
          farmDetailsFarmIndex,
          'ownershipDetails',
        );

        if (!isValid) {
          showToast('error', 'Please fill all mandatory fields', '');
          return;
        }
        const ownershipDetail = {
          ...formik.values.farmDetails[farmDetailsFarmIndex]?.ownershipDetails,
        };

        ownershipDetail.isFarmerClaimTheOwnership =
          ownershipDetail?.isFarmerClaimTheOwnership === '1' ? true : false;
        ownershipDetail.doesFarmerHaveClearProofOfOwnership =
          ownershipDetail?.doesFarmerHaveClearProofOfOwnership === '1'
            ? true
            : false;

        const payload = {
          farms: [
            {
              farmerDetailsId: participantDetails?.form?.id,
              farmID: formik.values.farmDetails[farmDetailsFarmIndex]?.farmID,
              ownershipDetails: {
                ...ownershipDetail,
              },
            },
          ],
        };

        const apiSuccess = await callUpdateFarmDetailsAPI(payload);
        if (!apiSuccess) return;
      } else if (farmDetailsCurrentStep === 3) {
        const isValid = await handleValidationForFarmDetailsSection(
          formik,
          certificationDetailsSchema,
          farmDetailsFarmIndex,
          'certificationDetails',
        );

        if (!isValid) {
          showToast('error', 'Please fill all mandatory fields', '');
          return;
        }
        const payload = {
          farms: [
            {
              farmerDetailsId: participantDetails?.form?.id,
              farmID: formik.values.farmDetails[farmDetailsFarmIndex]?.farmID,
              certificationDetails: {
                ...formik.values.farmDetails[farmDetailsFarmIndex]
                  ?.certificationDetails,
              },
            },
          ],
        };

        const apiSuccess = await callUpdateFarmDetailsAPI(payload);
        if (!apiSuccess) return;
      }
      // Handle next farmDetails steps if needed
      if (farmDetailsCurrentStep < 3) {
        setFarmDetailsCurrentStep(farmDetailsCurrentStep + 1);
      } else {
        setIndex(index + 1);
      }
    } else {
      if (index == 2) {
        // Labour details

        const labourDetail: any = {
          ...formik.values.labourDetails[labourFarmIndex],
        };

        if (!labourDetail?.farmIDFromBE) {
          Alert.alert(
            'Missing Farm ID',
            `Please save Farm ${
              labourFarmIndex + 1
            } as draft before continuing`,
            [
              {
                text: 'OK',
                onPress: () => {
                  setFarmDetailsFarmIndex(labourFarmIndex);
                  setIndex(1);
                },
              },
            ],
            {cancelable: false},
          );
          return;
        }

        const isValid = await handleValidationForLabourDetailsItem(
          formik,
          labourSchema,
          labourFarmIndex,
        );
        if (!isValid) {
          showToast('error', 'Please fill all mandatory fields', '');
          return;
        }

        labourDetail.farmId = labourDetail?.farmIDFromBE;
        labourDetail.isLabourUsedOnthePlot =
          labourDetail.isLabourUsedOnthePlot == 'yes' ? true : false;
        labourDetail.noOfLabour = labourDetail?.labourDetails?.length;
        delete labourDetail.farmIDFromBE;
        delete labourDetail.farmID;
        const payload = {
          farms: [
            {
              ...labourDetail,
            },
          ],
        };
        const apiSuccess = await callUpdateLabourDetailsAPI(payload);
        if (!apiSuccess) return;
      }
      if (index == 3) {
        // FFB details
        const isValid = await handleValidationForFFBDetailsItem(
          formik,
          ffbSchema,
          ffbFarmIndex,
        );
        if (!isValid) {
          showToast('error', 'Please fill all mandatory fields', '');
          return;
        }
        const payload = formik.values.ffbDetails[ffbFarmIndex];
        const apiSuccess = await callUpdateFFBDetailsAPI(payload);
        if (!apiSuccess) return;
      }
      if (index !== 4) {
        setIndex(index + 1);
      }
    }
  }, [
    index,
    farmDetailsCurrentStep,
    formik,
    farmDetailsFarmIndex,
    farmDetailsCurrentStep,
    labourFarmIndex,
    ffbFarmIndex,
  ]);

  const handlePrev = () => {
    if (index === 0) {
      if (farmerDetailsCurrentStep > 0) {
        setFarmerDetailsCurrentStep(farmerDetailsCurrentStep - 1);
      }
    } else if (index === 1) {
      if (farmDetailsCurrentStep > 0) {
        setFarmDetailsCurrentStep(farmDetailsCurrentStep - 1);
      } else {
        setIndex(index - 1);
      }
    } else {
      setIndex(index - 1);
    }
  };

  const handleSubmit = useCallback(async () => {
    const isValid = await handleValidationForFFBDetailsItem(
      formik,
      ffbSchema,
      ffbFarmIndex,
    );
    if (!isValid) {
      showToast('error', 'Please fill all mandatory fields', '');
      return;
    }
    const ffbDetail = formik.values.ffbDetails;

    // Check for missing farmIDFromBE
    const missingIndex = ffbDetail?.findIndex(farm => !farm?.farmIDFromBE);

    if (missingIndex !== -1) {
      Alert.alert(
        'Missing Farm ID',
        `Please save Farm ${missingIndex + 1} as draft before continuing`,
        [
          {
            text: 'OK',
            onPress: () => {
              setFarmDetailsFarmIndex(missingIndex);
              setIndex(1);
            },
          },
        ],
        {cancelable: false},
      );
      return;
    }
    const payload: any = {
      farms: ffbDetail.map((farm: any) => ({
        farmId: farm?.farmIDFromBE,
        entries: farm.entries,
      })),
    };
    const apiSuccess = await callUpdateFFBDetailsAPI(payload);
    if (apiSuccess) {
      setSuccessModalVisible(true);
    }
    // These code can be used in future if we need to get validation for all whole form

    // formik.handleSubmit();

    // if (formik.isValid) {
    //   setSuccessModalVisible(true);
    //   console.log('formik', formik.values);
    // } else {
    //   showToast('error', 'Please fill all Mandatory Fields', '');
    // }
  }, [formik, ffbFarmIndex]);

  const deepMerge = (target: any, source: any): any => {
    const output = {...target};
    for (const key in source) {
      if (
        source[key] &&
        typeof source[key] === 'object' &&
        !Array.isArray(source[key])
      ) {
        output[key] = deepMerge(target[key] || {}, source[key]);
      } else {
        output[key] = source[key];
      }
    }
    return output;
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.15}}
      bodyChildrenStyle={{
        flex: 0.8,
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0,
      }}
      headerChild={
        <View style={{flex: 1}}>
          <View style={{justifyContent: 'center', flex: 1}}>
            <NavigationHeader
              title={'Trace To Plantation'}
              navigation={navigation}
            />
          </View>
          <RenderTabBar />
        </View>
      }
      bodyChildren={
        <View style={styles.flex_1}>
          <View style={styles.container}>
            {index === 0 ? (
              <TVFarmerDetails
                currentStep={farmerDetailsCurrentStep}
                formik={formik}
                participantDetails={isCC?farmerDetails:participantDetails}
                statusOfField={statusOfField}
                isCC={isCC}
              />
            ) : index === 1 ? (
              <TVFarmDetails
                currentStep={farmDetailsCurrentStep}
                setCurrentStep={setFarmDetailsCurrentStep}
                setFarmDetailsFarmIndex={setFarmDetailsFarmIndex}
                farmDetailsFarmIndex={farmDetailsFarmIndex}
                formik={formik}
                participantDetails={participantDetails}
                setDisableBottomButtons={setDisableBottomButtons}
                statusOfField={statusOfField}
                isCC={isCC}
                setLabourFarmIndex={setLabourFarmIndex}
                setFFBFarmIndex={setFFBFarmIndex}
              />
            ) : index === 2 ? (
              <TVLabourDetails
                setLabourFarmIndex={setLabourFarmIndex}
                labourFarmIndex={labourFarmIndex}
                formik={formik}
                setFarmDetailsFarmIndex={setFarmDetailsFarmIndex}
                setFarmDetailsCurrentStep={setFarmDetailsCurrentStep}
                setTabIndex={setIndex}
                setDisableBottomButtons={setDisableBottomButtons}
                statusOfField={statusOfField}
                isCC={isCC}
              />
            ) : index === 3 ? (
              <TVFFBDetails
                data={formData?.ffbDetails}
                setData={setFormData}
                setFFBFarmIndex={setFFBFarmIndex}
                ffbFarmIndex={ffbFarmIndex}
                formik={formik}
                setFarmDetailsFarmIndex={setFarmDetailsFarmIndex}
                setFarmDetailsCurrentStep={setFarmDetailsCurrentStep}
                setTabIndex={setIndex}
                setDisableBottomButtons={setDisableBottomButtons}
                statusOfField={statusOfField}
                isCC={isCC}
              />
            ) : null}
          </View>

          <View style={styles.buttonContainer}>
            {isCC ? (
              <Button
                // disabled={index > 0 ? disableBottomButton : false}
                label="Next"
                onPress={handleNext}
                // type="outlined"
                // buttonStyle={{
                //   width: '48%',
                // }}
              />
            ) : index === 0 && farmerDetailsCurrentStep === 0 ? (
              <>
                <Button
                  label="Next"
                  onPress={handleNext}
                  type="outlined"
                  buttonStyle={{
                    width: '48%',
                  }}
                />

                <Button
                  label="Save as Draft"
                  buttonStyle={{width: '48%'}}
                  onPress={handleSaveAsDraft}
                />
              </>
            ) : index === 3 ? (
              <>
                <Button
                  label="Previous"
                  type="outlined"
                  buttonStyle={{
                    width: '32%',
                  }}
                  onPress={handlePrev}
                />
                <Button
                  label="Save"
                  onPress={handleNext}
                  type="outlined"
                  buttonStyle={{
                    width: '32%',
                  }}
                />
                <Button
                  label="Submit"
                  buttonStyle={{width: '32%'}}
                  onPress={() => handleSubmit()}
                />
              </>
            ) : (
              <>
                <Button
                  label="Previous"
                  type="outlined"
                  buttonStyle={{
                    width: '32%',
                  }}
                  onPress={handlePrev}
                />
                <Button
                  label={'Next'}
                  type="outlined"
                  buttonStyle={{
                    width: '32%',
                  }}
                  onPress={handleNext}
                />

                <Button
                  label="Save as Draft"
                  buttonStyle={{width: '32%'}}
                  onPress={handleSaveAsDraft}
                />
              </>
            )}
          </View>
          <CrazyModal isVisible={isSuccessModalVisible}>
            <View style={styles.modalContentContainer}>
              <SuccessLarge />
              <Text style={styles.promptContainer}>Success!</Text>
              <Text style={[styles.promptContainer_1, {lineHeight: 35}]}>
                {`TTP data has been submitted successfully. \n We appreciate your response.`}
              </Text>
              <View style={styles.modalFooter}>
                <Button
                  label={'Continue'}
                  onPress={() => {
                    setSuccessModalVisible(false);
                    navigation?.goBack();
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

export default TV_Trace_TraceToPlantation;
