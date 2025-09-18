// core
import React, {useCallback} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';
import {styles} from './styles';

// types
import {FarmDetailsType, FormType} from '../types';

// utility

// svg icons
import Add from '../../../../../assets/svg/common/add_1.svg';

// custom components
import {FormikErrors, FormikProps} from 'formik';
import CustomDropdown from '../../../../../components/dropdown';
import InputField from '../../../../../components/inputField';
import IntimationText from '../../../../../components/intimationText';
import RadioButton from '../../../../../components/radioButton';
import {useAppSelector} from '../../../../../redux/hooks';
import {
  disableTraceInputFields,
  getNestedError,
  isObject,
} from '../../../../../utility/common';

interface OwnershipDetailsProps {
  farmDetailsFarmIndex: number;
  formik: FormikProps<FormType>;
  statusOfField: any;
  isCC?: boolean;
}

const OwnershipDetails: React.FC<OwnershipDetailsProps> = ({
  farmDetailsFarmIndex,
  formik,
  statusOfField,
  isCC = false,
}) => {
  const Options = [
    {id: '1', label: 'Yes'},
    {id: '2', label: 'No'},
  ];

  const role = useAppSelector(state => state?.common?.role);

  const dropDownOptions = useAppSelector(
    state => state?.common?.dropDownOptions,
  );
  // state

  const handleOwnerShipTextInputFields = useCallback(
    (landOwnerIndex: number, key: string, value: string) => {
      formik.setFieldValue(
        `farmDetails[${farmDetailsFarmIndex}].ownershipDetails.landOwnerDetails[${landOwnerIndex}][${key}]`,
        value,
      );
    },
    [farmDetailsFarmIndex],
  );

  const addLandOwnerName = useCallback(() => {
    const newLandOwner = {
      landOwnerName: '',
      landDivision: '',
    };

    const path = `farmDetails[${farmDetailsFarmIndex}].ownershipDetails.landOwnerDetails`;

    const existing =
      formik.values.farmDetails?.[farmDetailsFarmIndex]?.ownershipDetails
        ?.landOwnerDetails || [];

    formik.setFieldValue(path, [...existing, newLandOwner]);
  }, [farmDetailsFarmIndex, formik]);

  const onChangeTextInput = useCallback(
    (index: number, key: string, value: string) => {
      formik.setFieldValue(
        `farmDetails[${farmDetailsFarmIndex}].ownershipDetails[${key}]`,
        value,
      );
    },
    [farmDetailsFarmIndex],
  );
  console.log('formik.values.farmDetails', formik.values.farmDetails);

  const handleOnFocus = useCallback(
    (key: string) => {
      formik.setFieldTouched(
        `farmDetails[${farmDetailsFarmIndex}].ownershipDetails[${key}]`,
        true,
      );
    },
    [farmDetailsFarmIndex],
  );

  const handleBlur = useCallback(
    (key: string) => {
      formik.handleBlur(
        `farmDetails[${farmDetailsFarmIndex}].ownershipDetails[${key}]`,
      );
    },
    [farmDetailsFarmIndex],
  );

  // formik Values
  const farmDetailsValues = Array.isArray(formik.values.farmDetails)
    ? formik?.values?.farmDetails[farmDetailsFarmIndex]
    : undefined;

  const ownerShipValues = farmDetailsValues?.ownershipDetails;

  // formik touched
  const farmDetailsTouched = Array.isArray(formik.touched.farmDetails)
    ? formik?.touched?.farmDetails[farmDetailsFarmIndex]
    : undefined;

  const touchedOwnership = farmDetailsTouched?.ownershipDetails;

  // formikErrors
  const farmDetailsErrors = Array.isArray(formik.errors.farmDetails)
    ? formik?.errors?.farmDetails[farmDetailsFarmIndex]
    : undefined;

  const ownerShipErrors =
    isObject<FormikErrors<FarmDetailsType>>(farmDetailsErrors) &&
    'ownershipDetails' in farmDetailsErrors
      ? farmDetailsErrors?.ownershipDetails
      : undefined;
  const findFieldStatusForFarmerDetails = (data: any, farmID: any) => {
    let disabled = false;
    if (isCC) {
      return true;
    }
    if (data?.farmData?.length > 0) {
      const findFarm = data?.farmData?.find(
        (item: any) => item?.farmData?.id == farmID,
      );
      if (
        !disableTraceInputFields(role) &&
        findFarm &&
        findFarm?.farmOwnershipCompletionPercentage === 100
      ) {
        disabled = true;
      }
    }

    return disabled;
  };
  return (
    <View style={styles.flex_1}>
      <Text style={styles.formTitle}>Ownership Details</Text>

      <View>
        <Text style={styles.labelStyle}>
          Does this farmer Claims the ownership?
        </Text>
        <RadioButton
          isDisabled={findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )}
          data={Options}
          value={ownerShipValues?.isFarmerClaimTheOwnership ?? ''}
          onChangeValue={(item: any) => {
            handleOnFocus('isFarmerClaimTheOwnership');
            onChangeTextInput(
              farmDetailsFarmIndex,
              'isFarmerClaimTheOwnership',
              item?.id,
            );
          }}
          style={styles.radioBtn}
        />
      </View>
      <IntimationText
        message={
          touchedOwnership?.isFarmerClaimTheOwnership &&
          ownerShipErrors?.isFarmerClaimTheOwnership
            ? ownerShipErrors?.isFarmerClaimTheOwnership
            : ''
        }
        type={'error'}
      />
      {ownerShipValues?.isFarmerClaimTheOwnership === '1' && (
        <>
          <View style={{marginTop: 10}}>
            <CustomDropdown
              disable={findFieldStatusForFarmerDetails(
                statusOfField?.farmDetails,
                formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
              )}
              label="Type Of Ownership"
              placeholder="Select Type Of Ownership"
              data={
                Array.isArray(dropDownOptions?.type_of_ownership)
                  ? dropDownOptions?.type_of_ownership
                  : []
              }
              labelField="name"
              valueField="beValue"
              value={ownerShipValues?.typeOfOwnership ?? ''}
              onFocus={() => {
                handleOnFocus('typeOfOwnership');
              }}
              onBlur={() => {
                handleBlur('typeOfOwnership');
              }}
              onChange={item => {
                onChangeTextInput(
                  farmDetailsFarmIndex,
                  'typeOfOwnership',
                  item?.beValue,
                );
              }}
            />
            <IntimationText
              message={
                touchedOwnership?.typeOfOwnership &&
                ownerShipErrors?.typeOfOwnership
                  ? ownerShipErrors?.typeOfOwnership
                  : ''
              }
              type={'error'}
            />
          </View>

          <View>
            <Text style={styles.labelStyle}>
              Does the farm have clear proof of land ownership?
              <Text style={styles.required}>*</Text>
            </Text>
            <RadioButton
              isDisabled={findFieldStatusForFarmerDetails(
                statusOfField?.farmDetails,
                formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
              )}
              data={Options}
              value={ownerShipValues?.doesFarmerHaveClearProofOfOwnership ?? ''}
              onChangeValue={(item: any) => {
                handleOnFocus('doesFarmerHaveClearProofOfOwnership');
                onChangeTextInput(
                  farmDetailsFarmIndex,
                  'doesFarmerHaveClearProofOfOwnership',
                  item?.id,
                );
              }}
              style={styles.radioBtn}
            />
          </View>
          <IntimationText
            message={
              touchedOwnership?.doesFarmerHaveClearProofOfOwnership &&
              ownerShipErrors?.doesFarmerHaveClearProofOfOwnership
                ? ownerShipErrors?.doesFarmerHaveClearProofOfOwnership
                : ''
            }
            type={'error'}
          />
          <View>
            {ownerShipValues?.doesFarmerHaveClearProofOfOwnership === '1' &&
              ownerShipValues?.landOwnerDetails?.map((landOwner, index) => {
                const landOwnerError =
                  getNestedError<string>(ownerShipErrors, [
                    'landOwnerDetails',
                    index,
                    'landOwnerName',
                  ]) ?? '';

                const landDivisionError =
                  getNestedError<string>(ownerShipErrors, [
                    'landDivision',
                    index,
                    'landDivision',
                  ]) ?? '';

                return (
                  <View key={index?.toString()}>
                    <View>
                      <InputField
                        editable={
                          !findFieldStatusForFarmerDetails(
                            statusOfField?.farmDetails,
                            formik?.values?.farmDetails[farmDetailsFarmIndex]
                              ?.farmIDFromBE,
                          )
                        }
                        label={`Owner Name ${index + 1}`}
                        placeholder={'Enter Owner Name'}
                        placeholderTextColor={COLORS.gray_1}
                        onChange={value =>
                          handleOwnerShipTextInputFields(
                            index,
                            'landOwnerName',
                            value,
                          )
                        }
                        value={
                          ownerShipValues?.landOwnerDetails[index]
                            .landOwnerName ?? ''
                        }
                        onFocus={() => {
                          const key = 'landOwnerName';
                          formik.setFieldTouched(
                            `farmDetails[${farmDetailsFarmIndex}].ownershipDetails.landOwnerDetails[${index}][${key}]`,
                            true,
                          );
                        }}
                        onBlur={() => {
                          const key = 'landOwnerName';
                          formik.handleBlur(
                            `farmDetails[${farmDetailsFarmIndex}].ownershipDetails.landOwnerDetails[${index}][${key}]`,
                          );
                        }}
                      />
                      <IntimationText
                        message={
                          Array.isArray(touchedOwnership?.landOwnerDetails) &&
                          touchedOwnership?.landOwnerDetails[index]
                            ?.landOwnerName &&
                          landOwnerError
                            ? landOwnerError
                            : ''
                        }
                        type={'error'}
                      />
                    </View>
                    <View>
                      <InputField
                        editable={
                          !findFieldStatusForFarmerDetails(
                            statusOfField?.farmDetails,
                            formik?.values?.farmDetails[farmDetailsFarmIndex]
                              ?.farmIDFromBE,
                          )
                        }
                        label={'Land Division'}
                        placeholder={'Enter Land Division'}
                        placeholderTextColor={COLORS.gray_1}
                        value={
                          ownerShipValues?.landOwnerDetails[index]
                            .landDivision ?? ''
                        }
                        onChange={value =>
                          handleOwnerShipTextInputFields(
                            index,
                            'landDivision',
                            value,
                          )
                        }
                        onFocus={() => {
                          const key = 'landDivision';
                          formik.setFieldTouched(
                            `farmDetails[${farmDetailsFarmIndex}].ownershipDetails.landOwnerDetails[${index}][${key}]`,
                            true,
                          );
                        }}
                        onBlur={() => {
                          const key = 'landDivision';
                          formik.handleBlur(
                            `farmDetails[${farmDetailsFarmIndex}].ownershipDetails.landOwnerDetails[${index}][${key}]`,
                          );
                        }}
                      />
                      <IntimationText
                        message={
                          Array.isArray(touchedOwnership?.landOwnerDetails) &&
                          touchedOwnership?.landOwnerDetails[index]
                            ?.landDivision &&
                          landDivisionError
                            ? landDivisionError
                            : ''
                        }
                        type={'error'}
                      />
                    </View>
                  </View>
                );
              })}
          </View>
          {!findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          ) && (
            <>
              {ownerShipValues?.doesFarmerHaveClearProofOfOwnership === '1' &&
                ownerShipValues?.typeOfOwnership === 'group_ownership' && (
                  <View style={styles.addBtnContainer}>
                    <TouchableOpacity
                      activeOpacity={0.5}
                      style={styles.addBtn}
                      onPress={() => addLandOwnerName()}>
                      <Add />
                      <Text
                        style={FONTS.txtStyleFuturaMedium(16, COLORS.primary)}>
                        Add Owner
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
            </>
          )}
        </>
      )}
    </View>
  );
};

export default OwnershipDetails;
