import {FormikProps} from 'formik';
import moment from 'moment';
import React, {useCallback, useState} from 'react';
import {Text, View} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';
import Calendar from '../../../../../../assets/svg/event/calendar_1.svg';

import DateTimePickerModal from 'react-native-modal-datetime-picker';
import ActionField from '../../../../../../components/actionField';
import CustomDropdown from '../../../../../../components/dropdown';
import InputField from '../../../../../../components/inputField';
import RadioButton from '../../../../../../components/radioButton';
import {useAppSelector} from '../../../../../../redux/hooks';
import {COLORS, FONTS} from '../../../../../../themes';
import {FarmFormValues} from '../../types';
import {styles} from './styles';

type Props = {
  formik: FormikProps<FarmFormValues>;
};

const BasicDataDetails = ({formik}: Props) => {
  const dropDownOptions = useAppSelector(state => state.common.dropDownOptions);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedKeyForDate, setSelectedForKeyDate] = useState<any>(null);

  const updateBasicDataField = <
    K extends keyof NonNullable<FarmFormValues['basicData']>,
  >(
    key: K,
    value: NonNullable<FarmFormValues['basicData']>[K],
  ) => {
    formik.setFieldValue(`basicData.${String(key)}`, value);
  };

  function handleBlur(field: string) {
    formik.setFieldTouched(`basicData.${field}`, true);
  }
  function handleOnFocus(field: string) {
    formik.setFieldTouched(`basicData.${field}`, false);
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
  const ownerDetails = [0, 1];
  return (
    <View style={styles.flex_1}>
      <InputField
        label="Farm ID"
        placeholder="Farm ID"
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.farmID ?? ''}
        editable={false}
      />
      <InputField
        label="Farmer ID"
        placeholder="Farmer ID"
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.farmerID ?? ''}
        editable={false}
      />
      <CustomDropdown
        label="RISS Group"
        placeholder="Select RISS Group"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.Riss_Group)
            ? dropDownOptions?.Riss_Group
            : []
        }
        value={formik.values?.basicData?.rissGroup ?? ''}
        onFocus={() => {
          handleOnFocus('rissGroup');
        }}
        onBlur={() => {
          handleBlur('rissGroup');
        }}
        onChange={item => {
          updateBasicDataField('rissGroup', item?.beValue);
        }}
      />
      <InputField
        label="Collection Center"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.collectionCenter ?? ''}
        editable={false}
      />
      <Text
        style={[
          FONTS.txtStyleFuturaMedium(18, COLORS.gray_1),
          {
            marginVertical: scale(10),
          },
        ]}>
        Trustee Details
      </Text>
      <InputField
        label="Trustee Name"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />
      <InputField
        label="Trustee Contact Number"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />
      <InputField
        label="Trustee IC Number"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.basicData.trusteeIcNumber ?? ''}
        onFocus={() => {
          handleOnFocus('trusteeIcNumber');
        }}
        onBlur={() => {
          handleBlur('trusteeIcNumber');
        }}
        onChange={text => {
          updateBasicDataField('trusteeIcNumber', text);
        }}
      />
      <CustomDropdown
        label="Trustee Occupation"
        placeholder="Select Trustee Occupation"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.Trustee_Occupation)
            ? dropDownOptions?.Trustee_Occupation
            : []
        }
        value={formik.values?.basicData?.trusteeOccupation ?? ''}
        onFocus={() => {
          handleOnFocus('trusteeOccupation');
        }}
        onBlur={() => {
          handleBlur('trusteeOccupation');
        }}
        onChange={item => {
          updateBasicDataField('trusteeOccupation', item?.beValue);
        }}
      />
      <InputField
        inputBoxStyle={{height: 100}}
        label="Trustee home address"
        placeholder="Enter home address..."
        multiline={true}
        inputStyle={{
          height: 100,
          paddingVertical: moderateScale(10),
        }}
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.basicData.trusteeHomeAddress ?? ''}
        onFocus={() => {
          handleOnFocus('trusteeHomeAddress');
        }}
        onBlur={() => {
          handleBlur('trusteeHomeAddress');
        }}
        onChange={text => {
          updateBasicDataField('trusteeHomeAddress', text);
        }}
      />
      <Text
        style={[
          FONTS.txtStyleFuturaMedium(18, COLORS.gray_1),
          {
            marginVertical: scale(10),
          },
        ]}>
        Manager Details
      </Text>
      <InputField
        label="Manager Name"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />
      <InputField
        label="Manager IC Number"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.basicData.managerIcNumber ?? ''}
        onFocus={() => {
          handleOnFocus('managerIcNumber');
        }}
        onBlur={() => {
          handleBlur('managerIcNumber');
        }}
        onChange={text => {
          updateBasicDataField('managerIcNumber', text);
        }}
      />
      <InputField
        label="Manager Contact Number"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />
      <Text
        style={[
          FONTS.txtStyleFuturaMedium(18, COLORS.gray_1),
          {
            marginVertical: scale(10),
          },
        ]}>
        Land Details
      </Text>
      <CustomDropdown
        label="ISH Category"
        placeholder="Select ISH Category"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.ISH_Category)
            ? dropDownOptions?.ISH_Category
            : []
        }
        value={formik.values?.basicData?.ishCategory ?? ''}
        onFocus={() => {
          handleOnFocus('ishCategory');
        }}
        onBlur={() => {
          handleBlur('ishCategory');
        }}
        onChange={item => {
          updateBasicDataField('ishCategory', item?.beValue);
        }}
      />
      <CustomDropdown
        label="ISH Status"
        placeholder="Select ISH Status"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.ISH_Status)
            ? dropDownOptions?.ISH_Status
            : []
        }
        value={formik.values?.basicData?.ishStatus ?? ''}
        onFocus={() => {
          handleOnFocus('ishStatus');
        }}
        onBlur={() => {
          handleBlur('ishStatus');
        }}
        onChange={item => {
          updateBasicDataField('ishStatus', item?.beValue);
        }}
      />
      <CustomDropdown
        label="SPOC Area"
        placeholder="Select SPOC area"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.SPOC_Area)
            ? dropDownOptions?.SPOC_Area
            : []
        }
        value={formik.values?.basicData?.spocAreaId ?? ''}
        onFocus={() => {
          handleOnFocus('spocAreaId');
        }}
        onBlur={() => {
          handleBlur('spocAreaId');
        }}
        onChange={item => {
          updateBasicDataField('spocAreaId', item?.beValue);
        }}
      />
      <InputField
        label="Ownership Type"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />
      <View>
        <Text style={styles.labelStyle}>Existing disputes</Text>
        <RadioButton
          labelField="name"
          valueField="beValue"
          data={
            Array.isArray(dropDownOptions?.Existing_Dispute)
              ? dropDownOptions?.Existing_Dispute
              : []
          }
          value={formik.values?.basicData?.existingDisputes ?? ''}
          onChangeValue={(item: any) => {
            handleOnFocus('existingDisputes');
            updateBasicDataField('existingDisputes', item?.beValue);
          }}
          style={styles.radioBtn}
        />
      </View>
      <CustomDropdown
        label="Current Farm Status"
        placeholder="Select Current Farm Status"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.Current_Farm_Status)
            ? dropDownOptions?.Current_Farm_Status
            : []
        }
        value={formik.values?.basicData?.currentFarmStatus ?? ''}
        onFocus={() => {
          handleOnFocus('currentFarmStatus');
        }}
        onBlur={() => {
          handleBlur('currentFarmStatus');
        }}
        onChange={item => {
          updateBasicDataField('currentFarmStatus', item?.beValue);
        }}
      />
      {ownerDetails?.map((item, index) => {
        return (
          <View key={index?.toString()}>
            <InputField
              label="Owner Name"
              placeholder=""
              placeholderTextColor={COLORS.gray_1}
              value={''}
              editable={false}
            />
            <InputField
              label="Land Division"
              placeholder=""
              placeholderTextColor={COLORS.gray_1}
              value={''}
              editable={false}
            />
          </View>
        );
      })}
      <ActionField
        label="Farm Assessment Date"
        value={
          formik.values?.basicData?.farmAssessmentDate
            ? new Date(
                formik.values?.basicData?.farmAssessmentDate ?? '',
              ).toLocaleDateString()
            : ''
        }
        placeholder="Select Farm Assessment Date"
        rightIcon={<Calendar />}
        rightIconOnpress={() => {
          setSelectedForKeyDate('farmAssessmentDate');
          setShowDatePicker(true);
        }}
      />
      <CustomDropdown
        label="Soil Type Desktop Assessment"
        placeholder="Select Soil Type Desktop Assessment"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.Soil_Type_Desktop_Assessment)
            ? dropDownOptions?.Soil_Type_Desktop_Assessment
            : []
        }
        value={formik.values?.basicData?.soilTypeDesktopAssessment ?? ''}
        onFocus={() => {
          handleOnFocus('soilTypeDesktopAssessment');
        }}
        onBlur={() => {
          handleBlur('soilTypeDesktopAssessment');
        }}
        onChange={item => {
          updateBasicDataField('soilTypeDesktopAssessment', item?.beValue);
        }}
      />
      <CustomDropdown
        label="Soil Type Field Assessment"
        placeholder="Select Soil Type Field Assessment"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.Soil_Type_Desktop_Assessment)
            ? dropDownOptions?.Soil_Type_Desktop_Assessment
            : []
        }
        value={formik.values?.basicData?.soilTypeFieldAssessment ?? ''}
        onFocus={() => {
          handleOnFocus('soilTypeFieldAssessment');
        }}
        onBlur={() => {
          handleBlur('soilTypeFieldAssessment');
        }}
        onChange={item => {
          updateBasicDataField('soilTypeFieldAssessment', item?.beValue);
        }}
      />
      <CustomDropdown
        label="General Topography"
        placeholder="Select General Topography"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.General_Topography)
            ? dropDownOptions?.General_Topography
            : []
        }
        value={formik.values?.basicData?.generalTopography ?? ''}
        onFocus={() => {
          handleOnFocus('generalTopography');
        }}
        onBlur={() => {
          handleBlur('generalTopography');
        }}
        onChange={item => {
          updateBasicDataField('generalTopography', item?.beValue);
        }}
      />
      <CustomDropdown
        label="Method of Farm Development"
        placeholder="Select Method of Farm Development"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.Method_Of_Farm_Development)
            ? dropDownOptions?.Method_Of_Farm_Development
            : []
        }
        value={formik.values?.basicData?.methodOfFarmDevelopment ?? ''}
        onFocus={() => {
          handleOnFocus('methodOfFarmDevelopment');
        }}
        onBlur={() => {
          handleBlur('methodOfFarmDevelopment');
        }}
        onChange={item => {
          updateBasicDataField('methodOfFarmDevelopment', item?.beValue);
        }}
      />
      <CustomDropdown
        label="Previous Land Usage"
        placeholder="Select Previous Land Usage"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.Previous_Land_Usage)
            ? dropDownOptions?.Previous_Land_Usage
            : []
        }
        value={formik.values?.basicData?.previousLandUsage ?? ''}
        onFocus={() => {
          handleOnFocus('previousLandUsage');
        }}
        onBlur={() => {
          handleBlur('previousLandUsage');
        }}
        onChange={item => {
          updateBasicDataField('previousLandUsage', item?.beValue);
        }}
      />
      <CustomDropdown
        label="Seeding Source"
        placeholder="Select Seeding Source"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.Seeding_Source)
            ? dropDownOptions?.Seeding_Source
            : []
        }
        value={formik.values?.basicData?.seedingSource ?? ''}
        onFocus={() => {
          handleOnFocus('seedingSource');
        }}
        onBlur={() => {
          handleBlur('seedingSource');
        }}
        onChange={item => {
          updateBasicDataField('seedingSource', item?.beValue);
        }}
      />
      <ActionField
        label="1st Year of Planting"
        value={
          formik.values?.basicData?.firstYearOfPlanting
            ? new Date(
                formik.values?.basicData?.firstYearOfPlanting ?? '',
              ).toLocaleDateString()
            : ''
        }
        placeholder="Select 1st Year of Planting"
        rightIcon={<Calendar />}
        rightIconOnpress={() => {
          setSelectedForKeyDate('firstYearOfPlanting');
          setShowDatePicker(true);
        }}
      />
      <InputField
        label="Year Planting of Current Palm"
        placeholder="Enter Year Planting of Current Palm"
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.basicData.yearPlantingOfCurrentPalm ?? ''}
        onFocus={() => {
          handleOnFocus('yearPlantingOfCurrentPalm');
        }}
        onBlur={() => {
          handleBlur('yearPlantingOfCurrentPalm');
        }}
        onChange={text => {
          updateBasicDataField('yearPlantingOfCurrentPalm', text);
        }}
      />
      <InputField
        label="Total No of Trees Field Assessment"
        placeholder="Enter Total No of Trees Field Assessment"
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.basicData.totalNumberOfTreesFieldAssessment ?? ''}
        onFocus={() => {
          handleOnFocus('totalNumberOfTreesFieldAssessment');
        }}
        onBlur={() => {
          handleBlur('totalNumberOfTreesFieldAssessment');
        }}
        onChange={text => {
          updateBasicDataField('totalNumberOfTreesFieldAssessment', text);
        }}
      />
      <InputField
        keyboardType="numeric"
        label="Specific Conservation(Hectares)"
        placeholder="Enter Specific Conservation(Hectares)"
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.basicData.specificConservation ?? ''}
        onFocus={() => {
          handleOnFocus('specificConservation');
        }}
        onBlur={() => {
          handleBlur('specificConservation');
        }}
        onChange={text => {
          updateBasicDataField('specificConservation', text);
        }}
      />
      <InputField
        keyboardType="numeric"
        label="Infrastructure(Hectares)"
        placeholder="Enter Infrastructure(Hectares)"
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.basicData.infrastructre ?? ''}
        onFocus={() => {
          handleOnFocus('infrastructre');
        }}
        onBlur={() => {
          handleBlur('infrastructre');
        }}
        onChange={text => {
          updateBasicDataField('infrastructre', text);
        }}
      />
      <InputField
        keyboardType="numeric"
        label="Other crops(Hectares)"
        placeholder="Enter Other crops(Hectares)"
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.basicData.otherCrops ?? ''}
        onFocus={() => {
          handleOnFocus('otherCrops');
        }}
        onBlur={() => {
          handleBlur('otherCrops');
        }}
        onChange={text => {
          updateBasicDataField('otherCrops', text);
        }}
      />
      <InputField
        keyboardType="numeric"
        label="Unused Area(Hectares)"
        placeholder="Enter Unused Area(Hectares)"
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.basicData.unUsedArea ?? ''}
        onFocus={() => {
          handleOnFocus('unUsedArea');
        }}
        onBlur={() => {
          handleBlur('unUsedArea');
        }}
        onChange={text => {
          updateBasicDataField('unUsedArea', text);
        }}
      />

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
          formik.values?.basicData[selectedKeyForDate]
            ? moment(formik.values?.basicData[selectedKeyForDate]).toDate()
            : new Date()
        }
        display="inline"
      />
    </View>
  );
};

export default BasicDataDetails;
