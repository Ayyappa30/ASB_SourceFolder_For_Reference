import {FormikProps} from 'formik';
import moment from 'moment';
import React, {useCallback, useState} from 'react';
import {View} from 'react-native';
import Calendar from '../../../../../../assets/svg/event/calendar_1.svg';

import DateTimePickerModal from 'react-native-modal-datetime-picker';
import ActionField from '../../../../../../components/actionField';
import CustomDropdown from '../../../../../../components/dropdown';
import InputField from '../../../../../../components/inputField';
import {useAppSelector} from '../../../../../../redux/hooks';
import {COLORS} from '../../../../../../themes';
import {FarmFormValues} from '../../types';
import {styles} from './styles';

type Props = {
  formik: FormikProps<FarmFormValues>;
};

const CertificationDetails = ({formik}: Props) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedKeyForDate, setSelectedForKeyDate] = useState<any>(null);

  const dropDownOptions = useAppSelector(state => state.common.dropDownOptions);

  const updateBasicDataField = <
    K extends keyof NonNullable<FarmFormValues['certification']>,
  >(
    key: K,
    value: NonNullable<FarmFormValues['certification']>[K],
  ) => {
    formik.setFieldValue(`certification.${String(key)}`, value);
  };

  function handleBlur(field: string) {
    formik.setFieldTouched(`certification.${field}`, true);
  }
  function handleOnFocus(field: string) {
    formik.setFieldTouched(`certification.${field}`, false);
  }

  const onChangeDate = useCallback(
    (selectedDate: Date | undefined) => {
      const formattedDate = moment(selectedDate).format('YYYY-MM-DD');

      if (selectedDate && selectedKeyForDate) {
        updateBasicDataField(selectedKeyForDate, formattedDate);
      }
      setShowDatePicker(false);
      setSelectedForKeyDate(null);
    },
    [showDatePicker, selectedKeyForDate],
  );

  return (
    <View style={styles.flex_1}>
      <InputField
        label="MSPO Availability "
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />
      <InputField
        label="MPOB License Number "
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />
      <InputField
        label="MPOB Registered Name"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />
      <ActionField
        disable={true}
        rightTouchDisable={true}
        label="MPOB License Expiry Date"
        value={''}
        placeholder="Select Date of HCV Assessment"
        rightIcon={<Calendar />}
        rightIconOnpress={() => {
          setSelectedForKeyDate('dateOfHcvAssessment');
          setShowDatePicker(true);
        }}
      />
      <InputField
        label="MPOB Registered Area"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.certification?.mpobRegisteredArea ?? ''}
        onFocus={() => {
          handleOnFocus('mpobRegisteredArea');
        }}
        onBlur={() => {
          handleBlur('mpobRegisteredArea');
        }}
        onChange={text => {
          updateBasicDataField('mpobRegisteredArea', text);
        }}
      />
      <CustomDropdown
        label="MPOB License Activity"
        placeholder="Select MPOB License Activity"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.MPOB_License_Activity)
            ? dropDownOptions?.MPOB_License_Activity
            : []
        }
        value={formik.values?.certification?.mpobLicenseActivity ?? ''}
        onFocus={() => {
          handleOnFocus('mpobLicenseActivity');
        }}
        onBlur={() => {
          handleBlur('mpobLicenseActivity');
        }}
        onChange={item => {
          updateBasicDataField('mpobLicenseActivity', item?.beValue);
        }}
      />
      <InputField
        label="MPOB Registered Location"
        placeholder="Enter Registered Location"
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.certification?.mpobRegisteredLocation ?? ''}
        onFocus={() => {
          handleOnFocus('mpobRegisteredLocation');
        }}
        onBlur={() => {
          handleBlur('mpobRegisteredLocation');
        }}
        onChange={text => {
          updateBasicDataField('mpobRegisteredLocation', text);
        }}
      />
      <ActionField
        label="RSPO Member File Review Start Date"
        value={
          formik.values?.certification?.rspoMemberFileReviewStartDate
            ? new Date(
                formik.values?.certification?.rspoMemberFileReviewStartDate ??
                  '',
              ).toLocaleDateString()
            : ''
        }
        placeholder="Select RSPO Member File Review Start Date"
        rightIcon={<Calendar />}
        rightIconOnpress={() => {
          setSelectedForKeyDate('rspoMemberFileReviewStartDate');
          setShowDatePicker(true);
        }}
      />

      <ActionField
        label="RSPO Member File Review End Date"
        value={
          formik.values?.certification?.rspoMemberFileReviewEndDate
            ? new Date(
                formik.values?.certification?.rspoMemberFileReviewEndDate ?? '',
              ).toLocaleDateString()
            : ''
        }
        placeholder="Select RSPO Member File Review End Date"
        rightIcon={<Calendar />}
        rightIconOnpress={() => {
          setSelectedForKeyDate('rspoMemberFileReviewEndDate');
          setShowDatePicker(true);
        }}
      />
      <ActionField
        label="Date for First RSPO certificate"
        value={
          formik.values?.certification?.dateForFirstRSPOCertificate
            ? new Date(
                formik.values?.certification?.dateForFirstRSPOCertificate ?? '',
              ).toLocaleDateString()
            : ''
        }
        placeholder="Select Date for First RSPO certificate"
        rightIcon={<Calendar />}
        rightIconOnpress={() => {
          setSelectedForKeyDate('dateForFirstRSPOCertificate');
          setShowDatePicker(true);
        }}
      />
      <ActionField
        label="RSPO Members Date"
        value={
          formik.values?.certification?.rspoMembersDate
            ? new Date(
                formik.values?.certification?.rspoMembersDate ?? '',
              ).toLocaleDateString()
            : ''
        }
        placeholder="Select RSPO Members Date"
        rightIcon={<Calendar />}
        rightIconOnpress={() => {
          setSelectedForKeyDate('rspoMembersDate');
          setShowDatePicker(true);
        }}
      />
      <ActionField
        label="RSPO Farm Audit Start Date"
        value={
          formik.values?.certification?.rspoFarmAuditStartDate
            ? new Date(
                formik.values?.certification?.rspoFarmAuditStartDate ?? '',
              ).toLocaleDateString()
            : ''
        }
        placeholder="Select RSPO Farm Audit Start Date"
        rightIcon={<Calendar />}
        rightIconOnpress={() => {
          setSelectedForKeyDate('rspoFarmAuditStartDate');
          setShowDatePicker(true);
        }}
      />
      <ActionField
        label="RSPO Farm Audit End Date"
        value={
          formik.values?.certification?.rspoFarmAuditEndDate
            ? new Date(
                formik.values?.certification?.rspoFarmAuditEndDate ?? '',
              ).toLocaleDateString()
            : ''
        }
        placeholder="Select RSPO Farm Audit Start Date"
        rightIcon={<Calendar />}
        rightIconOnpress={() => {
          setSelectedForKeyDate('rspoFarmAuditEndDate');
          setShowDatePicker(true);
        }}
      />
      <ActionField
        label="RSPO Expiry Date"
        value={
          formik.values?.certification?.rspoExpiryDate
            ? new Date(
                formik.values?.certification?.rspoExpiryDate ?? '',
              ).toLocaleDateString()
            : ''
        }
        placeholder="Select RSPO Expiry Date"
        rightIcon={<Calendar />}
        rightIconOnpress={() => {
          setSelectedForKeyDate('rspoExpiryDate');
          setShowDatePicker(true);
        }}
      />

      {/* date picker */}

      <DateTimePickerModal
        pickerStyleIOS={{
          alignSelf: 'center',
        }}
        isVisible={showDatePicker}
        mode="date"
        onConfirm={onChangeDate}
        onCancel={() => {
          setShowDatePicker(false);
        }}
        date={
          formik.values?.certification[selectedKeyForDate]
            ? moment(formik.values?.certification[selectedKeyForDate]).toDate()
            : new Date()
        }
        display="inline"
      />
    </View>
  );
};

export default CertificationDetails;
