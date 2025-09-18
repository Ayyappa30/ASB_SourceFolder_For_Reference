// core
import React, {useEffect, useState} from 'react';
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
import {useAppDispatch, useAppSelector} from '../../../../../redux/hooks';
import {
  getTVDistrictStateFromLocation,
  getTVLocationsListRequest,
} from '../../../../../redux/slices/main/fieldOfficer/trace/ttpDataSlice';
import {disableTraceInputFields} from '../../../../../utility/common';

interface AddressDetailsProps {
  formik: FormikProps<FormType>;
  statusOfField: any;
  isCC?: boolean;
}

const AddressDetails: React.FC<AddressDetailsProps> = ({
  formik,
  statusOfField,
  isCC = false,
}) => {
  const role = useAppSelector(state => state?.common?.role);

  const [cityDetails, setCityDetails] = useState<any>(null);

  // touched values
  const {
    building: buildingTouched,
    street: streetTouched,
    cityTownId: cityTouched,
    districtId: districtTouched,
    stateId: stateTouched,
  } = formik.touched.farmerDetails?.homeAddress || {};

  // formikErrors
  const {
    building: buildingError,
    street: streetError,
    cityTownId: cityError,
    districtId: disctrictError,
    stateId: stateError,
  } = formik.errors.farmerDetails?.homeAddress || {};

  const {building, street, cityTownId} =
    formik.values.farmerDetails?.homeAddress || {};

  // local states
  const [cityList, setCityList] = useState([]);

  const dispatch = useAppDispatch();

  useEffect(() => {
    getCities();
  }, []);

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
            .map((item: any) => ({label: item.name, value: item.id}));
          setCityList(cities);
          if (cityTownId) {
            const findCityName: any = cities?.find(
              (item: any) => item?.value == cityTownId,
            );
            if (findCityName?.value) {
              getStateAndDistrict(findCityName?.label);
            }
          }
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
          if (response?.districtId && response?.stateId) {
            setCityDetails(response);
            formik.setFieldValue(
              'farmerDetails.homeAddress.districtId',
              response?.districtId,
            );
            formik.setFieldValue(
              'farmerDetails.homeAddress.stateId',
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

  const findFieldStatusForFarmerDetails = (data: any) => {
    let disabled = false;
    if (isCC) {
      return true;
    }
    if (
      !disableTraceInputFields(role) &&
      data?.farmerDetails?.adressCompletionRate == 100
    ) {
      disabled = true;
    }
    return disabled;
  };

  return (
    <View style={styles.flex_1}>
      <Text style={styles.formTitle}>Address Details</Text>
      <InputField
        editable={!findFieldStatusForFarmerDetails(statusOfField)}
        label="Home Address - Plot/Building Number"
        placeholder="Home Address - Plot/Building Number"
        placeholderTextColor={COLORS.gray_1}
        value={building}
        onFocus={() => {
          formik.setFieldTouched('farmerDetails.homeAddress.building', true);
        }}
        onBlur={() => {
          formik.handleBlur('farmerDetails.homeAddress.building');
        }}
        onChange={value => {
          formik.setFieldValue('farmerDetails.homeAddress.building', value);
        }}
      />
      <IntimationText
        message={buildingTouched && buildingError ? buildingError : ''}
        type={'error'}
      />

      <InputField
        editable={!findFieldStatusForFarmerDetails(statusOfField)}
        label="Home Address - Street"
        placeholder="Home Address - Street"
        placeholderTextColor={COLORS.gray_1}
        value={street}
        onFocus={() => {
          formik.setFieldTouched('farmerDetails.homeAddress.street', true);
        }}
        onBlur={() => {
          formik.handleBlur('farmerDetails.homeAddress.street');
        }}
        onChange={value => {
          formik.setFieldValue('farmerDetails.homeAddress.street', value);
        }}
      />
      <IntimationText
        message={streetTouched && streetError ? streetError : ''}
        type={'error'}
      />

      <CustomDropdown
        disable={findFieldStatusForFarmerDetails(statusOfField)}
        label="Home Address - City/Town/Mukim"
        placeholder="Select City/Town/Mukim"
        data={cityList}
        value={cityTownId}
        onFocus={() => {
          formik.setFieldTouched('farmerDetails.homeAddress.cityTownId', true);
        }}
        onBlur={() => {
          formik.handleBlur('farmerDetails.homeAddress.cityTownId');
        }}
        onChange={item => {
          formik.setFieldValue(
            'farmerDetails.homeAddress.cityTownId',
            item?.value,
          );
          getStateAndDistrict(item?.label);
        }}
      />
      <IntimationText
        message={cityTouched && cityError ? cityError : ''}
        type={'error'}
      />

      <InputField
        editable={false}
        label="Home Address - District"
        placeholder="Enter District"
        placeholderTextColor={COLORS.gray_1}
        value={cityDetails?.districtName ?? ''}
        onChange={value => {}}
      />
      <IntimationText
        message={districtTouched && disctrictError ? disctrictError : ''}
        type={'error'}
      />

      <InputField
        editable={false}
        label="Home Address - State"
        placeholder="Enter State"
        placeholderTextColor={COLORS.gray_1}
        value={cityDetails?.stateName ?? ''}
        onChange={value => {}}
      />
      <IntimationText
        message={stateTouched && stateError ? stateError : ''}
        type={'error'}
      />
    </View>
  );
};

export default AddressDetails;
