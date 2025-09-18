// core
import React from 'react';
import {Text, View} from 'react-native';

// styles and themes
import {COLORS} from '../../../../../themes';
import {styles} from './styles';

// utility

// types
import {FormType} from '../types';

// custom components
import {FormikProps} from 'formik';
import CustomDropdown from '../../../../../components/dropdown';
import InputField from '../../../../../components/inputField';
import IntimationText from '../../../../../components/intimationText';
import {useAppSelector} from '../../../../../redux/hooks';
import {disableTraceInputFields} from '../../../../../utility/common';

interface PersonalDetailsProps {
  formik: FormikProps<FormType>;
  participantDetails: any;
  statusOfField: any;
  isCC?: boolean;
}

const PersonalDetails: React.FC<PersonalDetailsProps> = ({
  formik,
  participantDetails,
  statusOfField,
  isCC = false,
}) => {
  const {values} = formik;

  const {contactName} = values.farmerDetails?.personalDetails || {};
  const role = useAppSelector(state => state?.common?.role);

  const findFieldStatusForFarmerDetails = (data: any) => {
    let disabled = false;
    if (isCC) {
      return true;
    }
    if (
      !disableTraceInputFields(role) &&
      data?.farmerDetails?.personalDetailsCompletionRate == 100
    ) {
      disabled = true;
    }
    return disabled;
  };
  return (
    <View style={styles.flex_1}>
      <Text style={styles.formTitle}>Farmer Details</Text>
      <InputField
        label="Farmer ID"
        placeholder="Farmer ID"
        placeholderTextColor={COLORS.gray_1}
        value={participantDetails?.farmerID?.toString() ?? ''}
        editable={false}
      />

      <InputField
        label="Farmer Name"
        placeholder="Enter Farmer Name"
        placeholderTextColor={COLORS.gray_1}
        value={participantDetails?.participantName ?? ''}
        editable={false}
        onFocus={() => {
          formik.setFieldTouched(
            'farmerDetails.personalDetails.farmerName',
            true,
          );
        }}
        onBlur={() => {
          formik.handleBlur('farmerDetails.personalDetails.farmerName');
        }}
        onChange={value => {
          formik.setFieldValue(
            'farmerDetails.personalDetails.farmerName',
            value,
          );
        }}
      />

      <InputField
        editable={false}
        label="IC Number"
        placeholder="Enter IC Number"
        isRequired
        placeholderTextColor={COLORS.gray_1}
        value={participantDetails?.participantICNumber ?? ''}
        onFocus={() => {
          formik.setFieldTouched(
            'farmerDetails.personalDetails.nationalIdentificationNumber',
            true,
          );
        }}
        onBlur={() => {
          formik.handleBlur(
            'farmerDetails.personalDetails.nationalIdentificationNumber',
          );
        }}
        onChange={value => {
          formik.setFieldValue(
            'farmerDetails.personalDetails.nationalIdentificationNumber',
            value,
          );
        }}
      />
      {/* <IntimationText
        message={
          formik?.touched?.farmerDetails?.personalDetails
            ?.nationalIdentificationNumber &&
          formik?.errors?.farmerDetails?.personalDetails
            ?.nationalIdentificationNumber
            ? formik?.errors?.farmerDetails?.personalDetails
                ?.nationalIdentificationNumber
            : ''
        }
        type={'error'}
      /> */}

      <CustomDropdown
        label="Gender"
        placeholder="Select Gender"
        data={[]}
        value={participantDetails?.gender ?? ''}
        disable
      />

      <CustomDropdown
        label="Contact Number"
        placeholder="contact Number"
        data={[]}
        value={participantDetails?.participantMobileNumber ?? ''}
        disable
      />
      {/* <IntimationText
        message={
          formik?.touched?.farmerDetails?.personalDetails?.contactNumber &&
          formik?.errors?.farmerDetails?.personalDetails?.contactNumber
            ? formik?.errors?.farmerDetails?.personalDetails?.contactNumber
            : ''
        }
        type={'error'}
      /> */}
      <InputField
        editable={!findFieldStatusForFarmerDetails(statusOfField)}
        label="Contact Name"
        placeholder="Contact Name"
        placeholderTextColor={COLORS.gray_1}
        value={contactName ?? ''}
        onFocus={() => {
          formik.setFieldTouched(
            'farmerDetails.personalDetails.contactName',
            true,
          );
        }}
        onBlur={() => {
          formik.handleBlur('farmerDetails.personalDetails.contactName');
        }}
        onChange={value => {
          const sanitizedValue = value?.replace(/[^a-zA-Z\s]/g, '');
          formik.setFieldValue(
            'farmerDetails.personalDetails.contactName',
            sanitizedValue,
          );
        }}
      />
      <IntimationText
        message={
          formik?.touched?.farmerDetails?.personalDetails?.contactName &&
          formik?.errors?.farmerDetails?.personalDetails?.contactName
            ? formik?.errors?.farmerDetails?.personalDetails?.contactName
            : ''
        }
        type={'error'}
      />
    </View>
  );
};

export default PersonalDetails;
