// core
import React, {useCallback, useEffect, useState} from 'react';
import {Alert, Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {styles} from './styles';

// types
import {FormType} from '../types';

// svg Icons
import ManagementActive from '../../../../../assets/svg/tv/trace/traceToPlantation/farmDetails/management_Active.svg';
import ManagementInActive from '../../../../../assets/svg/tv/trace/traceToPlantation/farmDetails/management_Inactive.svg';

import Add from '../../../../../assets/svg/common/add_1.svg';
import CertificationActive from '../../../../../assets/svg/tv/trace/traceToPlantation/farmDetails/certification_Active.svg';
import CertificationInActive from '../../../../../assets/svg/tv/trace/traceToPlantation/farmDetails/certification_Inactive.svg';
import FarmActive from '../../../../../assets/svg/tv/trace/traceToPlantation/farmDetails/farm_Active.svg';
import FarmInActive from '../../../../../assets/svg/tv/trace/traceToPlantation/farmDetails/farm_Inactive.svg';
import OwnerShipActive from '../../../../../assets/svg/tv/trace/traceToPlantation/farmDetails/ownership_Active.svg';
import OwnerShipInActive from '../../../../../assets/svg/tv/trace/traceToPlantation/farmDetails/ownership_Inactive.svg';
// custom components
import {FormikProps} from 'formik';
import {useDispatch} from 'react-redux';
import CloseRed from '../../../../../assets/svg/approvals/close.svg';
import Button from '../../../../../components/button';
import CustomDropdown from '../../../../../components/dropdown';
import InputField from '../../../../../components/inputField';
import StepForm from '../../../../../components/stepIndicator';
import {showToast} from '../../../../../components/toastMessage';
import {INTIAL_VALUES} from '../../../../../constants/traceIntialValues';
import {useAppSelector} from '../../../../../redux/hooks';
import {
  deleteTraceFarmDetailsByID,
  generateTraceFarmID,
  upsertTraceData,
} from '../../../../../redux/slices/main/fieldOfficer/trace/ttpDataSlice';
import {COLORS, FONTS} from '../../../../../themes';
import CertificationDetails from './certificationDetails';
import FarmDetails from './farmDetails';
import ManagementDetails from './managemeentDetails';
import OwnershipDetails from './ownershipDetails';
interface FarmDetailsProps {
  currentStep: number;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  setFarmDetailsFarmIndex: React.Dispatch<React.SetStateAction<number>>;
  farmDetailsFarmIndex: number;
  formik: FormikProps<FormType>;
  participantDetails: any;
  setDisableBottomButtons: React.Dispatch<React.SetStateAction<boolean>>;
  statusOfField: any;
  isCC?: boolean;
  setLabourFarmIndex: React.Dispatch<React.SetStateAction<number>>;
  setFFBFarmIndex: React.Dispatch<React.SetStateAction<number>>;
}

const TVFarmDetails: React.FC<FarmDetailsProps> = ({
  currentStep,
  setCurrentStep,
  setFarmDetailsFarmIndex,
  farmDetailsFarmIndex,
  formik,
  participantDetails,
  setDisableBottomButtons,
  statusOfField,
  isCC = false,
  setLabourFarmIndex,
  setFFBFarmIndex,
}) => {
  const collectionCenters = useAppSelector(
    state => state?.common?.collectionCenters,
  );

  const [collectionCenterDetails, setCollectionCenterDetails] = useState({
    collectionCenterID: null,
    selectedCollectionCenter: null,
  });
  const ttpData = useAppSelector(state => state?.ttpData?.ttpDataByFarmerId);
  const findTTPDataByFarmerID = ttpData?.[participantDetails?.id];
  const isDataAvailableInStore = !!findTTPDataByFarmerID;

  const [isFarmIdModalVisible, setIsFarmIdModalVisible] = useState(false);
  const [generateFarmIDForIndex, setGenerateFarmIDForIndex] =
    useState<any>(null);
  const dispatch = useDispatch();

  const steps = [
    {
      label: 'Farm Details',
      key: 'farm',
      activeIcon: <FarmActive />,
      inActiveIcon: <FarmInActive />,
      completedIcon: <FarmActive />,
    },
    {
      label: 'Management',
      key: 'management',
      activeIcon: <ManagementActive />,
      inActiveIcon: <ManagementInActive />,
      completedIcon: <ManagementActive />,
    },
    {
      label: 'Ownership',
      key: 'ownership',
      activeIcon: <OwnerShipActive />,
      inActiveIcon: <OwnerShipInActive />,
      completedIcon: <OwnerShipActive />,
    },

    {
      label: 'Certification',
      key: 'certification',
      activeIcon: <CertificationActive />,
      inActiveIcon: <CertificationInActive />,
      completedIcon: <CertificationActive />,
    },
  ];
  const formatTwoDigits = (num: number): string => {
    return num.toString().padStart(2, '0');
  };

  const getTraceFarmerDetailsById = useCallback(() => {
    const index = generateFarmIDForIndex ?? farmDetailsFarmIndex;
    dispatch(
      generateTraceFarmID({
        data: {
          participantID: participantDetails?.id,
          farmNumber: formatTwoDigits(index + 1),
          collectionCenterId: collectionCenterDetails?.collectionCenterID,
        },

        async callBack(response: any) {
          if (!generateFarmIDForIndex) {
            formik.setFieldValue(`farmDetails[${index}].farmID`, response);
            formik.setFieldValue(`labourDetails[${index}].farmID`, response);
            formik.setFieldValue(`ffbDetails[${index}].farmID`, response);

            formik.setFieldValue(
              `farmDetails[${index}].farm[${'collectionCenterName'}]`,
              collectionCenterDetails?.selectedCollectionCenter,
            );
            formik.setFieldValue(
              `farmDetails[${index}].farm[${'collectionCenterId'}]`,
              collectionCenterDetails?.collectionCenterID,
            );
          } else {
            setGenerateFarmIDForIndex(null);
            const newFarm = {...INTIAL_VALUES.farmDetails[0]};
            const newLabour = {...INTIAL_VALUES.labourDetails[0]};
            const newFFB = {...INTIAL_VALUES.ffbDetails[0]};

            const newFarmDetails = [...formik.values.farmDetails, newFarm];
            const newLabourDetails = [
              ...formik.values.labourDetails,
              newLabour,
            ];
            const newFfbDetails = [...formik.values.ffbDetails, newFFB];

            formik.setFieldValue('farmDetails', newFarmDetails);
            formik.setFieldValue('labourDetails', newLabourDetails);
            formik.setFieldValue('ffbDetails', newFfbDetails);
            formik.setFieldValue(`farmDetails[${index}].farmID`, response);
            formik.setFieldValue(`labourDetails[${index}].farmID`, response);
            formik.setFieldValue(`ffbDetails[${index}].farmID`, response);
            formik.setFieldValue(
              `farmDetails[${index}].farm[${'collectionCenterName'}]`,
              collectionCenterDetails?.selectedCollectionCenter,
            );
            formik.setFieldValue(
              `farmDetails[${index}].farm[${'collectionCenterId'}]`,
              collectionCenterDetails?.collectionCenterID,
            );
            setFarmDetailsFarmIndex(index);
            setCurrentStep(0);
          }
        },
        async errCallBack(response: any) {
          if (response && typeof response == 'string') {
            showToast('error', response, '');
          }
        },
      }),
    );
  }, [
    farmDetailsFarmIndex,
    collectionCenterDetails,
    generateFarmIDForIndex,
    formik,
  ]);

  const renderFarmDetails = useCallback(
    (route: number) => {
      switch (route) {
        case 0:
          return (
            <FarmDetails
              farmDetailsFarmIndex={farmDetailsFarmIndex}
              formik={formik}
              participantDetails={participantDetails}
              statusOfField={statusOfField}
              isCC={isCC}
            />
          );
        case 1:
          return (
            <ManagementDetails
              farmDetailsFarmIndex={farmDetailsFarmIndex}
              formik={formik}
              statusOfField={statusOfField}
              isCC={isCC}
            />
          );
        case 2:
          return (
            <OwnershipDetails
              farmDetailsFarmIndex={farmDetailsFarmIndex}
              formik={formik}
              statusOfField={statusOfField}
              isCC={isCC}
            />
          );
        case 3:
          return (
            <CertificationDetails
              farmDetailsFarmIndex={farmDetailsFarmIndex}
              formik={formik}
              statusOfField={statusOfField}
              isCC={isCC}
            />
          );
        default:
          return null;
      }
    },
    [farmDetailsFarmIndex, formik],
  );
  const onPressAddAnotherFarm = useCallback(() => {
    const lengthOfFarmDetails = formik?.values?.farmDetails?.length;
    if (!formik?.values?.farmDetails[lengthOfFarmDetails]?.farmID) {
      setCollectionCenterDetails({
        collectionCenterID: null,
        selectedCollectionCenter: null,
      });
      setIsFarmIdModalVisible(true);
      setDisableBottomButtons(true);
      setGenerateFarmIDForIndex(lengthOfFarmDetails);
    }
  }, [farmDetailsFarmIndex, formik]);

  const onSelectingFarm = useCallback(
    (index: number) => {
      if (farmDetailsFarmIndex !== index) {
        setFarmDetailsFarmIndex(index);
        setCurrentStep(0);
      }
    },
    [farmDetailsFarmIndex],
  );

  useEffect(() => {
    if (!formik.values?.farmDetails?.[farmDetailsFarmIndex]?.farmID) {
      setIsFarmIdModalVisible(true);
      setDisableBottomButtons(true);
    } else {
      setIsFarmIdModalVisible(false);
      setDisableBottomButtons(false);
    }
  }, [farmDetailsFarmIndex, formik?.values]);

  const handleRemoveFarm = useCallback(
    (index: number) => {
      const existingFarms = formik.values?.farmDetails || [];
      const existingLabour = formik.values?.labourDetails || [];
      const existingFFB = formik.values?.ffbDetails || [];

      if (index < 0 || index >= existingFarms.length) {
        console.warn('Invalid farm index:', index);
        return;
      }
      const farmID = existingFarms?.[index]?.farmID;
      const updatedValues = {
        ...formik.values,
        farmDetails: existingFarms?.filter(
          (item, i) => item?.farmID !== farmID,
        ),
        labourDetails: existingLabour?.filter(
          (item, i) => item?.farmID !== farmID,
        ),
        ffbDetails: existingFFB?.filter((item, i) => item?.farmID !== farmID),
      };

      const updateFormikValues = () => {
        formik.setValues(updatedValues);
        setFarmDetailsFarmIndex(0);
        setLabourFarmIndex(0);
        setFFBFarmIndex(0);
        showToast('success', 'Farm Deleted SuccessFully', '');
        if (isDataAvailableInStore) {
          dispatch(
            upsertTraceData({
              farmerId: participantDetails?.id?.toString(),
              data: updatedValues,
            }),
          );
        }
      };

      const farmToRemove = existingFarms[index];
      if (farmToRemove?.farmIDFromBE) {
        dispatch(
          deleteTraceFarmDetailsByID({
            data: {farmerDetailsId: farmToRemove.farmIDFromBE},
            async callBack(response: any) {
              updateFormikValues();
            },
            async errCallBack(error: any) {
              showToast('error', error, '');
              // Optionally show a toast/snackbar to inform user
            },
          }),
        );
      } else {
        updateFormikValues();
      }
    },
    [formik, isDataAvailableInStore, participantDetails, farmDetailsFarmIndex],
  );

  const askPermissionForDeletingFarm = useCallback(
    (index: number) => {
      Alert.alert(
        'Delete Farm?',
        'Deleting this farm will also remove all associated labour and FFB details. This action cannot be undone.',
        [
          {text: 'Cancel', style: 'cancel'},
          {
            text: 'Delete',
            style: 'destructive',
            onPress: () => {
              handleRemoveFarm(index);
            },
          },
        ],
        {cancelable: true},
      );
    },
    [handleRemoveFarm],
  );

  return (
    <View style={styles.flex_1}>
      <View style={styles.container}>
        <View style={styles.multipileFarmContainer}>
          <View style={styles.farmSelectionRow}>
            {formik?.values?.farmDetails?.map((item, index) => {
              const isActive = index === farmDetailsFarmIndex;
              return (
                <View
                  key={index?.toString()}
                  style={[
                    styles.farmTitleContainer,
                    !isActive && {borderBottomColor: COLORS.gray_17},
                  ]}>
                  <TouchableOpacity
                    onPress={() => {
                      onSelectingFarm(index);
                    }}>
                    <Text
                      style={[
                        FONTS.txtStyleFuturaMedium(
                          14,
                          isActive ? COLORS.primary : COLORS.gray_17,
                        ),
                      ]}>
                      Farm {index + 1}
                    </Text>
                  </TouchableOpacity>
                  {formik?.values?.farmDetails?.length > 1 && (
                    <TouchableOpacity
                      onPress={() => {
                        askPermissionForDeletingFarm(index);
                      }}>
                      <CloseRed />
                    </TouchableOpacity>
                  )}
                </View>
              );
            })}
          </View>
          {currentStep === 3 && formik?.values?.farmDetails?.length < 3 && (
            <TouchableOpacity
              onPress={() => {
                onPressAddAnotherFarm();
              }}
              style={styles.addAnotherFarmButton}>
              <Add />
              <Text style={[FONTS.txtStyleFuturaMedium(12, COLORS.primary)]}>
                Add Another Farm
              </Text>
            </TouchableOpacity>
          )}
        </View>
        <StepForm steps={steps} currentStep={currentStep} />
      </View>
      <KeyboardAwareScrollView
        style={styles.container_1}
        contentContainerStyle={styles.bodyContentContainer}
        extraScrollHeight={0}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}>
        {renderFarmDetails(currentStep)}
      </KeyboardAwareScrollView>
      {isFarmIdModalVisible && (
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text
              style={[
                FONTS.txtStyleFuturaMedium(12, COLORS.black),
                {
                  marginVertical: '5%',
                },
              ]}>
              Please select Collection Center to Generate Farm ID
            </Text>
            <CustomDropdown
              customContainer={{
                width: '100%',
              }}
              isRequired
              label="Collection Center Name"
              placeholder="Select Collection Center"
              data={Array.isArray(collectionCenters) ? collectionCenters : []}
              value={collectionCenterDetails?.selectedCollectionCenter ?? ''}
              labelField="collectionCenterName"
              valueField="collectionCenterName"
              onChange={item => {
                setCollectionCenterDetails({
                  collectionCenterID: item?.collectionCenterID,
                  selectedCollectionCenter: item?.collectionCenterName,
                });
              }}
            />
            <InputField
              containerStyle={{
                width: '100%',
              }}
              label="Collection Center ID"
              placeholder="Collection Center ID"
              placeholderTextColor={COLORS.gray_1}
              editable={false}
              value={collectionCenterDetails?.collectionCenterID ?? ''}
            />
            <Button
              label="Generate Farm ID"
              buttonStyle={{marginTop: '10%'}}
              onPress={() => {
                if (
                  collectionCenterDetails?.collectionCenterID == null &&
                  collectionCenterDetails?.selectedCollectionCenter == null
                ) {
                  showToast(
                    'error',
                    'Please Select Collection Center Name to generate Farm ID.',
                    '',
                  );
                  return;
                }
                getTraceFarmerDetailsById();
              }}
            />
          </View>
        </View>
      )}
    </View>
  );
};

export default TVFarmDetails;
