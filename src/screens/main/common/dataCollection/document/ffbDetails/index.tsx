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
  getCCDataCollectionFfbDetails,
  updateDataCollectionFfbDetails,
} from '../../../../../../redux/slices/main/fieldOfficer/cc/dataCollectionModuleSlice';
import {COLORS} from '../../../../../../themes';
import {ffbDetailsValidationSchema} from '../../../../../../validationSchemas/dataCollection/ffbDetails';
import {initialFFBDetails} from '../../intialValues';
import {FFBDetailsFormValues} from '../../types';

const CC_DocumentFFB_Details: React.FC = ({navigation}: any) => {
  const [participantDetails] = useState<any>({});
  const [isDisable] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedKeyForDate, setSelectedForKeyDate] = useState<any>(null);
  const dispatch = useDispatch();
  const dropDownOptions = useAppSelector(state => state.common.dropDownOptions);

  const formik = useFormik<FFBDetailsFormValues>({
    initialValues: initialFFBDetails,
    validationSchema: ffbDetailsValidationSchema,
    onSubmit: values => {
      handleSubmit(values);
      /* handle submit */
    },
  });
  // Functions to update fields
  const updateField = <K extends keyof FFBDetailsFormValues>(
    field: K,
    value: FFBDetailsFormValues[K],
  ) => {
    formik.setFieldValue(field, value);
  };

  function handleOnFocus(field: keyof FFBDetailsFormValues) {
    formik.setFieldTouched(field, true, false);
  }

  function handleBlur(field: keyof FFBDetailsFormValues) {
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

  const getExpenseDetailsById = () => {
    dispatch(
      getCCDataCollectionFfbDetails({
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

  const handleSubmit = async (values: FFBDetailsFormValues) => {
    const payload = {
      ...values,
      status: 'draft',
      farmId: 23,
    };
    dispatch(
      updateDataCollectionFfbDetails({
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

  return (
    <BaseContainer
      headerChild={
        <NavigationHeader title={'FFB Details'} navigation={navigation} />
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
              label="Date of Harvest"
              value={
                formik.values?.dataOfHarvest
                  ? new Date(
                      formik.values?.dataOfHarvest ?? '',
                    ).toLocaleDateString()
                  : ''
              }
              placeholder="Select Date"
              rightIcon={<Calendar />}
              rightIconOnpress={() => {
                setShowDatePicker(true);
                setSelectedForKeyDate('dataOfHarvest');
              }}
            />
            <IntimationText
              message={
                formik?.touched?.dataOfHarvest && formik?.errors?.dataOfHarvest
                  ? formik?.errors?.dataOfHarvest
                  : undefined
              }
              type={'error'}
            />
            <CustomDropdown
              label="Data Input"
              placeholder="Select Data Input"
              labelField="name"
              valueField="beValue"
              data={
                Array.isArray(dropDownOptions?.FFB_Data_Input)
                  ? dropDownOptions?.FFB_Data_Input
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
            <InputField
              isRequired
              label="FFB Mt"
              placeholder="Enter FFB Mt "
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.ffbMt ?? ''}
              onFocus={() => {
                handleOnFocus('ffbMt');
              }}
              onBlur={() => {
                handleBlur('ffbMt');
              }}
              onChange={text => {
                updateField('ffbMt', text);
              }}
              keyboardType="numeric"
            />
            <IntimationText
              message={
                formik?.touched?.ffbMt && formik?.errors?.ffbMt
                  ? formik?.errors?.ffbMt
                  : undefined
              }
              type={'error'}
            />
            <InputField
              label="Price RM/Tonne"
              placeholder="Enter Price RM/Tonne"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.priceFmTonne ?? ''}
              onFocus={() => {
                handleOnFocus('priceFmTonne');
              }}
              onBlur={() => {
                handleBlur('priceFmTonne');
              }}
              onChange={text => {
                updateField('priceFmTonne', text);
              }}
              keyboardType="numeric"
            />
            <InputField
              label="Farm Ratio"
              placeholder="Enter Farm Ratio"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.farmRatio ?? ''}
              onFocus={() => {
                handleOnFocus('farmRatio');
              }}
              onBlur={() => {
                handleBlur('farmRatio');
              }}
              onChange={text => {
                updateField('farmRatio', text);
              }}
              keyboardType="numeric"
            />

            <InputField
              label="Farm Ratio"
              placeholder="Enter Farm Ratio"
              placeholderTextColor={COLORS.gray_1}
              value={participantDetails?.participantName ?? ''}
              // keyboardType="number-pad"
              onChange={value => {}}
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

export default CC_DocumentFFB_Details;

const occupation = [
  {name: 'Government Sector', label: 'Government Sector'},
  {name: 'Private Sector', label: 'Private Sector'},
  {name: 'Self Employeed', label: 'Self Employeed'},
  {name: 'Retired', label: 'Retired'},
  {name: 'Not Working', label: 'Not Working'},
  {name: 'Student', label: 'Student'},
];

const unit = [
  {
    name: 'Litre',
    label: 'Litre',
  },
  {
    name: 'Kg',
    label: 'Kg',
  },
  {
    name: 'NA',
    label: 'NA',
  },
];

const dataInput = [
  {
    name: 'Yes',
    label: 'Yes',
  },
  {
    name: 'No chemical usage',
    label: 'No chemical usage',
  },
];
