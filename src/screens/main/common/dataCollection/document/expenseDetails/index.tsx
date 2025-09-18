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
  getCCDataCollectionExpenseDetails,
  updateDataCollectionExpenseDetails,
} from '../../../../../../redux/slices/main/fieldOfficer/cc/dataCollectionModuleSlice';
import {COLORS} from '../../../../../../themes';
import {expenseDetailsValidationSchema} from '../../../../../../validationSchemas/dataCollection/expenseDetails';
import {initialExpenseData} from '../../intialValues';
import {ExpenseDetailsForm} from '../../types';

const CC_DocumentExpenseDetails: React.FC = ({navigation}: any) => {
  const [participantDetails] = useState<any>({});
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isDisable] = useState(false);
  const [selectedKeyForDate, setSelectedForKeyDate] = useState<any>(null);
  const dispatch = useDispatch();

  const dropDownOptions = useAppSelector(state => state.common.dropDownOptions);

  // useFormik

  const formik = useFormik<ExpenseDetailsForm>({
    initialValues: initialExpenseData,
    validationSchema: expenseDetailsValidationSchema,
    onSubmit: values => {
      // handle submit
      handleSubmit(values);
    },
  });
  const getExpenseDetailsById = () => {
    dispatch(
      getCCDataCollectionExpenseDetails({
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

  const handleSubmit = async (values: ExpenseDetailsForm) => {
    const payload = {
      ...values,
      status: 'draft',
      farmId: 23,
    };
    dispatch(
      updateDataCollectionExpenseDetails({
        data: payload,
        async callBack(response: any) {
          console.log('updateDataCollectionExpenseDetails response', response);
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
  const updateField = <K extends keyof ExpenseDetailsForm>(
    field: K,
    value: ExpenseDetailsForm[K],
  ) => {
    formik.setFieldValue(field, value);
  };

  function handleOnFocus(field: keyof ExpenseDetailsForm) {
    formik.setFieldTouched(field, true, false);
  }

  function handleBlur(field: keyof ExpenseDetailsForm) {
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
        <NavigationHeader title={'Expense Details'} navigation={navigation} />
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
              label="Date Receipt"
              value={
                formik.values?.dateReceipt
                  ? new Date(
                      formik.values?.dateReceipt ?? '',
                    ).toLocaleDateString()
                  : ''
              }
              placeholder="Select Date"
              rightIcon={<Calendar />}
              rightIconOnpress={() => {
                setShowDatePicker(true);
                setSelectedForKeyDate('dateReceipt');
              }}
            />
            <IntimationText
              message={
                formik?.touched?.dateReceipt && formik?.errors?.dateReceipt
                  ? formik?.errors?.dateReceipt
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
            <CustomDropdown
              label="Category"
              placeholder="Select Category"
              labelField="name"
              valueField="beValue"
              data={
                Array.isArray(dropDownOptions?.Expense_Category)
                  ? dropDownOptions?.Expense_Category
                  : []
              }
              value={formik.values?.categrous ?? ''}
              onFocus={() => {
                handleOnFocus('categrous');
              }}
              onBlur={() => {
                handleBlur('categrous');
              }}
              onChange={item => {
                updateField('categrous', item?.beValue);
              }}
            />
            <InputField
              label="Rates Total"
              placeholder="Enter Rates Total"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.ratesTotal ?? ''}
              onFocus={() => {
                handleOnFocus('ratesTotal');
              }}
              onBlur={() => {
                handleBlur('ratesTotal');
              }}
              onChange={text => {
                updateField('ratesTotal', text);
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
              label="Wages RM"
              placeholder="Enter Wages RM"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.wagesRM ?? ''}
              onFocus={() => {
                handleOnFocus('wagesRM');
              }}
              onBlur={() => {
                handleBlur('wagesRM');
              }}
              onChange={text => {
                updateField('wagesRM', text);
              }}
              keyboardType="numeric"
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

export default CC_DocumentExpenseDetails;
