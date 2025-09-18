import React, {useCallback, useState} from 'react';
import {ScrollView, View} from 'react-native';

import {styles} from './style';

// svg icons
import {useFormik} from 'formik';
import moment from 'moment';
import Calendar from '../../../../../../assets/svg/event/calendar_1.svg';

import {useFocusEffect} from '@react-navigation/native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {useDispatch} from 'react-redux';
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
  getCCCollectionChemicalDetails,
  updateDataCollectionChemicalDetails,
} from '../../../../../../redux/slices/main/fieldOfficer/cc/dataCollectionModuleSlice';
import {COLORS} from '../../../../../../themes';
import {chemicalDetailsValidationSchema} from '../../../../../../validationSchemas/dataCollection/chemicalDetails';
import {initialChemicalDetailsData} from '../../intialValues';
import {ChemicalDetailsForm} from '../../types';

const CC_DataCollectionChemicalDetails: React.FC = ({navigation}: any) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedKeyForDate, setSelectedForKeyDate] = useState<any>(null);
  const dispatch = useDispatch();
  const dropDownOptions = useAppSelector(state => state.common.dropDownOptions);

  // useFormik

  const formik = useFormik<ChemicalDetailsForm>({
    initialValues: initialChemicalDetailsData,
    validationSchema: chemicalDetailsValidationSchema,
    onSubmit: values => {
      // handle submit
      handleSubmit(values);
    },
  });

  const getChemicalDetailsById = () => {
    dispatch(
      getCCCollectionChemicalDetails({
        id: 1,
        async callBack(response: any) {
          console.log('getChemicalDetailsById', response);
        },
        async errCallBack(response: any) {
          console.log('errr', response);
        },
      }),
    );
  };

  const handleSubmit = async (values: ChemicalDetailsForm) => {
    const payload = {
      ...values,
      status: 'draft',
      farmId: 23,
    };
    dispatch(
      updateDataCollectionChemicalDetails({
        data: payload,
        async callBack(response: any) {
          console.log('updateDataCollectionFarmerByID response', response);
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  };

  useFocusEffect(
    useCallback(() => {
      getChemicalDetailsById();
    }, []),
  );
  // Update functions
  const updateField = <K extends keyof ChemicalDetailsForm>(
    field: K,
    value: ChemicalDetailsForm[K],
  ) => {
    formik.setFieldValue(field, value);
  };

  function handleOnFocus(field: keyof ChemicalDetailsForm) {
    formik.setFieldTouched(field, true, false);
  }
  function handleBlur(field: keyof ChemicalDetailsForm) {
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
        <NavigationHeader title={'Chemical Details'} navigation={navigation} />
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
              placeholder=""
              placeholderTextColor={COLORS.gray_1}
              value={''}
              editable={false}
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
              isRequired
              label="Date Usage"
              value={
                formik.values?.dataUsage
                  ? new Date(
                      formik.values?.dataUsage ?? '',
                    ).toLocaleDateString()
                  : ''
              }
              placeholder="Select Date"
              rightIcon={<Calendar />}
              rightIconOnpress={() => {
                setShowDatePicker(true);
                setSelectedForKeyDate('dataUsage');
              }}
            />
            <IntimationText
              message={
                formik?.touched?.dataUsage && formik?.errors?.dataUsage
                  ? formik?.errors?.dataUsage
                  : undefined
              }
              type={'error'}
            />
            <InputField
              label="Chemical Name"
              placeholder="Enter Chemical Name"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.chemicalNames ?? ''}
              onFocus={() => {
                handleOnFocus('chemicalNames');
              }}
              onBlur={() => {
                handleBlur('chemicalNames');
              }}
              onChange={text => {
                updateField('chemicalNames', text);
              }}
            />
            <CustomDropdown
              label="Active Ingredients"
              placeholder="Select Active Ingredients"
              labelField="name"
              valueField="beValue"
              data={
                Array.isArray(dropDownOptions?.Chemical_Active_Ingredients)
                  ? dropDownOptions?.Chemical_Active_Ingredients
                  : []
              }
              value={formik.values?.activeIngredients ?? ''}
              onFocus={() => {
                handleOnFocus('activeIngredients');
              }}
              onBlur={() => {
                handleBlur('activeIngredients');
              }}
              onChange={item => {
                updateField('activeIngredients', item?.beValue);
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
              label="Application  Farm"
              placeholder="Enter Application  Farm"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.applicationFarm ?? ''}
              onFocus={() => {
                handleOnFocus('applicationFarm');
              }}
              onBlur={() => {
                handleBlur('applicationFarm');
              }}
              onChange={text => {
                updateField('applicationFarm', text);
              }}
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
              value={formik.values?.pricePerBagBarrel ?? ''}
              onFocus={() => {
                handleOnFocus('pricePerBagBarrel');
              }}
              onBlur={() => {
                handleBlur('pricePerBagBarrel');
              }}
              onChange={text => {
                updateField('pricePerBagBarrel', text);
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

export default CC_DataCollectionChemicalDetails;
