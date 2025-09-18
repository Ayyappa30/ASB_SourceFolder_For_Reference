// core
import React from 'react';
import {Text, View} from 'react-native';

// styles and themes
import {COLORS} from '../../../../../themes';
import {styles} from './styles';

// types
import {FormType} from '../types';

// utility

// custom components
import {FormikProps} from 'formik';
import CustomDropdown from '../../../../../components/dropdown';
import InputField from '../../../../../components/inputField';
import IntimationText from '../../../../../components/intimationText';
import {useAppSelector} from '../../../../../redux/hooks';
import {disableTraceInputFields} from '../../../../../utility/common';

interface OtherDetailsProps {
  formik: FormikProps<FormType>;
  statusOfField: any;
  isCC?: boolean;
}

const OtherDetails: React.FC<OtherDetailsProps> = ({
  formik,
  statusOfField,
  isCC,
}) => {
  const role = useAppSelector(state => state?.common?.role);

  const dropDownOptions = useAppSelector(
    state => state?.common?.dropDownOptions,
  );

  // touched values
  const {
    statusOfIndividual: statusOfIndividualTouched,
    paymentBasis: paymentBasisTouched,
    statusOfIndividualOthers: statusOfIndividualOthersTouched,
  } = formik.touched?.farmerDetails?.otherDetails || {};

  // formikErrors
  const {
    statusOfIndividual: statusOfIndividualError,
    paymentBasis: paymentBasisError,
    statusOfIndividualOthers: statusOfIndividualOthersError,
  } = formik?.errors?.farmerDetails?.otherDetails || {};

  // formik values
  const {statusOfIndividual, statusOfIndividualOthers, paymentBasis} =
    formik?.values?.farmerDetails?.otherDetails || {};

  const findFieldStatusForFarmerDetails = (data: any) => {
    let disabled = false;
    if (isCC) {
      return true;
    }
    if (
      !disableTraceInputFields(role) &&
      data?.farmerDetails?.othersCompletionRate == 100
    ) {
      disabled = true;
    }
    return disabled;
  };

  return (
    <View style={styles.flex_1}>
      <Text style={styles.formTitle}>Other Details</Text>
      <CustomDropdown
        disable={findFieldStatusForFarmerDetails(statusOfField)}
        label="Status Of Individual"
        placeholder="Select Status Of Individual"
        labelField="name"
        valueField="beValue"
        data={dropDownOptions?.status_of_individual ?? []}
        isRequired={true}
        value={statusOfIndividual ?? ''}
        onFocus={() => {
          formik.setFieldTouched(
            'farmerDetails.otherDetails.statusOfIndividual',
            true,
          );
        }}
        onBlur={() => {
          formik.handleBlur('farmerDetails.otherDetails.statusOfIndividual');
        }}
        onChange={item => {
          formik.setFieldValue(
            'farmerDetails.otherDetails.statusOfIndividual',
            item?.beValue,
          );
        }}
      />
      <IntimationText
        message={
          statusOfIndividualTouched && statusOfIndividualError
            ? statusOfIndividualError
            : ''
        }
        type={'error'}
      />
      {statusOfIndividual === 'others' && (
        <>
          <InputField
            editable={!findFieldStatusForFarmerDetails(statusOfField)}
            label="Status Of Individual - Others"
            placeholder="Enter Status"
            isRequired
            placeholderTextColor={COLORS.gray_1}
            value={statusOfIndividualOthers ?? ''}
            onFocus={() => {
              formik.setFieldTouched(
                'farmerDetails.personalDetails.statusOfIndividualOthers',
                true,
              );
            }}
            onBlur={() => {
              formik.handleBlur(
                'farmerDetails.otherDetails.statusOfIndividualOthers',
              );
            }}
            onChange={value => {
              formik.setFieldValue(
                'farmerDetails.otherDetails.statusOfIndividualOthers',
                value,
              );
            }}
          />
          <IntimationText
            message={
              statusOfIndividualOthersTouched && statusOfIndividualOthersError
                ? statusOfIndividualOthersError
                : ''
            }
            type={'error'}
          />
        </>
      )}
      <CustomDropdown
        disable={findFieldStatusForFarmerDetails(statusOfField)}
        label="Payment basis"
        placeholder="Select Payment basis"
        data={dropDownOptions?.payment_basis ?? []}
        labelField="name"
        valueField="beValue"
        value={paymentBasis ?? ''}
        onFocus={() => {
          formik.setFieldTouched(
            'farmerDetails.otherDetails.paymentBasis',
            true,
          );
        }}
        onBlur={() => {
          formik.handleBlur('farmerDetails.otherDetails.paymentBasis');
        }}
        onChange={item => {
          formik.setFieldValue(
            'farmerDetails.otherDetails.paymentBasis',
            item?.beValue,
          );
        }}
      />
      <IntimationText
        message={
          paymentBasisTouched && paymentBasisError ? paymentBasisError : ''
        }
        type={'error'}
      />
    </View>
  );
};

export default OtherDetails;
