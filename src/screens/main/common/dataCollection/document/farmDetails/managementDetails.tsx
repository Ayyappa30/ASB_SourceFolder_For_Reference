import Geolocation from '@react-native-community/geolocation';
import {FormikProps} from 'formik';
import moment from 'moment';
import React, {useCallback, useState} from 'react';
import {Alert, Platform, Text, TouchableOpacity, View} from 'react-native';
import {openSettings} from 'react-native-permissions';
import {verticalScale} from 'react-native-size-matters';
import Delete from '../../../../../../assets/svg/dataCollection/delete.svg';
import FetchLocation from '../../../../../../assets/svg/dataCollection/location_fetch.svg';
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

const ManagementDetails = ({formik}: Props) => {
  const dropDownOptions = useAppSelector(state => state.common.dropDownOptions);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedKeyForDate, setSelectedForKeyDate] = useState<any>(null);

  const updateBasicDataField = <
    K extends keyof NonNullable<FarmFormValues['management']>,
  >(
    key: K,
    value: NonNullable<FarmFormValues['management']>[K],
  ) => {
    formik.setFieldValue(`management.${String(key)}`, value);
  };

  function handleBlur(field: string) {
    formik.setFieldTouched(`management.${field}`, true);
  }
  function handleOnFocus(field: string) {
    formik.setFieldTouched(`management.${field}`, false);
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

  const getCurrentLocation = useCallback(
    (coordinatesIndex: number) => {
      Geolocation.getCurrentPosition(
        (position: any) => {
          const {latitude, longitude} = position.coords;
          // Update the coordinates at the given index
          const updatedCoordinates = [
            ...(formik.values.management.coordinates || []),
          ];
          updatedCoordinates[coordinatesIndex] = {
            ...updatedCoordinates[coordinatesIndex],
            latitude: latitude.toString(),
            longitude: longitude.toString(),
          };
          formik.setFieldValue('management.coordinates', updatedCoordinates);
        },
        error => {
          console.warn('Error getting location:', error);
          if (error.code === 2 && Platform.OS === 'android') {
            // Location provider is off
            Alert.alert(
              'Enable Location',
              'Location is turned off. Please enable it in device settings.',
            );
          } else if (error.message == 'Location permission was not granted') {
            Alert.alert(
              'Permission Required',
              'Location permission is required. Please enable it in settings.',
              [
                {text: 'Cancel', style: 'cancel'},
                {
                  text: 'Open Settings',
                  onPress: () => {
                    openSettings();
                  },
                },
              ],
            );
          }
        },
        {
          enableHighAccuracy: false,
          timeout: 30000,
          maximumAge: 5000,
          distanceFilter: 10,
        },
      );
    },
    [formik],
  );
  function addAnotherCoordinates() {
    const currentCoordinates = formik.values.management.coordinates || [];
    const newCoordinate = {latitude: '', longitude: ''};
    formik.setFieldValue('management.coordinates', [
      ...currentCoordinates,
      newCoordinate,
    ]);
  }
  return (
    <View style={styles.flex_1}>
      <View>
        <Text style={styles.labelStyle}>HCV Status</Text>
        <RadioButton
          labelField="name"
          valueField="beValue"
          data={
            Array.isArray(dropDownOptions?.HCV_status)
              ? dropDownOptions?.HCV_status
              : []
          }
          value={formik.values?.management?.hcvStatus ?? ''}
          onChangeValue={(item: any) => {
            updateBasicDataField('hcvStatus', item?.beValue);
            handleOnFocus('hcvStatus');
          }}
          style={styles.radioBtn}
        />
      </View>
      <CustomDropdown
        label="HCV Management"
        placeholder="Select HCV Management"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.H_C_V_Management)
            ? dropDownOptions?.H_C_V_Management
            : []
        }
        value={formik.values?.management?.hcvManagement ?? ''}
        onFocus={() => {
          handleOnFocus('hcvManagement');
        }}
        onBlur={() => {
          handleBlur('hcvManagement');
        }}
        onChange={item => {
          updateBasicDataField('hcvManagement', item?.beValue);
        }}
      />
      <ActionField
        label="Date of HCV Assessment"
        value={
          formik.values?.management?.dateOfHcvAssessment
            ? new Date(
                formik.values?.management?.dateOfHcvAssessment ?? '',
              ).toLocaleDateString()
            : ''
        }
        placeholder="Select Date of HCV Assessment"
        rightIcon={<Calendar />}
        rightIconOnpress={() => {
          setSelectedForKeyDate('dateOfHcvAssessment');
          setShowDatePicker(true);
        }}
      />

      <CustomDropdown
        label="Riparian"
        placeholder="Select Riparian "
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.Riparian)
            ? dropDownOptions?.Riparian
            : []
        }
        value={formik.values?.management?.Riparian ?? ''}
        onFocus={() => {
          handleOnFocus('Riparian');
        }}
        onBlur={() => {
          handleBlur('Riparian');
        }}
        onChange={item => {
          updateBasicDataField('Riparian', item?.beValue);
        }}
      />
      <InputField
        label="FFB End Buyer"
        placeholder="Enter FFB End Buyer"
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.management?.ffbEndBuyer ?? ''}
        onFocus={() => {
          handleOnFocus('ffbEndBuyer');
        }}
        onBlur={() => {
          handleBlur('ffbEndBuyer');
        }}
        onChange={text => {
          updateBasicDataField('ffbEndBuyer', text);
        }}
      />
      <InputField
        label="FFB Trader"
        placeholder="Enter FFB Trader"
        placeholderTextColor={COLORS.gray_1}
        value={formik.values?.management?.ffbTrader ?? ''}
        onFocus={() => {
          handleOnFocus('ffbTrader');
        }}
        onBlur={() => {
          handleBlur('ffbTrader');
        }}
        onChange={text => {
          updateBasicDataField('ffbTrader', text);
        }}
      />
      <CustomDropdown
        label="iPlan"
        placeholder="Select"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.Iplan) ? dropDownOptions?.Iplan : []
        }
        value={formik.values?.management?.iplan ?? ''}
        onFocus={() => {
          handleOnFocus('iplan');
        }}
        onBlur={() => {
          handleBlur('iplan');
        }}
        onChange={item => {
          updateBasicDataField('iplan', item?.beValue);
        }}
      />
      <InputField
        label="Lot Number"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />
      <InputField
        label="Farm Address - Street"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />
      <InputField
        label="Farm Address - City/Town/Mukim "
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />
      <InputField
        label="Farm Address - District"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />
      <InputField
        label="Farm Address - State"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />

      <CustomDropdown
        disable={true}
        label="Land title Stated Land Use"
        placeholder="Select Land title Stated Land Use"
        labelField="name"
        valueField="beValue"
        data={
          Array.isArray(dropDownOptions?.Land_Use_Title)
            ? dropDownOptions?.Land_Use_Title
            : []
        }
      />
      <ActionField
        disable={true}
        rightTouchDisable={true}
        label="Land Title Date Registered"
        value={''}
        placeholder="Select Date of HCV Assessment"
        rightIcon={<Calendar />}
        rightIconOnpress={() => {
          setSelectedForKeyDate('landTitleDateRegistered');
          setShowDatePicker(true);
        }}
      />
      <InputField
        label="Land Title Area (Hectare)"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />
      <InputField
        label="Registered Area RISS (Hectare)"
        placeholder=""
        placeholderTextColor={COLORS.gray_1}
        value={''}
        editable={false}
      />
      <View>
        <Text style={styles.labelStyle}>Entrance Coordinates</Text>
        <View style={styles.coordinatesRow}>
          <InputField
            mainContainerStyle={{width: '47%'}}
            label="Latitude"
            placeholder=""
            placeholderTextColor={COLORS.gray_1}
            value={''}
            editable={false}
          />
          <InputField
            mainContainerStyle={{width: '47%'}}
            label="Longitude"
            placeholder=""
            placeholderTextColor={COLORS.gray_1}
            value={''}
            editable={false}
          />
        </View>
        <View>
          {formik?.values?.management?.coordinates?.map((item, index) => {
            function deleteCoordinates(index: number) {
              const currentCoordinates =
                formik.values.management.coordinates || [];
              const updatedCoordinates = currentCoordinates.filter(
                (_, i) => i !== index,
              );
              formik.setFieldValue(
                'management.coordinates',
                updatedCoordinates,
              );
            }
            return (
              <View key={index?.toString()}>
                <Text style={styles.labelStyle}>{`Coordinate ${
                  index + 1
                }`}</Text>
                <View style={styles.coordinatesRow}>
                  <InputField
                    mainContainerStyle={{flex: 1}}
                    label="Latitude"
                    placeholder=""
                    placeholderTextColor={COLORS.gray_1}
                    value={item?.latitude ?? ''}
                    editable={false}
                  />
                  <InputField
                    mainContainerStyle={{
                      flex: 1,
                    }}
                    label="Longitude"
                    placeholder=""
                    placeholderTextColor={COLORS.gray_1}
                    value={item?.longitude ?? ''}
                    editable={false}
                  />
                  {item?.latitude && item?.longitude ? (
                    <TouchableOpacity
                      onPress={() => {
                        deleteCoordinates(index);
                      }}>
                      <Delete height={verticalScale(60)} />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      onPress={() => {
                        getCurrentLocation(index);
                      }}>
                      <FetchLocation height={verticalScale(60)} />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            );
          })}
          <TouchableOpacity
            onPress={() => {
              addAnotherCoordinates();
            }}
            style={styles.addAnotherCoordinateButton}>
            <Text style={[FONTS.txtStyleFuturaRegular(16, COLORS.primary)]}>
              Add Another Coordinate
            </Text>
          </TouchableOpacity>
        </View>
        <CustomDropdown
          label="Farm Management"
          placeholder="Select Farm Management"
          labelField="name"
          valueField="beValue"
          data={
            Array.isArray(dropDownOptions?.Farm_Management)
              ? dropDownOptions?.Farm_Management
              : []
          }
          value={formik.values?.management?.farmManagement ?? ''}
          onFocus={() => {
            handleOnFocus('farmManagement');
          }}
          onBlur={() => {
            handleBlur('farmManagement');
          }}
          onChange={item => {
            updateBasicDataField('farmManagement', item?.beValue);
          }}
        />
        <CustomDropdown
          label="Harvesting Management"
          placeholder="Select Harvesting Management"
          labelField="name"
          valueField="beValue"
          data={
            Array.isArray(dropDownOptions?.Harvesting_Management)
              ? dropDownOptions?.Harvesting_Management
              : []
          }
          value={formik.values?.management?.harvestingManagement ?? ''}
          onFocus={() => {
            handleOnFocus('harvestingManagement');
          }}
          onBlur={() => {
            handleBlur('harvestingManagement');
          }}
          onChange={item => {
            updateBasicDataField('harvestingManagement', item?.beValue);
          }}
        />
        <CustomDropdown
          label="Chemical Management"
          placeholder="Select Chemical Management"
          labelField="name"
          valueField="beValue"
          data={
            Array.isArray(dropDownOptions?.Chemical_Management)
              ? dropDownOptions?.Chemical_Management
              : []
          }
          value={formik.values?.management?.chemicalManagement ?? ''}
          onFocus={() => {
            handleOnFocus('chemicalManagement');
          }}
          onBlur={() => {
            handleBlur('chemicalManagement');
          }}
          onChange={item => {
            updateBasicDataField('chemicalManagement', item?.beValue);
          }}
        />
        <CustomDropdown
          label="Fertilizer Management"
          placeholder="Select Fertilizer Management"
          labelField="name"
          valueField="beValue"
          data={
            Array.isArray(dropDownOptions?.Fertilizer_Management)
              ? dropDownOptions?.Fertilizer_Management
              : []
          }
          value={formik.values?.management?.fertilizerManagement ?? ''}
          onFocus={() => {
            handleOnFocus('fertilizerManagement');
          }}
          onBlur={() => {
            handleBlur('fertilizerManagement');
          }}
          onChange={item => {
            updateBasicDataField('fertilizerManagement', item?.beValue);
          }}
        />
        <CustomDropdown
          label="Transportation Management"
          placeholder="Select Transportation Management"
          labelField="name"
          valueField="beValue"
          data={
            Array.isArray(dropDownOptions?.Transportation_Management)
              ? dropDownOptions?.Transportation_Management
              : []
          }
          value={formik.values?.management?.transportationManagement ?? ''}
          onFocus={() => {
            handleOnFocus('transportationManagement');
          }}
          onBlur={() => {
            handleBlur('transportationManagement');
          }}
          onChange={item => {
            updateBasicDataField('transportationManagement', item?.beValue);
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
          formik.values.management[selectedKeyForDate]
            ? moment(formik.values.management[selectedKeyForDate]).toDate()
            : new Date()
        }
        display="inline"
      />
    </View>
  );
};

export default ManagementDetails;
