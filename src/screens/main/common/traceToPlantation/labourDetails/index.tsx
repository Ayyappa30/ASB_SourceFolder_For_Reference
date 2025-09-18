// core
import React, {useCallback, useEffect, useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';
import {styles} from './styles';

// types
import {FormType} from '../types';

// utility

// svg icons
import Add from '../../../../../assets/svg/common/add_1.svg';

// custom components
import {FormikProps} from 'formik';
import {moderateScale} from 'react-native-size-matters';
import DeleteSvg from '../../../../../assets/svg/survey/delete.svg';
import Button from '../../../../../components/button';
import CustomDropdown from '../../../../../components/dropdown';
import InputField from '../../../../../components/inputField';
import IntimationText from '../../../../../components/intimationText';
import {useAppSelector} from '../../../../../redux/hooks';
import {
  disableTraceInputFields,
  getNestedError,
} from '../../../../../utility/common';
interface LabourDetailsProps {
  labourFarmIndex: number;
  setLabourFarmIndex: React.Dispatch<React.SetStateAction<number>>;
  formik: FormikProps<FormType>;
  setFarmDetailsCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  setFarmDetailsFarmIndex: React.Dispatch<React.SetStateAction<number>>;
  setTabIndex: React.Dispatch<React.SetStateAction<number>>;
  setDisableBottomButtons: React.Dispatch<React.SetStateAction<boolean>>;
  statusOfField: any;
  isCC?: boolean;
}

const TVLabourDetails: React.FC<LabourDetailsProps> = ({
  labourFarmIndex,
  setLabourFarmIndex,
  formik,
  setFarmDetailsCurrentStep,
  setFarmDetailsFarmIndex,
  setTabIndex,
  setDisableBottomButtons,
  statusOfField,
  isCC = false,
}) => {
  const role = useAppSelector(state => state?.common?.role);

  // state

  const [isFarmIdModalVisible, setIsFarmIdModalVisible] = useState(false);

  const dropDownOptions = useAppSelector(
    state => state?.common?.dropDownOptions,
  );

  const addLabour = useCallback(() => {
    const newLabour = {
      labourName: '',
      gender: '',
      countryOfOrigin: '',
      typeOfWork: '',
      typeOfLabour: '',
      statusOfWorkPermitAvailability: '',
    };

    const path = `labourDetails[${labourFarmIndex}].labourDetails`;
    const existing =
      formik.values.labourDetails?.[labourFarmIndex]?.labourDetails || [];

    formik.setFieldValue(path, [...existing, newLabour]);
  }, [labourFarmIndex, formik]);

  const onChangeTextInput = useCallback(
    (index: number, key: string, value: string) => {
      formik.setFieldValue(`labourDetails[${labourFarmIndex}].${key}`, value);
    },
    [labourFarmIndex],
  );
  const handleBlur = useCallback(
    (key: string) => {
      formik.handleBlur(`labourDetails[${labourFarmIndex}].${key}`);
    },
    [labourFarmIndex],
  );
  const handleOnFocus = useCallback(
    (key: string) => {
      formik.setFieldTouched(`labourDetails[${labourFarmIndex}].${key}`, true);
    },
    [labourFarmIndex],
  );

  const onSelectingFarm = useCallback(
    (index: number) => {
      if (labourFarmIndex !== index) {
        setLabourFarmIndex(index);
      }
    },
    [labourFarmIndex],
  );

  const labourValues = formik.values.labourDetails?.[labourFarmIndex];
  const labourErrors =
    Array.isArray(formik.errors.labourDetails) &&
    typeof formik.errors.labourDetails[labourFarmIndex] === 'object'
      ? formik.errors.labourDetails[labourFarmIndex]
      : undefined;

  const labourTouched =
    Array.isArray(formik.touched.labourDetails) &&
    typeof formik.touched.labourDetails[labourFarmIndex] === 'object'
      ? formik.touched.labourDetails[labourFarmIndex]
      : undefined;

  const handleLaboursInputFields = useCallback(
    (labourIndex: number, key: string, value: string) => {
      formik.setFieldValue(
        `labourDetails[${labourFarmIndex}].labourDetails[${labourIndex}].${key}`,
        value,
      );
    },
    [labourFarmIndex],
  );
  const handleLaboursInputFocus = useCallback(
    (labourIndex: number, key: string) => {
      formik.setFieldTouched(
        `labourDetails[${labourFarmIndex}].labourDetails[${labourIndex}].${key}`,
        true,
      );
    },
    [labourFarmIndex],
  );

  const handleLaboursInputBlur = useCallback(
    (labourIndex: number, key: string) => {
      formik.handleBlur(
        `labourDetails[${labourFarmIndex}].labourDetails[${labourIndex}].${key}`,
      );
    },
    [labourFarmIndex],
  );

  useEffect(() => {
    if (!formik.values.farmDetails[labourFarmIndex]?.farmID) {
      setIsFarmIdModalVisible(true);
      setDisableBottomButtons(true);
    } else {
      setIsFarmIdModalVisible(false);
      setDisableBottomButtons(false);
    }
  }, [labourFarmIndex, formik?.values?.farmDetails]);

  const navigateToFarmDetails = useCallback(() => {
    setFarmDetailsCurrentStep(0);
    setFarmDetailsFarmIndex(labourFarmIndex);
    setTabIndex(1);
  }, [labourFarmIndex]);

  const findFieldStatusForFarmerDetails = (data: any, farmID: any) => {
    let disabled = false;
    if (isCC) {
      return true;
    }
    if (data?.labourData?.length > 0) {
      const findFarm = data?.labourData?.find(
        (item: any) => item?.farmData?.id == farmID,
      );

      if (
        !disableTraceInputFields(role) &&
        findFarm &&
        findFarm?.percentage === 100
      ) {
        disabled = true;
      }
    }

    return disabled;
  };
  const handleRemoveLabour = useCallback(
    (index: number) => {
      const path = `labourDetails[${labourFarmIndex}].labourDetails`;
      const existing =
        formik.values.labourDetails?.[labourFarmIndex]?.labourDetails || [];

      if (existing.length > 1) {
        formik.setFieldValue(
          path,
          existing.filter((_, i) => i !== index),
        );
      }
    },
    [labourFarmIndex, formik],
  );

  return (
    <View style={styles.flex_1}>
      <View style={styles.multipileFarmContainer}>
        <View style={styles.farmSelectionRow}>
          {formik?.values?.labourDetails?.map((item, index) => {
            const isActive = index === labourFarmIndex;
            return (
              <TouchableOpacity
                onPress={() => {
                  onSelectingFarm(index);
                }}
                key={index?.toString()}
                style={[
                  styles.farmTitleContainer,
                  !isActive && {borderBottomColor: COLORS.gray_17},
                ]}>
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
            );
          })}
        </View>
      </View>
      <KeyboardAwareScrollView
        style={styles.container}
        contentContainerStyle={styles.bodyContentContainer}
        extraScrollHeight={0}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}>
        <InputField
          label="Farm ID"
          placeholder="Farm ID"
          placeholderTextColor={COLORS.gray_1}
          value={labourValues?.farmID ?? ''}
          editable={false}
        />
        <CustomDropdown
          disable={findFieldStatusForFarmerDetails(
            statusOfField?.labourDetails,
            formik?.values?.labourDetails[labourFarmIndex]?.farmIDFromBE,
          )}
          label="Is Labour used on the Plot"
          isRequired
          placeholder="Select"
          labelField="name"
          valueField="beValue"
          data={dropDownOptions?.is_labour_used_on_the_plot ?? []}
          value={labourValues?.isLabourUsedOnthePlot ?? ''}
          onChange={item => {
            onChangeTextInput(
              labourFarmIndex,
              'isLabourUsedOnthePlot',
              item?.beValue,
            );
            if (item?.beValue === 'no') {
              const path = `labourDetails[${labourFarmIndex}].labourDetails`;
              formik.setFieldValue(path, []);
            } else {
              const newLabour = {
                labourName: '',
                gender: '',
                countryOfOrigin: '',
                typeOfWork: '',
                typeOfLabour: '',
                statusOfWorkPermitAvailability: '',
              };
              const path = `labourDetails[${labourFarmIndex}].labourDetails`;
              formik.setFieldValue(path, [newLabour]);
            }
          }}
          onFocus={() => {
            handleOnFocus('isLabourUsedOnthePlot');
          }}
          onBlur={() => {
            handleBlur('isLabourUsedOnthePlot');
          }}
        />
        <IntimationText
          message={
            labourTouched?.isLabourUsedOnthePlot &&
            labourErrors?.isLabourUsedOnthePlot
              ? labourErrors?.isLabourUsedOnthePlot
              : ''
          }
          type={'error'}
        />
        {labourValues?.isLabourUsedOnthePlot === 'yes' && (
          <>
            {labourValues?.labourDetails?.map((data, index) => {
              const labourNameError =
                getNestedError<string>(labourErrors, [
                  'labourDetails',
                  index,
                  'labourName',
                ]) ?? '';

              const labourGenderError =
                getNestedError<string>(labourErrors, [
                  'labourDetails',
                  index,
                  'gender',
                ]) ?? '';

              const countryOfOriginError =
                getNestedError<string>(labourErrors, [
                  'labourDetails',
                  index,
                  'countryOfOrigin',
                ]) ?? '';

              const typeOfWorkError =
                getNestedError<string>(labourErrors, [
                  'labourDetails',
                  index,
                  'typeOfWork',
                ]) ?? '';
              const workPermitStatusError =
                getNestedError<string>(labourErrors, [
                  'labourDetails',
                  index,
                  'statusOfWorkPermitAvailability',
                ]) ?? '';

              const typeOfLabourError =
                getNestedError<string>(labourErrors, [
                  'labourDetails',
                  index,
                  'typeOfLabour',
                ]) ?? '';

              return (
                <View
                  style={{
                    marginTop: moderateScale(10),
                  }}
                  key={index?.toString()}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}>
                    <Text style={styles.formTitle}>{`Labour No: ${
                      index + 1
                    }`}</Text>
                    {labourValues?.labourDetails?.length > 1 && (
                      <TouchableOpacity
                        onPress={() => {
                          handleRemoveLabour(index);
                        }}
                        style={{
                          padding: moderateScale(5),
                        }}>
                        <DeleteSvg />
                      </TouchableOpacity>
                    )}
                  </View>
                  <InputField
                    editable={
                      !findFieldStatusForFarmerDetails(
                        statusOfField?.labourDetails,
                        formik?.values?.labourDetails[labourFarmIndex]
                          ?.farmIDFromBE,
                      )
                    }
                    isRequired
                    label="Labour Name"
                    placeholder="Labour Name"
                    placeholderTextColor={COLORS.gray_1}
                    value={data?.labourName ?? ''}
                    onChange={value =>
                      handleLaboursInputFields(index, 'labourName', value)
                    }
                    onFocus={() => {
                      handleLaboursInputFocus(index, 'labourName');
                    }}
                    onBlur={() => {
                      handleLaboursInputBlur(index, 'labourName');
                    }}
                  />
                  <IntimationText
                    message={
                      Array.isArray(labourTouched?.labourDetails) &&
                      labourTouched?.labourDetails[index]?.labourName &&
                      labourNameError
                        ? labourNameError
                        : ''
                    }
                    type={'error'}
                  />

                  <CustomDropdown
                    disable={findFieldStatusForFarmerDetails(
                      statusOfField?.labourDetails,
                      formik?.values?.labourDetails[labourFarmIndex]
                        ?.farmIDFromBE,
                    )}
                    isRequired
                    labelField="name"
                    valueField="beValue"
                    label="Gender"
                    placeholder="Select Gender"
                    data={dropDownOptions?.gender ?? []}
                    value={data?.gender ?? ''}
                    onChange={item =>
                      handleLaboursInputFields(index, 'gender', item?.beValue)
                    }
                    onFocus={() => {
                      handleLaboursInputFocus(index, 'gender');
                    }}
                    onBlur={() => {
                      handleLaboursInputBlur(index, 'gender');
                    }}
                  />
                  <IntimationText
                    message={
                      Array.isArray(labourTouched?.labourDetails) &&
                      labourTouched?.labourDetails[index]?.gender &&
                      labourGenderError
                        ? labourGenderError
                        : ''
                    }
                    type={'error'}
                  />
                  <CustomDropdown
                    disable={findFieldStatusForFarmerDetails(
                      statusOfField?.labourDetails,
                      formik?.values?.labourDetails[labourFarmIndex]
                        ?.farmIDFromBE,
                    )}
                    isRequired
                    labelField="name"
                    valueField="beValue"
                    label="Country Of Origin"
                    placeholder="Select Country Of Origin"
                    data={dropDownOptions?.country_of_origin ?? []}
                    value={data?.countryOfOrigin ?? ''}
                    onChange={item =>
                      handleLaboursInputFields(
                        index,
                        'countryOfOrigin',
                        item?.beValue,
                      )
                    }
                    onFocus={() => {
                      handleLaboursInputFocus(index, 'countryOfOrigin');
                    }}
                    onBlur={() => {
                      handleLaboursInputBlur(index, 'countryOfOrigin');
                    }}
                  />
                  <IntimationText
                    message={
                      Array.isArray(labourTouched?.labourDetails) &&
                      labourTouched?.labourDetails[index]?.countryOfOrigin &&
                      countryOfOriginError
                        ? countryOfOriginError
                        : ''
                    }
                    type={'error'}
                  />

                  <InputField
                    editable={
                      !findFieldStatusForFarmerDetails(
                        statusOfField?.labourDetails,
                        formik?.values?.labourDetails[labourFarmIndex]
                          ?.farmIDFromBE,
                      )
                    }
                    isRequired
                    label="Type Of Work"
                    placeholder="Type Of Work"
                    placeholderTextColor={COLORS.gray_1}
                    value={data?.typeOfWork ?? ''}
                    onChange={value =>
                      handleLaboursInputFields(index, 'typeOfWork', value)
                    }
                    onFocus={() => {
                      handleLaboursInputFocus(index, 'typeOfWork');
                    }}
                    onBlur={() => {
                      handleLaboursInputBlur(index, 'typeOfWork');
                    }}
                  />
                  <IntimationText
                    message={
                      Array.isArray(labourTouched?.labourDetails) &&
                      labourTouched?.labourDetails[index]?.typeOfWork &&
                      typeOfWorkError
                        ? typeOfWorkError
                        : ''
                    }
                    type={'error'}
                  />

                  <CustomDropdown
                    disable={findFieldStatusForFarmerDetails(
                      statusOfField?.labourDetails,
                      formik?.values?.labourDetails[labourFarmIndex]
                        ?.farmIDFromBE,
                    )}
                    labelField="name"
                    valueField="beValue"
                    isRequired
                    label="Type Of Labour"
                    placeholder="Select Type Of Labour"
                    data={dropDownOptions?.types_of_labour ?? []}
                    value={data?.typeOfLabour ?? ''}
                    onChange={item =>
                      handleLaboursInputFields(
                        index,
                        'typeOfLabour',
                        item?.beValue,
                      )
                    }
                    onFocus={() => {
                      handleLaboursInputFocus(index, 'typeOfLabour');
                    }}
                    onBlur={() => {
                      handleLaboursInputBlur(index, 'typeOfLabour');
                    }}
                  />
                  <IntimationText
                    message={
                      Array.isArray(labourTouched?.labourDetails) &&
                      labourTouched?.labourDetails[index]?.typeOfLabour &&
                      typeOfLabourError
                        ? typeOfLabourError
                        : ''
                    }
                    type={'error'}
                  />

                  <CustomDropdown
                    disable={findFieldStatusForFarmerDetails(
                      statusOfField?.labourDetails,
                      formik?.values?.labourDetails[labourFarmIndex]
                        ?.farmIDFromBE,
                    )}
                    isRequired
                    labelField="name"
                    valueField="beValue"
                    label="Status Of Work Permit Availability"
                    placeholder="Select Status Of Work Permit Availability"
                    data={dropDownOptions?.work_permit_status ?? []}
                    value={data?.statusOfWorkPermitAvailability ?? ''}
                    onChange={item =>
                      handleLaboursInputFields(
                        index,
                        'statusOfWorkPermitAvailability',
                        item?.beValue,
                      )
                    }
                    onFocus={() => {
                      handleLaboursInputFocus(
                        index,
                        'statusOfWorkPermitAvailability',
                      );
                    }}
                    onBlur={() => {
                      handleLaboursInputBlur(
                        index,
                        'statusOfWorkPermitAvailability',
                      );
                    }}
                  />
                  <IntimationText
                    message={
                      Array.isArray(labourTouched?.labourDetails) &&
                      labourTouched?.labourDetails[index]
                        ?.statusOfWorkPermitAvailability &&
                      workPermitStatusError
                        ? workPermitStatusError
                        : ''
                    }
                    type={'error'}
                  />
                </View>
              );
            })}
          </>
        )}

        {!findFieldStatusForFarmerDetails(
          statusOfField?.labourDetails,
          formik?.values?.labourDetails[labourFarmIndex]?.farmIDFromBE,
        ) && (
          <View style={styles.addBtnContainer}>
            <TouchableOpacity
              activeOpacity={0.5}
              style={styles.addBtn}
              onPress={() => addLabour()}>
              <Add />
              <Text style={FONTS.txtStyleFuturaMedium(16, COLORS.primary)}>
                Add Labour
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAwareScrollView>
      {isFarmIdModalVisible && (
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text
              style={[
                FONTS.txtStyleFuturaMedium(14, COLORS.black),
                {
                  marginVertical: '2%',
                  lineHeight: 20,
                },
              ]}>
              Please select a Collection Center to Generate Farm ID from Farm
              Details.
            </Text>
            <Button
              label="Navigate to Farm Details"
              buttonStyle={{marginTop: '10%'}}
              onPress={() => {
                navigateToFarmDetails();
              }}
            />
          </View>
        </View>
      )}
    </View>
  );
};

export default TVLabourDetails;
