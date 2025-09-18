import React, {useCallback, useState} from 'react';
import {ScrollView, View} from 'react-native';

import {styles} from './styles';

// svg icons
import {useFocusEffect} from '@react-navigation/native';
import {useFormik} from 'formik';
import moment from 'moment';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {useDispatch} from 'react-redux';
import Calendar from '../../../../../../assets/svg/event/calendar_1.svg';
import ActionField from '../../../../../../components/actionField';
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CustomDropdown from '../../../../../../components/dropdown';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import IntimationText from '../../../../../../components/intimationText';
import {showToast} from '../../../../../../components/toastMessage';
import {useAppSelector} from '../../../../../../redux/hooks';
import {
  getCCDataCollectionFertilizerDetails,
  updateDataCollectionFertilizerDetails,
} from '../../../../../../redux/slices/main/fieldOfficer/cc/dataCollectionModuleSlice';
import {COLORS} from '../../../../../../themes';
import {fertilizerDetailsValidationSchema} from '../../../../../../validationSchemas/dataCollection/fertlizerDetails';
import {initialFertilizerData} from '../../intialValues';
import {FertilizerDetailsForm} from '../../types';

const CC_DocumentFertilizerDetails: React.FC = ({navigation}: any) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedKeyForDate, setSelectedForKeyDate] = useState<any>(null);

  const dropDownOptions = useAppSelector(state => state.common.dropDownOptions);
  const dispatch = useDispatch();

  // useFormik
  const formik = useFormik<FertilizerDetailsForm>({
    initialValues: initialFertilizerData,
    validationSchema: fertilizerDetailsValidationSchema,
    onSubmit: values => {
      // handle submit
      handleSubmit(values);
    },
  });

  const getExpenseDetailsById = () => {
    dispatch(
      getCCDataCollectionFertilizerDetails({
        id: 1,
        async callBack(response: any) {
          console.log('getCCDataCollectionExpenseDetails', response);
        },
        async errCallBack(response: any) {
          console.log('errr', response);
        },
      }),
    );
  };

  const handleSubmit = async (values: FertilizerDetailsForm) => {
    const payload = {
      ...values,
      status: 'draft',
      farmId: 23,
    };
    dispatch(
      updateDataCollectionFertilizerDetails({
        data: payload,
        async callBack(response: any) {
          console.log(
            'updateDataCollectionFertilizerDetails response',
            response,
          );
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  };

  useFocusEffect(
    useCallback(() => {
      getExpenseDetailsById();
    }, []),
  );

  // Functions to update fields
  const updateField = <K extends keyof FertilizerDetailsForm>(
    field: K,
    value: FertilizerDetailsForm[K],
  ) => {
    formik.setFieldValue(field, value);
  };

  function handleOnFocus(field: keyof FertilizerDetailsForm) {
    formik.setFieldTouched(field, true, false);
  }

  function handleBlur(field: keyof FertilizerDetailsForm) {
    formik.setFieldTouched(field, true, true);
  }

  const onChangeDate = useCallback(
    (selectedDate: Date | undefined) => {
      const formattedDate = moment(selectedDate).format('YYYY-MM-DD');

      if (selectedDate && selectedKeyForDate) {
        updateField(selectedKeyForDate, formattedDate);
      }
      setShowDatePicker(false);
      setSelectedForKeyDate(null);
    },
    [showDatePicker, selectedKeyForDate],
  );

  return (
    <BaseContainer
      headerChild={
        <NavigationHeader
          title={'Fertilizer Details'}
          navigation={navigation}
        />
      }
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      bodyChildren={
        <View style={styles.container}>
          <ScrollView
            style={{
              flex: 1,
            }}>
            <InputField
              label="Farm ID"
              placeholder="Farm ID"
              placeholderTextColor={COLORS.gray_1}
              value={''}
              editable={false}
            />
            <ActionField
              isRequired
              label="Date Data Collected"
              value={
                formik.values?.dateDataCollected
                  ? new Date(
                      formik.values?.dateDataCollected ?? '',
                    ).toLocaleDateString()
                  : ''
              }
              placeholder="Select Date"
              rightIcon={<Calendar />}
              rightIconOnpress={() => {
                setShowDatePicker(true);
                setSelectedForKeyDate('dateDataCollected');
              }}
            />
            <IntimationText
              message={
                formik?.touched?.dateDataCollected &&
                formik?.errors?.dateDataCollected
                  ? formik?.errors?.dateDataCollected
                  : undefined
              }
              type={'error'}
            />
            <InputField
              label="Land Owner Name"
              placeholder=""
              placeholderTextColor={COLORS.gray_1}
              value={''}
              editable={false}
              onChange={value => {}}
            />
            <InputField
              label="Lot No "
              placeholder="Enter Lot No "
              placeholderTextColor={COLORS.gray_1}
              value={''}
              editable={false}
              onChange={value => {}}
            />
            <CustomDropdown
              label="Data Input"
              placeholder="Select Data Input"
              labelField="name"
              valueField="beValue"
              data={
                Array.isArray(dropDownOptions?.Chemical_Data_Input)
                  ? dropDownOptions?.Chemical_Data_Input
                  : []
              }
              value={formik.values?.dataInput ?? ''}
              onFocus={() => {
                handleOnFocus('dataInput');
              }}
              onBlur={() => {
                handleBlur('dataInput');
              }}
              onChange={item => {
                updateField('dataInput', item?.beValue);
              }}
            />
            <ActionField
              label="Application Date"
              value={
                formik.values?.applicationDate
                  ? new Date(
                      formik.values?.applicationDate ?? '',
                    ).toLocaleDateString()
                  : ''
              }
              placeholder="Select Date"
              rightIcon={<Calendar />}
              rightIconOnpress={() => {
                setShowDatePicker(true);
                setSelectedForKeyDate('applicationDate');
              }}
            />
            <InputField
              label="Fertilizer Name"
              placeholder="Enter Fertilizer Name"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.fertilizerName ?? ''}
              onFocus={() => {
                handleOnFocus('fertilizerName');
              }}
              onBlur={() => {
                handleBlur('fertilizerName');
              }}
              onChange={text => {
                updateField('fertilizerName', text);
              }}
            />
            <InputField
              label="Manufacturer"
              placeholder="Enter Manufacturer"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.manufacturer ?? ''}
              onFocus={() => {
                handleOnFocus('manufacturer');
              }}
              onBlur={() => {
                handleBlur('manufacturer');
              }}
              onChange={text => {
                updateField('manufacturer', text);
              }}
            />
            <InputField
              label="Weight per bag/barrelr"
              placeholder="Enter Weight per bag/barrel"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.weightPerBagBarrel ?? ''}
              onFocus={() => {
                handleOnFocus('weightPerBagBarrel');
              }}
              onBlur={() => {
                handleBlur('weightPerBagBarrel');
              }}
              onChange={text => {
                updateField('weightPerBagBarrel', text);
              }}
              keyboardType="numeric"
            />
            <InputField
              label="Total Bag Applied"
              placeholder="Enter Total Bag Applied"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.totalBagApplied ?? ''}
              onFocus={() => {
                handleOnFocus('totalBagApplied');
              }}
              onBlur={() => {
                handleBlur('totalBagApplied');
              }}
              onChange={text => {
                updateField('totalBagApplied', text);
              }}
              keyboardType="numeric"
            />
            <CustomDropdown
              label="Unit"
              placeholder="Select Unit"
              labelField="name"
              valueField="beValue"
              data={
                Array.isArray(dropDownOptions?.Chemical_Unit)
                  ? dropDownOptions?.Chemical_Unit
                  : []
              }
              value={formik.values?.unit ?? ''}
              onFocus={() => {
                handleOnFocus('unit');
              }}
              onBlur={() => {
                handleBlur('unit');
              }}
              onChange={item => {
                updateField('unit', item?.beValue);
              }}
            />
            <InputField
              label="Price per bag/barrel"
              placeholder="Enter Price per bag/barrel"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.pricePerBag_barrel ?? ''}
              onFocus={() => {
                handleOnFocus('pricePerBag_barrel');
              }}
              onBlur={() => {
                handleBlur('pricePerBag_barrel');
              }}
              onChange={text => {
                updateField('pricePerBag_barrel', text);
              }}
              keyboardType="numeric"
            />
            <CustomDropdown
              label="App Assigned Fertilizer Group"
              placeholder="Select App Assigned Fertilizer Group"
              labelField="name"
              valueField="beValue"
              data={
                Array.isArray(dropDownOptions?.Year_Gap)
                  ? dropDownOptions?.Year_Gap
                  : []
              }
              value={formik.values?.yearGap ?? ''}
              onFocus={() => {
                handleOnFocus('yearGap');
              }}
              onBlur={() => {
                handleBlur('yearGap');
              }}
              onChange={item => {
                updateField('yearGap', item?.beValue);
              }}
            />
            <CustomDropdown
              label="Year Gap"
              placeholder="Select Year Gap"
              labelField="name"
              valueField="beValue"
              data={
                Array.isArray(dropDownOptions?.App_Assigned_Fertilizer_Group)
                  ? dropDownOptions?.App_Assigned_Fertilizer_Group
                  : []
              }
              value={formik.values?.appAssignedFertilizerGroup ?? ''}
              onFocus={() => {
                handleOnFocus('appAssignedFertilizerGroup');
              }}
              onBlur={() => {
                handleBlur('appAssignedFertilizerGroup');
              }}
              onChange={item => {
                updateField('appAssignedFertilizerGroup', item?.beValue);
              }}
            />
            <CustomDropdown
              label="Month Gap"
              placeholder="Select Month Gap"
              labelField="name"
              valueField="beValue"
              data={
                Array.isArray(dropDownOptions?.Month_Gap)
                  ? dropDownOptions?.Month_Gap
                  : []
              }
              value={formik.values?.monthGap ?? ''}
              onFocus={() => {
                handleOnFocus('monthGap');
              }}
              onBlur={() => {
                handleBlur('monthGap');
              }}
              onChange={item => {
                updateField('monthGap', item?.beValue);
              }}
            />
            <ActionField
              label="Received Date"
              value={
                formik.values?.receiveddate
                  ? new Date(
                      formik.values?.receiveddate ?? '',
                    ).toLocaleDateString()
                  : ''
              }
              placeholder="Select Date"
              rightIcon={<Calendar />}
              rightIconOnpress={() => {
                setShowDatePicker(true);
                setSelectedForKeyDate('receiveddate');
              }}
            />

            <InputField
              label="Remark"
              placeholder="Enter Remark"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.Remark ?? ''}
              onFocus={() => {
                handleOnFocus('Remark');
              }}
              onBlur={() => {
                handleBlur('Remark');
              }}
              onChange={text => {
                updateField('Remark', text);
              }}
            />
            <InputField
              label="App Ratio N"
              placeholder="Enter App Ratio N"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.appratioN ?? ''}
              onFocus={() => {
                handleOnFocus('appratioN');
              }}
              onBlur={() => {
                handleBlur('appratioN');
              }}
              onChange={text => {
                updateField('appratioN', text);
              }}
              keyboardType="numeric"
            />
            <InputField
              label="App Ratio P205"
              placeholder="Enter App Ratio P205"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.appratioP2O5 ?? ''}
              onFocus={() => {
                handleOnFocus('appratioP2O5');
              }}
              onBlur={() => {
                handleBlur('appratioP2O5');
              }}
              onChange={text => {
                updateField('appratioP2O5', text);
              }}
              keyboardType="numeric"
            />
            <InputField
              label="App Ratio K20"
              placeholder="Enter App Ratio K20"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.appratioK20 ?? ''}
              onFocus={() => {
                handleOnFocus('appratioK20');
              }}
              onBlur={() => {
                handleBlur('appratioK20');
              }}
              onChange={text => {
                updateField('appratioK20', text);
              }}
              keyboardType="numeric"
            />
            <InputField
              label="App Ratio MgO"
              placeholder="Enter App Ratio MgO"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.appratioMgO ?? ''}
              onFocus={() => {
                handleOnFocus('appratioMgO');
              }}
              onBlur={() => {
                handleBlur('appratioMgO');
              }}
              onChange={text => {
                updateField('appratioMgO', text);
              }}
              keyboardType="numeric"
            />
            <InputField
              label="App Ratio Ca0"
              placeholder="Enter App Ratio Ca0"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.appratioCAO ?? ''}
              onFocus={() => {
                handleOnFocus('appratioCAO');
              }}
              onBlur={() => {
                handleBlur('appratioCAO');
              }}
              onChange={text => {
                updateField('appratioCAO', text);
              }}
              keyboardType="numeric"
            />
            <InputField
              label="App Ratio B"
              placeholder="Enter App Ratio B"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.appratioB ?? ''}
              onFocus={() => {
                handleOnFocus('appratioB');
              }}
              onBlur={() => {
                handleBlur('appratioB');
              }}
              onChange={text => {
                updateField('appratioB', text);
              }}
              keyboardType="numeric"
            />
            <InputField
              label="App Ratio B203"
              placeholder="Enter App Ratio B203"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.appratioB203 ?? ''}
              onFocus={() => {
                handleOnFocus('appratioB203');
              }}
              onBlur={() => {
                handleBlur('appratioB203');
              }}
              onChange={text => {
                updateField('appratioB203', text);
              }}
              keyboardType="numeric"
            />
            <InputField
              label="Others"
              placeholder="Enter Others"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.others ?? ''}
              onFocus={() => {
                handleOnFocus('others');
              }}
              onBlur={() => {
                handleBlur('others');
              }}
              onChange={text => {
                updateField('others', text);
              }}
              keyboardType="numeric"
            />
          </ScrollView>
          <View style={styles.buttonContainer}>
            <Button
              label="Save as Draft"
              onPress={() => {
                formik.handleSubmit();
              }}
              type="outlined"
              buttonStyle={{
                width: '48%',
              }}
            />
            <Button
              label="Submit"
              buttonStyle={{width: '48%'}}
              onPress={() => {
                formik.handleSubmit();
              }}
            />
          </View>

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
              formik.values[selectedKeyForDate]
                ? moment(formik.values[selectedKeyForDate]).toDate()
                : new Date()
            }
            display="inline"
          />
        </View>
      }
    />
  );
};

export default CC_DocumentFertilizerDetails;
