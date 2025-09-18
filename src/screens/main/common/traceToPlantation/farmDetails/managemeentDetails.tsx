// core
import React, {useCallback} from 'react';
import {Text, View} from 'react-native';

// styles and themes
import {COLORS} from '../../../../../themes';
import {styles} from './styles';

// types
import {FarmDetailsType, FormType} from '../types';

// utility

// custom components
import {FormikErrors, FormikProps} from 'formik';
import CustomDropdown from '../../../../../components/dropdown';
import InputField from '../../../../../components/inputField';
import IntimationText from '../../../../../components/intimationText';
import {useAppSelector} from '../../../../../redux/hooks';
import {disableTraceInputFields, isObject} from '../../../../../utility/common';

interface ManagementDetailsProps {
  farmDetailsFarmIndex: number;
  formik: FormikProps<FormType>;
  statusOfField: any;
  isCC?: boolean;
}

const ManagementDetails: React.FC<ManagementDetailsProps> = ({
  farmDetailsFarmIndex,
  formik,
  statusOfField,
  isCC = false,
}) => {
  const role = useAppSelector(state => state?.common?.role);

  const dropDownOptions = useAppSelector(
    state => state?.common?.dropDownOptions,
  );

  const onChangeTextInput = useCallback(
    (index: number, key: string, value: string) => {
      formik.setFieldValue(
        `farmDetails[${farmDetailsFarmIndex}].managementDetails[${key}]`,
        value,
      );
    },
    [farmDetailsFarmIndex],
  );

  const handleOnFocus = useCallback(
    (key: string) => {
      formik.setFieldTouched(
        `farmDetails[${farmDetailsFarmIndex}].managementDetails[${key}]`,
        true,
      );
    },
    [farmDetailsFarmIndex],
  );

  const handleBlur = useCallback(
    (key: string) => {
      formik.handleBlur(
        `farmDetails[${farmDetailsFarmIndex}].managementDetails[${key}]`,
      );
    },
    [farmDetailsFarmIndex],
  );

  // formik Values
  const farmDetailsValues = Array.isArray(formik.values.farmDetails)
    ? formik?.values?.farmDetails[farmDetailsFarmIndex]
    : undefined;

  const managementValues = farmDetailsValues?.managementDetails;

  // formik touched
  const farmDetailsTouched = Array.isArray(formik.touched.farmDetails)
    ? formik?.touched?.farmDetails[farmDetailsFarmIndex]
    : undefined;

  const touchedManagement = farmDetailsTouched?.managementDetails;

  // formikErrors
  const farmDetailsErrors = Array.isArray(formik.errors.farmDetails)
    ? formik?.errors?.farmDetails[farmDetailsFarmIndex]
    : undefined;

  const managementErrors =
    isObject<FormikErrors<FarmDetailsType>>(farmDetailsErrors) &&
    'managementDetails' in farmDetailsErrors
      ? farmDetailsErrors?.managementDetails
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
        findFarm?.farmManagementCompletionPercentage === 100
      ) {
        disabled = true;
      }
    }

    return disabled;
  };

  return (
    <View style={styles.flex_1}>
      <Text style={styles.formTitle}>Management Details</Text>
      <CustomDropdown
        disable={findFieldStatusForFarmerDetails(
          statusOfField?.farmDetails,
          formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
        )}
        label="Type Of Farm Management"
        isRequired
        placeholder="Select Type Of Farm Management"
        data={
          Array.isArray(dropDownOptions?.type_of_farm)
            ? dropDownOptions?.type_of_farm
            : []
        }
        labelField="name"
        valueField="beValue"
        value={managementValues?.typeofFarmManagement ?? ''}
        onFocus={() => {
          handleOnFocus('typeofFarmManagement');
        }}
        onBlur={() => {
          handleBlur('typeofFarmManagement');
        }}
        onChange={item => {
          onChangeTextInput(
            farmDetailsFarmIndex,
            'typeofFarmManagement',
            item?.beValue,
          );
        }}
      />
      <IntimationText
        message={
          touchedManagement?.typeofFarmManagement &&
          managementErrors?.typeofFarmManagement
            ? managementErrors?.typeofFarmManagement
            : ''
        }
        type={'error'}
      />
      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="Manager Name"
        placeholder="Manager Name"
        placeholderTextColor={COLORS.gray_1}
        value={managementValues?.managerName ?? ''}
        onChange={value => {
          const sanitizedValue = value?.replace(/[^a-zA-Z\s]/g, '');
          onChangeTextInput(
            farmDetailsFarmIndex,
            'managerName',
            sanitizedValue,
          );
        }}
        onFocus={() => {
          handleOnFocus('managerName');
        }}
        onBlur={() => {
          handleBlur('managerName');
        }}
      />
      <IntimationText
        message={
          touchedManagement?.managerName && managementErrors?.managerName
            ? managementErrors?.managerName
            : ''
        }
        type={'error'}
      />
      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="Manager’s Contact Number"
        placeholder="Manager’s Contact Number"
        placeholderTextColor={COLORS.gray_1}
        value={managementValues?.managerContactNumber ?? ''}
        keyboardType="phone-pad"
        maxLength={11}
        onChange={value => {
          if (/\d/.test(value) || value === '') {
            onChangeTextInput(
              farmDetailsFarmIndex,
              'managerContactNumber',
              value,
            );
          }
        }}
        onFocus={() => {
          handleOnFocus('managerContactNumber');
        }}
        onBlur={() => {
          handleBlur('managerContactNumber');
        }}
      />
      <IntimationText
        message={
          touchedManagement?.managerContactNumber &&
          managementErrors?.managerContactNumber
            ? managementErrors?.managerContactNumber
            : ''
        }
        type={'error'}
      />

      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="Trustee Name"
        placeholder="Trustee Name"
        placeholderTextColor={COLORS.gray_1}
        value={managementValues?.trusteeName ?? ''}
        onChange={value => {
          onChangeTextInput(farmDetailsFarmIndex, 'trusteeName', value);
        }}
        onFocus={() => {
          handleOnFocus('trusteeName');
        }}
        onBlur={() => {
          handleBlur('trusteeName');
        }}
      />
      <IntimationText
        message={
          touchedManagement?.trusteeName && managementErrors?.trusteeName
            ? managementErrors?.trusteeName
            : ''
        }
        type={'error'}
      />

      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="Trustee’s Contact Number"
        placeholder="Trustee’s Contact Number"
        placeholderTextColor={COLORS.gray_1}
        value={managementValues?.trusteeContactNumber ?? ''}
        keyboardType="phone-pad"
        maxLength={11}
        onChange={value => {
          if (/\d/.test(value) || value === '') {
            onChangeTextInput(
              farmDetailsFarmIndex,
              'trusteeContactNumber',
              value,
            );
          }
        }}
        onFocus={() => {
          handleOnFocus('trusteeContactNumber');
        }}
        onBlur={() => {
          handleBlur('trusteeContactNumber');
        }}
      />
      <IntimationText
        message={
          touchedManagement?.trusteeContactNumber &&
          managementErrors?.trusteeContactNumber
            ? managementErrors?.trusteeContactNumber
            : ''
        }
        type={'error'}
      />
    </View>
  );
};

export default ManagementDetails;
