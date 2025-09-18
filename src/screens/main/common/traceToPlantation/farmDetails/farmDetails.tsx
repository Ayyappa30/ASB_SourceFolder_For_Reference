// core
import React, {useCallback, useEffect, useState} from 'react';
import {Alert, Platform, Text, TouchableOpacity, View} from 'react-native';
import {openSettings} from 'react-native-permissions';

// styles and themes
import {COLORS} from '../../../../../themes';
import {styles} from './styles';

// types
import {FarmDetailsType, FormType} from '../types';

//utility

// svg icons
import Gps from '../../../../../assets/svg/tv/trace/gps.svg';
import LocationPin from '../../../../../assets/svg/tv/trace/location_pin.svg';

// custom components
import Geolocation from '@react-native-community/geolocation';
import {FormikErrors, FormikProps} from 'formik';
import moment from 'moment';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Calendar from '../../../../../assets/svg/event/calendar_1.svg';
import ActionField from '../../../../../components/actionField';
import CustomDropdown from '../../../../../components/dropdown';
import InputField from '../../../../../components/inputField';
import IntimationText from '../../../../../components/intimationText';
import RadioButton from '../../../../../components/radioButton';
import {useAppDispatch, useAppSelector} from '../../../../../redux/hooks';
import {updateLoading} from '../../../../../redux/slices/authSlice';
import {
  generateTraceFarmID,
  getTVDistrictStateFromLocation,
  getTVLocationsListRequest,
} from '../../../../../redux/slices/main/fieldOfficer/trace/ttpDataSlice';
import {disableTraceInputFields, isObject} from '../../../../../utility/common';

interface FarmDetailsProps {
  farmDetailsFarmIndex: number;
  formik: FormikProps<FormType>;
  participantDetails: any;
  statusOfField: any;
  isCC?: boolean;
}

const FarmDetails: React.FC<FarmDetailsProps> = ({
  farmDetailsFarmIndex,
  formik,
  participantDetails,
  statusOfField,
  isCC = false,
}) => {
  const role = useAppSelector(state => state?.common?.role);
  const [showDatePicker, setShowDatePicker] = useState(false);
  // local states
  const [cityList, setCityList] = useState([]);

  const dispatch = useAppDispatch();

  useEffect(() => {
    getCities();
  }, []);
  const formatTwoDigits = (num: number): string => {
    return num.toString().padStart(2, '0');
  };
  const getTraceFarmerDetailsById = useCallback(
    (collectonCenterId: number) => {
      dispatch(
        generateTraceFarmID({
          data: {
            participantID: participantDetails?.participant?.id,
            farmNumber: formatTwoDigits(farmDetailsFarmIndex + 1),
            collectionCenterId: collectonCenterId,
          },
          async callBack(response: any) {
            formik.setFieldValue(
              `farmDetails[${farmDetailsFarmIndex}].farmID`,
              response,
            );
            formik.setFieldValue(
              `labourDetails[${farmDetailsFarmIndex}].farmID`,
              response,
            );
            formik.setFieldValue(
              `ffbDetails[${farmDetailsFarmIndex}].farmID`,
              response,
            );
          },
          async errCallBack(response: any) {
            console.log('errr');
          },
        }),
      );
    },
    [farmDetailsFarmIndex],
  );

  // get city list
  const getCities = () => {
    dispatch(
      getTVLocationsListRequest({
        data: {
          order: 'ASC',
          page: 1,
        },
        async callBack(response: any) {
          const cities = response?.data
            .filter((item: any) => item.activeStatus)
            .map((item: any) => ({name: item.name, beValue: item.id}));
          setCityList(cities);
        },

        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    );
  };

  // get state and district
  const getStateAndDistrict = (locationName: string) => {
    dispatch(
      getTVDistrictStateFromLocation({
        data: {
          locationName,
        },
        async callBack(response: any) {
          if (response?.districtId) {
            onChangeTextInput(
              farmDetailsFarmIndex,
              'farmAddress.districtId',
              response?.districtId,
            );
            onChangeTextInput(
              farmDetailsFarmIndex,
              'farmAddress.districtName',
              response?.districtName,
            );
          }
          if (response?.stateId) {
            onChangeTextInput(
              farmDetailsFarmIndex,
              'farmAddress.stateName',
              response?.stateName,
            );
            onChangeTextInput(
              farmDetailsFarmIndex,
              'farmAddress.stateId',
              response?.stateId,
            );
          }
        },

        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    );
  };

  const dropDownOptions = useAppSelector(
    state => state?.common?.dropDownOptions,
  );

  const collectionCenters = useAppSelector(
    state => state?.common?.collectionCenters,
  );
  const onChangeTextInput = useCallback(
    (index: number, key: string, value: string) => {
      formik.setFieldValue(
        `farmDetails[${farmDetailsFarmIndex}].farm[${key}]`,
        value,
      );
    },
    [farmDetailsFarmIndex],
  );

  const handleOnFocus = useCallback(
    (key: string) => {
      formik.setFieldTouched(
        `farmDetails[${farmDetailsFarmIndex}].farm[${key}]`,
        true,
      );
    },
    [farmDetailsFarmIndex],
  );

  const handleBlur = useCallback(
    (key: string) => {
      formik.handleBlur(`farmDetails[${farmDetailsFarmIndex}].farm[${key}]`);
    },
    [farmDetailsFarmIndex],
  );

  // formik Values
  const farmDetailsValues = Array.isArray(formik?.values?.farmDetails)
    ? formik?.values?.farmDetails[farmDetailsFarmIndex]
    : undefined;

  const farmValues = farmDetailsValues?.farm;

  // formik touched
  const farmDetailsTouched = Array.isArray(formik.touched.farmDetails)
    ? formik?.touched?.farmDetails[farmDetailsFarmIndex]
    : undefined;

  const touchedFarm = farmDetailsTouched?.farm;

  // formikErrors
  const farmDetailsErrors = Array.isArray(formik.errors.farmDetails)
    ? formik?.errors?.farmDetails[farmDetailsFarmIndex]
    : undefined;

  const farmErrors =
    isObject<FormikErrors<FarmDetailsType>>(farmDetailsErrors) &&
    'farm' in farmDetailsErrors
      ? farmDetailsErrors?.farm
      : undefined;

  const getCurrentLocation = useCallback(() => {
    Geolocation.getCurrentPosition(
      (position: any) => {
        const {latitude, longitude} = position.coords;
        onChangeTextInput(
          farmDetailsFarmIndex,
          'entranceCoOrdinateLongitude',
          longitude?.toString(),
        );
        onChangeTextInput(
          farmDetailsFarmIndex,
          'entranceCoOrdinateLatitude',
          latitude?.toString(),
        );
        dispatch(updateLoading(false));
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
        dispatch(updateLoading(false));
      },
      {
        enableHighAccuracy: false,
        timeout: 30000,
        maximumAge: 5000,
        distanceFilter: 10,
      },
    );
  }, [formik, farmDetailsFarmIndex]);

  const findFieldStatusForFarmerDetails = (data: any, farmID: any) => {
    let disabled = false;
    if (isCC) {
      return true;
    }

    if (data?.farmData?.length > 0) {
      const findFarm = data?.farmData?.find(
        (item: any) => item?.farmData?.id == farmID,
      );
      if (
        !disableTraceInputFields(role) &&
        findFarm &&
        findFarm?.farmdetailsCompletionPercentage === 100
      ) {
        disabled = true;
      }
    }

    return disabled;
  };

  const onChangeDate = useCallback(
    (selectedDate: Date | undefined) => {
      const formattedDate = moment(selectedDate).format('YYYY-MM-DD');

      if (selectedDate) {
        onChangeTextInput(
          farmDetailsFarmIndex,
          'yearOfRegistered',
          formattedDate,
        );
      }
      setShowDatePicker(false);
    },
    [farmDetailsFarmIndex, showDatePicker],
  );

  return (
    <View style={styles.flex_1}>
      <Text style={styles.formTitle}>Farm Details</Text>
      <InputField
        label="Farm ID"
        placeholder="Farm ID"
        placeholderTextColor={COLORS.gray_1}
        value={formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmID ?? ''}
        editable={false}
      />
      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="Lot Number"
        placeholder="Enter Lot Number"
        placeholderTextColor={COLORS.gray_1}
        value={farmValues?.lotNumber ?? ''}
        // keyboardType="numeric"
        onChange={value => {
          onChangeTextInput(farmDetailsFarmIndex, 'lotNumber', value);
        }}
        onFocus={() => {
          handleOnFocus('lotNumber');
        }}
        onBlur={() => {
          handleBlur('lotNumber');
        }}
      />
      <IntimationText
        message={
          touchedFarm?.lotNumber && farmErrors?.lotNumber
            ? farmErrors?.lotNumber
            : ''
        }
      />

      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="Farm Address - Street"
        isRequired
        placeholder="Enter Street"
        placeholderTextColor={COLORS.gray_1}
        value={farmValues?.farmAddress?.street ?? ''}
        onChange={value => {
          onChangeTextInput(farmDetailsFarmIndex, 'farmAddress.street', value);
        }}
        onFocus={() => {
          handleOnFocus('farmAddress.street');
        }}
        onBlur={() => {
          handleBlur('farmAddress.street');
        }}
      />
      <IntimationText
        message={
          touchedFarm?.farmAddress?.street && farmErrors?.farmAddress?.street
            ? farmErrors?.farmAddress?.street
            : ''
        }
      />

      <CustomDropdown
        disable={findFieldStatusForFarmerDetails(
          statusOfField?.farmDetails,
          formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
        )}
        isRequired
        label="Farm Address - City/Town/Mukim"
        placeholder="Enter City/Town/Mukim"
        data={cityList}
        labelField="name"
        valueField="beValue"
        value={farmValues?.farmAddress?.cityTownId ?? ''}
        onFocus={() => {
          handleOnFocus('farmAddress.cityTownId ');
        }}
        onBlur={() => {
          handleBlur('farmAddress.cityTownId');
        }}
        onChange={item => {
          onChangeTextInput(
            farmDetailsFarmIndex,
            'farmAddress.cityTownId',
            item?.beValue,
          );
          getStateAndDistrict(item?.name);
        }}
      />
      <IntimationText
        message={
          touchedFarm?.farmAddress?.cityTownId &&
          farmErrors?.farmAddress?.cityTownId
            ? farmErrors?.farmAddress?.cityTownId
            : ''
        }
        type={'error'}
      />

      <InputField
        editable={false}
        label="Farm Address - District"
        isRequired
        placeholder="Enter District"
        placeholderTextColor={COLORS.gray_1}
        value={farmValues?.farmAddress?.districtName ?? ''}
        onChange={value => {
          onChangeTextInput(
            farmDetailsFarmIndex,
            'farmAddress.districtId',
            value,
          );
        }}
        onFocus={() => {
          handleOnFocus('farmAddress.districtId');
        }}
        onBlur={() => {
          handleBlur('farmAddress.districtId');
        }}
      />
      <IntimationText
        message={
          touchedFarm?.farmAddress?.districtId &&
          farmErrors?.farmAddress?.districtId
            ? farmErrors?.farmAddress?.districtId
            : ''
        }
      />
      <InputField
        editable={false}
        label="Farm Address - State"
        isRequired
        placeholder="Enter State"
        placeholderTextColor={COLORS.gray_1}
        value={farmValues?.farmAddress?.stateName ?? ''}
        // value={cityDetails?.stateName ?? ''}
        onChange={value => {
          onChangeTextInput(farmDetailsFarmIndex, 'farmAddress.stateId', value);
        }}
        onFocus={() => {
          handleOnFocus('farmAddress.stateId');
        }}
        onBlur={() => {
          handleBlur('farmAddress.stateId');
        }}
      />
      <IntimationText
        message={
          touchedFarm?.farmAddress?.stateId && farmErrors?.farmAddress?.stateId
            ? farmErrors?.farmAddress?.stateId
            : ''
        }
      />

      <CustomDropdown
        disable={findFieldStatusForFarmerDetails(
          statusOfField?.farmDetails,
          formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
        )}
        label="Farm 1 Group"
        placeholder="Select Farm Group"
        data={
          Array.isArray(dropDownOptions?.farm_group)
            ? dropDownOptions?.farm_group
            : []
        }
        labelField="name"
        valueField="beValue"
        value={farmValues?.farm1Group ?? ''}
        onFocus={() => {
          handleOnFocus('farm1Group');
        }}
        onBlur={() => {
          handleBlur('farm1Group');
        }}
        onChange={item => {
          onChangeTextInput(farmDetailsFarmIndex, 'farm1Group', item?.beValue);
        }}
      />
      <IntimationText
        message={
          touchedFarm?.farm1Group && farmErrors?.farm1Group
            ? farmErrors?.farm1Group
            : ''
        }
        type={'error'}
      />

      <CustomDropdown
        disable={findFieldStatusForFarmerDetails(
          statusOfField?.farmDetails,
          formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
        )}
        isRequired
        label="Collection Center Name"
        placeholder="Select Collection Center"
        data={Array.isArray(collectionCenters) ? collectionCenters : []}
        value={farmValues?.collectionCenterName ?? ''}
        onFocus={() => {
          handleOnFocus('collectionCenterName');
        }}
        onBlur={() => {
          handleBlur('collectionCenterName');
        }}
        labelField="collectionCenterName"
        valueField="collectionCenterName"
        onChange={item => {
          onChangeTextInput(
            farmDetailsFarmIndex,
            'collectionCenterId',
            item?.collectionCenterID,
          );
          onChangeTextInput(
            farmDetailsFarmIndex,
            'collectionCenterName',
            item?.collectionCenterName,
          );
          getTraceFarmerDetailsById(item?.collectionCenterID);
        }}
      />
      <IntimationText
        message={
          touchedFarm?.collectionCenterName && farmErrors?.collectionCenterName
            ? farmErrors?.collectionCenterName
            : ''
        }
        type={'error'}
      />

      <InputField
        label="Collection Center ID"
        placeholder="Collection Center ID"
        placeholderTextColor={COLORS.gray_1}
        editable={false}
        value={farmValues?.collectionCenterId ?? ''}
        onFocus={() => {
          handleOnFocus('collectionCenterId');
        }}
        onBlur={() => {
          handleBlur('collectionCenterId');
        }}
        onChange={value => {
          onChangeTextInput(farmDetailsFarmIndex, 'collectionCenterId', value);
        }}
      />
      <IntimationText
        message={
          touchedFarm?.collectionCenterId && farmErrors?.collectionCenterId
            ? farmErrors?.collectionCenterId
            : ''
        }
        type={'error'}
      />

      <CustomDropdown
        disable={findFieldStatusForFarmerDetails(
          statusOfField?.farmDetails,
          formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
        )}
        isRequired
        label="Do This Farmer Still Supply To This Collection Centre?"
        placeholder="Select "
        data={
          Array.isArray(
            dropDownOptions?.do_this_farmer_still_supply_to_thisCollection_center,
          )
            ? dropDownOptions?.do_this_farmer_still_supply_to_thisCollection_center
            : []
        }
        labelField="name"
        valueField="beValue"
        value={farmValues?.doThisFamerStillSuppliestheCollectionCenter ?? ''}
        onFocus={() => {
          handleOnFocus('doThisFamerStillSuppliestheCollectionCenter');
        }}
        onBlur={() => {
          handleBlur('doThisFamerStillSuppliestheCollectionCenter');
        }}
        onChange={item => {
          onChangeTextInput(
            farmDetailsFarmIndex,
            'doThisFamerStillSuppliestheCollectionCenter',
            item?.beValue,
          );
        }}
      />
      <IntimationText
        message={
          touchedFarm?.doThisFamerStillSuppliestheCollectionCenter &&
          farmErrors?.doThisFamerStillSuppliestheCollectionCenter
            ? farmErrors?.doThisFamerStillSuppliestheCollectionCenter
            : ''
        }
        type={'error'}
      />

      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="Land Title Area(Hectares)"
        placeholder="Enter Land Title Area"
        keyboardType="numeric"
        placeholderTextColor={COLORS.gray_1}
        value={farmValues?.landTitleArea ?? ''}
        onFocus={() => {
          handleOnFocus('landTitleArea');
        }}
        onBlur={() => {
          handleBlur('landTitleArea');
        }}
        onChange={value => {
          const sanitizedValue = value.replace(/[^0-9.]/g, '');
          onChangeTextInput(
            farmDetailsFarmIndex,
            'landTitleArea',
            sanitizedValue,
          );
        }}
      />
      <IntimationText
        message={
          touchedFarm?.landTitleArea && farmErrors?.landTitleArea
            ? farmErrors?.landTitleArea
            : ''
        }
        type={'error'}
      />

      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="Registered Area(Hectares)"
        placeholder=" Enter Registered Area"
        placeholderTextColor={COLORS.gray_1}
        keyboardType="numeric"
        value={farmValues?.registeredArea ?? ''}
        onFocus={() => {
          handleOnFocus('registeredArea');
        }}
        onBlur={() => {
          handleBlur('registeredArea');
        }}
        onChange={value => {
          onChangeTextInput(farmDetailsFarmIndex, 'registeredArea', value);
        }}
      />
      <IntimationText
        message={
          touchedFarm?.registeredArea && farmErrors?.registeredArea
            ? farmErrors?.registeredArea
            : ''
        }
        type={'error'}
      />

      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="Status of Land Use In Land Title"
        placeholder="Enter Status of Land Use In Land Title"
        placeholderTextColor={COLORS.gray_1}
        value={farmValues?.statusOfLandUseInLandTitle ?? ''}
        onFocus={() => {
          handleOnFocus('statusOfLandUseInLandTitle');
        }}
        onBlur={() => {
          handleBlur('statusOfLandUseInLandTitle');
        }}
        onChange={value => {
          onChangeTextInput(
            farmDetailsFarmIndex,
            'statusOfLandUseInLandTitle',
            value,
          );
        }}
      />
      <IntimationText
        message={
          touchedFarm?.statusOfLandUseInLandTitle &&
          farmErrors?.statusOfLandUseInLandTitle
            ? farmErrors?.statusOfLandUseInLandTitle
            : ''
        }
        type={'error'}
      />
      <ActionField
        rightTouchDisable={findFieldStatusForFarmerDetails(
          statusOfField?.farmDetails,
          formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
        )}
        isRequired
        label="Date of Land Registered"
        value={
          farmValues?.yearOfRegistered
            ? new Date(farmValues?.yearOfRegistered ?? '').toLocaleDateString()
            : ''
        }
        placeholder="Select Date of Land Registered"
        rightIcon={<Calendar />}
        rightIconOnpress={() => {
          setShowDatePicker(true);
        }}
      />
      <IntimationText
        message={
          touchedFarm?.yearOfRegistered && farmErrors?.yearOfRegistered
            ? farmErrors?.yearOfRegistered
            : ''
        }
        type={'error'}
      />
      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="Entrance Co-ordinates(Latitude)"
        placeholder="Entrance Co-ordinates(Latitude)"
        placeholderTextColor={COLORS.gray_1}
        value={farmValues?.entranceCoOrdinateLatitude ?? ''}
        onFocus={() => {
          handleOnFocus('entranceCoOrdinateLatitude');
        }}
        onBlur={() => {
          handleBlur('entranceCoOrdinateLatitude');
        }}
        onChange={value => {
          onChangeTextInput(
            farmDetailsFarmIndex,
            'entranceCoOrdinateLatitude',
            value,
          );
        }}
        rightIcon={<Gps />}
      />

      <IntimationText
        message={
          touchedFarm?.entranceCoOrdinateLatitude &&
          farmErrors?.entranceCoOrdinateLatitude
            ? farmErrors?.entranceCoOrdinateLatitude
            : ''
        }
        type={'error'}
      />
      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="Entrance Co-ordinates(Longitude)"
        placeholder="Entrance Co-ordinates(Longitude)"
        placeholderTextColor={COLORS.gray_1}
        value={farmValues?.entranceCoOrdinateLongitude ?? ''}
        onFocus={() => {
          handleOnFocus('entranceCoOrdinateLongitude');
        }}
        onBlur={() => {
          handleBlur('entranceCoOrdinateLongitude');
        }}
        onChange={value => {
          onChangeTextInput(
            farmDetailsFarmIndex,
            'entranceCoOrdinateLongitude',
            value,
          );
        }}
        rightIcon={<Gps />}
      />

      <IntimationText
        message={
          touchedFarm?.entranceCoOrdinateLongitude &&
          farmErrors?.entranceCoOrdinateLongitude
            ? farmErrors?.entranceCoOrdinateLongitude
            : ''
        }
        type={'error'}
      />
      {!findFieldStatusForFarmerDetails(
        statusOfField?.farmDetails,
        formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
      ) && (
        <TouchableOpacity
          onPress={() => {
            dispatch(updateLoading(true));
            getCurrentLocation();
          }}
          style={styles.fetchGPSButton}>
          <LocationPin />
          <Text style={styles.fetchButtonLabel}>Fetch GPS</Text>
        </TouchableOpacity>
      )}
      <View>
        <Text style={styles.labelStyle}>KML Shapefile Availability</Text>
        <RadioButton
          isDisabled={findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )}
          labelField="name"
          valueField="beValue"
          data={dropDownOptions?.KML_shapefile_availability ?? []}
          value={farmValues?.kmlshapeFileAvailability ?? ''}
          onChangeValue={(item: any) => {
            handleOnFocus('kmlshapeFileAvailability');
            onChangeTextInput(
              farmDetailsFarmIndex,
              'kmlshapeFileAvailability',
              item?.beValue,
            );
          }}
          style={styles.radioBtn}
        />
      </View>
      <IntimationText
        message={
          touchedFarm?.kmlshapeFileAvailability &&
          farmErrors?.kmlshapeFileAvailability
            ? farmErrors?.kmlshapeFileAvailability
            : ''
        }
        type={'error'}
      />
      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="First Year Planting"
        placeholder="Enter First Year Planting"
        placeholderTextColor={COLORS.gray_1}
        value={farmValues?.firstYearPlanting ?? ''}
        keyboardType="numeric"
        onFocus={() => {
          handleOnFocus('firstYearPlanting');
        }}
        onBlur={() => {
          handleBlur('firstYearPlanting');
        }}
        onChange={value => {
          onChangeTextInput(farmDetailsFarmIndex, 'firstYearPlanting', value);
        }}
      />
      <IntimationText
        message={
          touchedFarm?.firstYearPlanting && farmErrors?.firstYearPlanting
            ? farmErrors?.firstYearPlanting
            : ''
        }
        type={'error'}
      />

      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="First Year Land Development"
        placeholder="Enter First Year Land Development"
        placeholderTextColor={COLORS.gray_1}
        value={farmValues?.firstYearLandDevelopment ?? ''}
        keyboardType="numeric"
        onFocus={() => {
          handleOnFocus('firstYearLandDevelopment');
        }}
        onBlur={() => {
          handleBlur('firstYearLandDevelopment');
        }}
        onChange={value => {
          onChangeTextInput(
            farmDetailsFarmIndex,
            'firstYearLandDevelopment',
            value,
          );
        }}
      />
      <IntimationText
        message={
          touchedFarm?.firstYearLandDevelopment &&
          farmErrors?.firstYearLandDevelopment
            ? farmErrors?.firstYearLandDevelopment
            : ''
        }
        type={'error'}
      />

      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="Previous Planting"
        placeholder="Enter Previous Planting"
        placeholderTextColor={COLORS.gray_1}
        value={farmValues?.previousPlanting ?? ''}
        onFocus={() => {
          handleOnFocus('previousPlanting');
        }}
        onBlur={() => {
          handleBlur('previousPlanting');
        }}
        onChange={value => {
          onChangeTextInput(farmDetailsFarmIndex, 'previousPlanting', value);
        }}
      />
      <IntimationText
        message={
          touchedFarm?.previousPlanting && farmErrors?.previousPlanting
            ? farmErrors?.previousPlanting
            : ''
        }
        type={'error'}
      />

      <View>
        <Text style={styles.labelStyle}>History Use Of Fire</Text>
        <RadioButton
          isDisabled={findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )}
          labelField="name"
          valueField="beValue"
          data={dropDownOptions?.history_use_of_fire ?? []}
          value={farmValues?.historyUseOfFire ?? ''}
          onChangeValue={(item: any) => {
            handleOnFocus('historyUseOfFire');
            onChangeTextInput(
              farmDetailsFarmIndex,
              'historyUseOfFire',
              item?.beValue,
            );
          }}
          style={styles.radioBtn}
        />
      </View>
      <IntimationText
        message={
          touchedFarm?.historyUseOfFire && farmErrors?.historyUseOfFire
            ? farmErrors?.historyUseOfFire
            : ''
        }
        type={'error'}
      />

      <InputField
        editable={
          !findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )
        }
        label="1st Year Of Planted Oil Palm"
        placeholder="Enter 1st Year Of Planted Oil Palm"
        placeholderTextColor={COLORS.gray_1}
        value={farmValues?.firstYearOfPlantedOilPalm ?? ''}
        keyboardType="numeric"
        onFocus={() => {
          handleOnFocus('firstYearOfPlantedOilPalm');
        }}
        onBlur={() => {
          handleBlur('firstYearOfPlantedOilPalm');
        }}
        onChange={value => {
          onChangeTextInput(
            farmDetailsFarmIndex,
            'firstYearOfPlantedOilPalm',
            value,
          );
        }}
      />
      <IntimationText
        message={
          touchedFarm?.firstYearOfPlantedOilPalm &&
          farmErrors?.firstYearOfPlantedOilPalm
            ? farmErrors?.firstYearOfPlantedOilPalm
            : ''
        }
        type={'error'}
      />

      <View>
        <Text style={styles.labelStyle}>History Use Of Banned Chemicals</Text>
        <RadioButton
          isDisabled={findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )}
          labelField="name"
          valueField="beValue"
          data={dropDownOptions?.history_use_of_banned_Chemical}
          value={farmValues?.historyUseOfBannedChemical ?? ''}
          onChangeValue={(item: any) => {
            handleOnFocus('historyUseOfBannedChemical');
            onChangeTextInput(
              farmDetailsFarmIndex,
              'historyUseOfBannedChemical',
              item?.beValue,
            );
          }}
          style={styles.radioBtn}
        />
      </View>
      <IntimationText
        message={
          touchedFarm?.historyUseOfBannedChemical &&
          farmErrors?.historyUseOfBannedChemical
            ? farmErrors?.historyUseOfBannedChemical
            : ''
        }
        type={'error'}
      />

      {farmValues?.historyUseOfBannedChemical == 'yes' && (
        <>
          (
          <InputField
            editable={
              !findFieldStatusForFarmerDetails(
                statusOfField?.farmDetails,
                formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
              )
            }
            label="Type of Chemical (Active Ingredient)"
            placeholder="Enter Type of Chemical (Active Ingredient"
            placeholderTextColor={COLORS.gray_1}
            value={farmValues?.typeOfChemicalUsed ?? ''}
            onFocus={() => {
              handleOnFocus('typeOfChemicalUsed');
            }}
            onBlur={() => {
              handleBlur('typeOfChemicalUsed');
            }}
            onChange={value => {
              onChangeTextInput(
                farmDetailsFarmIndex,
                'typeOfChemicalUsed',
                value,
              );
            }}
          />
          <IntimationText
            message={
              touchedFarm?.typeOfChemicalUsed && farmErrors?.typeOfChemicalUsed
                ? farmErrors?.typeOfChemicalUsed
                : ''
            }
            type={'error'}
          />
          )
        </>
      )}

      <CustomDropdown
        disable={findFieldStatusForFarmerDetails(
          statusOfField?.farmDetails,
          formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
        )}
        label="Topography"
        placeholder="Select Topography"
        data={
          Array.isArray(dropDownOptions?.topography)
            ? dropDownOptions?.topography
            : []
        }
        labelField="name"
        valueField="beValue"
        value={farmValues?.topography ?? ''}
        onFocus={() => {
          handleOnFocus('topography');
        }}
        onBlur={() => {
          handleBlur('topography');
        }}
        onChange={item => {
          onChangeTextInput(farmDetailsFarmIndex, 'topography', item?.beValue);
        }}
      />
      <IntimationText
        message={
          touchedFarm?.topography && farmErrors?.topography
            ? farmErrors?.topography
            : ''
        }
        type={'error'}
      />

      <CustomDropdown
        disable={findFieldStatusForFarmerDetails(
          statusOfField?.farmDetails,
          formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
        )}
        data={
          Array.isArray(dropDownOptions?.type_of_soil)
            ? dropDownOptions?.type_of_soil
            : []
        }
        labelField="name"
        valueField="beValue"
        label="Type Of Soil(Desktop Verification)"
        placeholder="Select Type of Soil"
        value={farmValues?.typeOfSoilDesktopAssesment ?? ''}
        onFocus={() => {
          handleOnFocus('typeOfSoilDesktopAssesment');
        }}
        onBlur={() => {
          handleBlur('typeOfSoilDesktopAssesment');
        }}
        onChange={item => {
          onChangeTextInput(
            farmDetailsFarmIndex,
            'typeOfSoilDesktopAssesment',
            item?.beValue,
          );
        }}
      />
      <IntimationText
        message={
          touchedFarm?.typeOfSoilDesktopAssesment &&
          farmErrors?.typeOfSoilDesktopAssesment
            ? farmErrors?.typeOfSoilDesktopAssesment
            : ''
        }
        type={'error'}
      />

      <CustomDropdown
        disable={findFieldStatusForFarmerDetails(
          statusOfField?.farmDetails,
          formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
        )}
        data={
          Array.isArray(dropDownOptions?.type_of_soil)
            ? dropDownOptions?.type_of_soil
            : []
        }
        labelField="name"
        valueField="beValue"
        label="Type Of Soil(Field Verification)"
        placeholder="Select Type of Soil"
        value={farmValues?.typeOfSoilFieldAssessment ?? ''}
        onFocus={() => {
          handleOnFocus('typeOfSoilFieldAssessment');
        }}
        onBlur={() => {
          handleBlur('typeOfSoilFieldAssessment');
        }}
        onChange={item => {
          onChangeTextInput(
            farmDetailsFarmIndex,
            'typeOfSoilFieldAssessment',
            item?.beValue,
          );
        }}
      />
      <IntimationText
        message={
          touchedFarm?.typeOfSoilFieldAssessment &&
          farmErrors?.typeOfSoilFieldAssessment
            ? farmErrors?.typeOfSoilFieldAssessment
            : ''
        }
        type={'error'}
      />

      <View>
        <Text style={styles.labelStyle}>HCV Status</Text>
        <RadioButton
          isDisabled={findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )}
          data={dropDownOptions?.HCV_status ?? []}
          value={farmValues?.hcvStatus ?? ''}
          labelField="name"
          valueField="beValue"
          onChangeValue={(item: any) => {
            handleOnFocus('hcvStatus');
            onChangeTextInput(farmDetailsFarmIndex, 'hcvStatus', item?.beValue);
          }}
          style={styles.radioBtn}
        />
      </View>
      <IntimationText
        message={
          touchedFarm?.hcvStatus && farmErrors?.hcvStatus
            ? farmErrors?.hcvStatus
            : ''
        }
        type={'error'}
      />

      {farmValues?.hcvStatus == 'yes' && (
        <>
          <CustomDropdown
            disable={findFieldStatusForFarmerDetails(
              statusOfField?.farmDetails,
              formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
            )}
            isRequired
            label="HCV Type"
            placeholder="Select HCV Type"
            data={
              Array.isArray(dropDownOptions?.HVC_type)
                ? dropDownOptions?.HVC_type
                : []
            }
            labelField="name"
            valueField="beValue"
            value={farmValues?.typeOfHcv ?? ''}
            onFocus={() => {
              handleOnFocus('typeOfHcv');
            }}
            onBlur={() => {
              handleBlur('typeOfHcv');
            }}
            onChange={item => {
              onChangeTextInput(
                farmDetailsFarmIndex,
                'typeOfHcv',
                item?.beValue,
              );
            }}
          />
          <IntimationText
            message={
              touchedFarm?.typeOfHcv && farmErrors?.typeOfHcv
                ? farmErrors?.typeOfHcv
                : ''
            }
            type={'error'}
          />
        </>
      )}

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
          farmValues?.yearOfRegistered
            ? moment(farmValues?.yearOfRegistered).toDate()
            : new Date()
        }
        display="inline"
      />
    </View>
  );
};

export default FarmDetails;
