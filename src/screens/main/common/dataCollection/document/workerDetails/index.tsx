import React, {useCallback, useState} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';

import {styles} from './styles';

// svg icons
import {useFormik} from 'formik';
import moment from 'moment';
import CheckBox from '../../../../../../assets/svg/approvals/checkbox.svg';
import UnCheckBox from '../../../../../../assets/svg/approvals/uncheckbox.svg';
import ArrowDown from '../../../../../../assets/svg/dataCollection/arrow_down.svg';
import ArrowUp from '../../../../../../assets/svg/dataCollection/arrow_up.svg';
import Calendar from '../../../../../../assets/svg/event/calendar_1.svg';

import DateTimePickerModal from 'react-native-modal-datetime-picker';
import ActionField from '../../../../../../components/actionField';
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CustomDropdown from '../../../../../../components/dropdown';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import {useAppSelector} from '../../../../../../redux/hooks';
import {COLORS, FONTS} from '../../../../../../themes';
import {initialWorkerDetailsState} from '../../intialValues';
import {WorkerDetail, WorkerDetailsFormValues} from '../../types';

const CC_DocumentWorker_Details: React.FC = ({navigation}: any) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedKeyForDate, setSelectedForKeyDate] = useState<any>(null);
  const [selectedWorkerIndex, setSelectedWorkerIndex] = useState<null | number>(
    null,
  );
  const [activeWorkerIndex, setActiveWorkerIndex] = useState<null | number>(
    null,
  );
  const dropDownOptions = useAppSelector(state => state.common.dropDownOptions);

  console.log('dropDownOptions', dropDownOptions);
  const toggleContainer = useCallback(
    (index: number) => {
      if (index === activeWorkerIndex) {
        setActiveWorkerIndex(null);
      } else {
        setActiveWorkerIndex(index);
      }
    },
    [activeWorkerIndex],
  );

  const formik = useFormik<WorkerDetailsFormValues>({
    initialValues: initialWorkerDetailsState,
    onSubmit: values => {
      /* handle submit */
    },
  });
  // Functions to update fields
  const updateField = <K extends keyof WorkerDetailsFormValues>(
    field: K,
    value: WorkerDetailsFormValues[K],
  ) => {
    formik.setFieldValue(field, value);
  };

  function handleOnFocus(field: keyof WorkerDetailsFormValues) {
    formik.setFieldTouched(field, true, false);
  }

  function handleBlur(field: keyof WorkerDetailsFormValues) {
    formik.setFieldTouched(field, true, true);
  }

  const onChangeDate = useCallback(
    (selectedDate: Date | undefined) => {
      const formattedDate = moment(selectedDate).format('YYYY-MM-DD');

      if (selectedDate && selectedKeyForDate && selectedWorkerIndex !== null) {
        updateWorkerDetails(
          selectedKeyForDate,
          formattedDate,
          selectedWorkerIndex,
        );
      }
      setShowDatePicker(false);
      setSelectedForKeyDate(null);
    },
    [showDatePicker, selectedKeyForDate, selectedWorkerIndex],
  );

  const handleWorkerFocus = (field: keyof WorkerDetail, index: number) => {
    const fieldName = `workers[${index}].${field}`;
    formik.setFieldTouched(fieldName, true);
  };

  const handleWorkerBlur = (field: keyof WorkerDetail, index: number) => {
    const fieldName = `workers[${index}].${field}`;
    formik.handleBlur(fieldName);
  };

  const updateWorkerDetails = <K extends keyof NonNullable<WorkerDetail>>(
    key: K,
    value: NonNullable<WorkerDetail>[K],
    index: number,
  ) => {
    const updatedWorkerDetails = [...(formik.values.workers || [])];
    updatedWorkerDetails[index] = {
      ...updatedWorkerDetails[index],
      [key]: value,
    };
    formik.setFieldValue('workers', updatedWorkerDetails);
  };

  const toggleWorkerAmenity = (index: number, amenityValue: string) => {
    const updatedWorkerDetails = [...(formik.values.workers || [])];

    const currentAmenities = updatedWorkerDetails[index]?.otherAmenities || [];

    const isAlreadySelected = currentAmenities.includes(amenityValue);

    const updatedAmenities = isAlreadySelected
      ? currentAmenities.filter(item => item !== amenityValue) // remove
      : [...currentAmenities, amenityValue]; // add

    updatedWorkerDetails[index] = {
      ...updatedWorkerDetails[index],
      otherAmenities: updatedAmenities,
    };

    formik.setFieldValue('workers', updatedWorkerDetails);
  };
  const togglekitsProvided = (index: number, kitsValue: string) => {
    const updatedWorkerDetails = [...(formik.values.workers || [])];

    const currentKitsProvided = updatedWorkerDetails[index]?.kitsProvider || [];

    const isAlreadySelected = currentKitsProvided.includes(kitsValue);

    const updatedCurrentKitsProvided = isAlreadySelected
      ? currentKitsProvided.filter(item => item !== kitsValue) // remove
      : [...currentKitsProvided, kitsValue]; // add

    updatedWorkerDetails[index] = {
      ...updatedWorkerDetails[index],
      kitsProvider: updatedCurrentKitsProvided,
    };

    formik.setFieldValue('workers', updatedWorkerDetails);
  };

  return (
    <BaseContainer
      headerChild={
        <NavigationHeader title={'Worker Details'} navigation={navigation} />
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
            <InputField
              label="Collection Center"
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
            />

            <InputField
              label="Company Name"
              placeholder="Enter Company Name"
              placeholderTextColor={COLORS.gray_1}
              value={formik.values?.companyNmae ?? ''}
              onFocus={() => {
                handleOnFocus('companyNmae');
              }}
              onBlur={() => {
                handleBlur('companyNmae');
              }}
              onChange={text => {
                updateField('companyNmae', text);
              }}
            />
            {Array.isArray(formik?.values?.workers) &&
              formik.values.workers.map((item: WorkerDetail, index: number) => {
                return (
                  <View style={styles.workerContainer} key={index?.toString()}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}>
                      <Text
                        style={FONTS.txtStyleFuturaMedium(
                          16,
                          COLORS.gray_1,
                        )}>{`Worker ${index + 1}`}</Text>
                      <TouchableOpacity
                        onPress={() => {
                          toggleContainer(index);
                        }}>
                        {activeWorkerIndex === index ? (
                          <ArrowUp />
                        ) : (
                          <ArrowDown />
                        )}
                      </TouchableOpacity>
                    </View>
                    {index == activeWorkerIndex && (
                      <View>
                        <InputField
                          label="Worker Name"
                          placeholder=""
                          placeholderTextColor={COLORS.gray_1}
                          value={''}
                          editable={false}
                        />
                        <InputField
                          label="Origin country"
                          placeholder=""
                          placeholderTextColor={COLORS.gray_1}
                          value={''}
                          editable={false}
                        />
                        <CustomDropdown
                          label="Worker Type"
                          placeholder="Select Worker Type"
                          labelField="name"
                          valueField="beValue"
                          data={
                            Array.isArray(dropDownOptions?.Worker_Type)
                              ? dropDownOptions?.Worker_Type
                              : []
                          }
                          value={item?.workerType ?? ''}
                          onFocus={() => {
                            handleWorkerFocus('workerType', index);
                          }}
                          onBlur={() => {
                            handleWorkerBlur('workerType', index);
                          }}
                          onChange={item => {
                            updateWorkerDetails(
                              'workerType',
                              item?.beValue,
                              index,
                            );
                          }}
                        />
                        <CustomDropdown
                          label="Employee Agreement"
                          placeholder="Select Employee Agreement"
                          labelField="name"
                          valueField="beValue"
                          data={
                            Array.isArray(dropDownOptions?.Employment_Agreement)
                              ? dropDownOptions?.Employment_Agreement
                              : []
                          }
                          value={item?.employeeAggrement ?? ''}
                          onFocus={() => {
                            handleWorkerFocus('employeeAggrement', index);
                          }}
                          onBlur={() => {
                            handleWorkerBlur('employeeAggrement', index);
                          }}
                          onChange={item => {
                            updateWorkerDetails(
                              'employeeAggrement',
                              item?.beValue,
                              index,
                            );
                          }}
                        />

                        <InputField
                          label="ID Number"
                          placeholder="Enter ID Number"
                          placeholderTextColor={COLORS.gray_1}
                          value={item?.idNumber ?? ''}
                          onFocus={() => {
                            handleWorkerFocus('idNumber', index);
                          }}
                          onBlur={() => {
                            handleWorkerBlur('idNumber', index);
                          }}
                          onChange={text => {
                            updateWorkerDetails('idNumber', text, index);
                          }}
                        />
                        <InputField
                          label="Permit Number"
                          placeholder="Enter Permit Number"
                          placeholderTextColor={COLORS.gray_1}
                          value={item?.permitNumber ?? ''}
                          onFocus={() => {
                            handleWorkerFocus('permitNumber', index);
                          }}
                          onBlur={() => {
                            handleWorkerBlur('permitNumber', index);
                          }}
                          onChange={text => {
                            updateWorkerDetails('permitNumber', text, index);
                          }}
                        />
                        <ActionField
                          label="Birth Date"
                          value={
                            item?.birthdate
                              ? new Date(
                                  item?.birthdate ?? '',
                                ).toLocaleDateString()
                              : ''
                          }
                          placeholder="Select Date"
                          rightIcon={<Calendar />}
                          rightIconOnpress={() => {
                            setShowDatePicker(true);
                            setSelectedForKeyDate('birthdate');
                            setSelectedWorkerIndex(index);
                          }}
                        />

                        <InputField
                          label="Year Start Working"
                          placeholder="Enter Year Start Working"
                          placeholderTextColor={COLORS.gray_1}
                          value={item?.yearStartWorking ?? ''}
                          onFocus={() => {
                            handleWorkerFocus('yearStartWorking', index);
                          }}
                          onBlur={() => {
                            handleWorkerBlur('yearStartWorking', index);
                          }}
                          onChange={text => {
                            updateWorkerDetails(
                              'yearStartWorking',
                              text,
                              index,
                            );
                          }}
                          keyboardType="number-pad"
                        />
                        <View
                          style={[
                            styles.workerContainer,
                            {
                              marginBottom: 15,
                            },
                          ]}>
                          <Text style={styles.labelStyle}>Kits Provided</Text>
                          <View
                            style={{
                              flexDirection: 'row',
                              flexWrap: 'wrap',
                              gap: 10,
                            }}>
                            {dropDownOptions?.Kits_Provided?.map(
                              (kits: any, cIndex: number) => {
                                const isChecked = item?.kitsProvider.includes(
                                  kits?.beValue,
                                );
                                return (
                                  <TouchableOpacity
                                    key={cIndex?.toString()}
                                    onPress={() => {
                                      togglekitsProvided(index, kits?.beValue);
                                    }}
                                    style={{
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                    }}>
                                    {isChecked ? <CheckBox /> : <UnCheckBox />}
                                    <Text
                                      numberOfLines={1}
                                      style={FONTS.txtStyleFuturaRegular(
                                        14,
                                        COLORS.gray_1,
                                      )}>
                                      {kits?.name}
                                    </Text>
                                  </TouchableOpacity>
                                );
                              },
                            )}
                          </View>
                        </View>
                        <ActionField
                          label="Training - Chemical Handling"
                          value={
                            item?.trainingChemicalHandling
                              ? new Date(
                                  item?.trainingChemicalHandling ?? '',
                                ).toLocaleDateString()
                              : ''
                          }
                          placeholder="Select Date"
                          rightIcon={<Calendar />}
                          rightIconOnpress={() => {
                            setShowDatePicker(true);
                            setSelectedForKeyDate('trainingChemicalHandling');
                            setSelectedWorkerIndex(index);
                          }}
                        />
                        <ActionField
                          label="Training - Chemical Type"
                          value={
                            item?.trainingChemicalType
                              ? new Date(
                                  item?.trainingChemicalType ?? '',
                                ).toLocaleDateString()
                              : ''
                          }
                          placeholder="Select Date"
                          rightIcon={<Calendar />}
                          rightIconOnpress={() => {
                            setShowDatePicker(true);
                            setSelectedForKeyDate('trainingChemicalType');
                            setSelectedWorkerIndex(index);
                          }}
                        />
                        <ActionField
                          label="Training - Manuring"
                          value={
                            item?.trainingManuring
                              ? new Date(
                                  item?.trainingManuring ?? '',
                                ).toLocaleDateString()
                              : ''
                          }
                          placeholder="Select Date"
                          rightIcon={<Calendar />}
                          rightIconOnpress={() => {
                            setShowDatePicker(true);
                            setSelectedForKeyDate('trainingManuring');
                            setSelectedWorkerIndex(index);
                          }}
                        />
                        <ActionField
                          label="Training - Harvesting"
                          value={
                            item?.trainingHarvesting
                              ? new Date(
                                  item?.trainingHarvesting ?? '',
                                ).toLocaleDateString()
                              : ''
                          }
                          placeholder="Select Date"
                          rightIcon={<Calendar />}
                          rightIconOnpress={() => {
                            setShowDatePicker(true);
                            setSelectedForKeyDate('trainingHarvesting');
                            setSelectedWorkerIndex(index);
                          }}
                        />
                        <View
                          style={[
                            styles.workerContainer,
                            {
                              marginBottom: 15,
                            },
                          ]}>
                          <Text style={styles.labelStyle}>Other Amenities</Text>
                          <View
                            style={{
                              flexDirection: 'row',
                              flexWrap: 'wrap',
                              gap: 10,
                            }}>
                            {dropDownOptions?.Other_Amenities?.map(
                              (amenities: any, cIndex: number) => {
                                const isChecked = item?.otherAmenities.includes(
                                  amenities?.beValue,
                                );
                                return (
                                  <TouchableOpacity
                                    key={cIndex?.toString()}
                                    onPress={() => {
                                      toggleWorkerAmenity(
                                        index,
                                        amenities?.beValue,
                                      );
                                    }}
                                    style={{
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                    }}>
                                    {isChecked ? <CheckBox /> : <UnCheckBox />}
                                    <Text
                                      numberOfLines={1}
                                      style={FONTS.txtStyleFuturaRegular(
                                        14,
                                        COLORS.gray_1,
                                      )}>
                                      {amenities?.name}
                                    </Text>
                                  </TouchableOpacity>
                                );
                              },
                            )}
                          </View>
                        </View>
                      </View>
                    )}
                  </View>
                );
              })}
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
              formik.values?.workers[selectedWorkerIndex]?.[selectedKeyForDate]
                ? moment(
                    formik.values?.workers[selectedWorkerIndex]?.[
                      selectedKeyForDate
                    ],
                  ).toDate()
                : new Date()
            }
            display="inline"
          />
        </View>
      }
    />
  );
};

export default CC_DocumentWorker_Details;
