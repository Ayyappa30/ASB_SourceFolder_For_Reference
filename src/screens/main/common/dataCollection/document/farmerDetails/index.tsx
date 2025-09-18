import {FormikHelpers, useFormik} from 'formik';
import React, {useCallback} from 'react';
import {ScrollView, Text, View} from 'react-native';

import {useFocusEffect} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CustomDropdown from '../../../../../../components/dropdown';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import {showToast} from '../../../../../../components/toastMessage';
import {useAppSelector} from '../../../../../../redux/hooks';
import {
  getDataCollectionFarmerByID,
  updateDataCollectionFarmerByID,
} from '../../../../../../redux/slices/main/fieldOfficer/cc/dataCollectionModuleSlice';
import {COLORS, FONTS} from '../../../../../../themes';
import {initialFarmerState} from '../../intialValues';
import {FarmerDetailsFormValues} from '../../types';
import {styles} from './styles';

const CC_DataCollectionFarmerDetails: React.FC = ({navigation}: any) => {
  const dropDownOptions = useAppSelector(state => state.common.dropDownOptions);
  const dispatch = useDispatch();

  // Formik hook
  const formik = useFormik<FarmerDetailsFormValues>({
    initialValues: initialFarmerState,
    onSubmit: (
      values: FarmerDetailsFormValues,
      helpers: FormikHelpers<FarmerDetailsFormValues>,
    ) => {
      // handle submit
      handleSubmit(values);
      console.log('Form values:', values);
    },
  });
  const getFarmerDetails = () => {
    dispatch(
      getDataCollectionFarmerByID({
        id: 1,
        async callBack(response: any) {
          console.log('getCCDataCollectionFarmerListRequest', response);
        },
        async errCallBack(response: any) {
          console.log('errr', response);
        },
      }),
    );
  };
  useFocusEffect(
    useCallback(() => {
      getFarmerDetails();
    }, []),
  );
  const handleSubmit = async (values: FarmerDetailsFormValues) => {
    const payload = {
      ...values,
      farmerDetailsId: 1,
      status: 'draft',
    };
    dispatch(
      updateDataCollectionFarmerByID({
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

  // Update function
  const updateField = <K extends keyof FarmerDetailsFormValues>(
    field: K,
    value: FarmerDetailsFormValues[K],
  ) => {
    formik.setFieldValue(field, value);
  };
  function handleOnFocus(fieldName: string) {
    formik.setFieldTouched(fieldName, true, false);
  }
  function handleBlur(fieldName: string) {
    formik.setFieldTouched(fieldName, true);
  }
  console.log('dropDownOptions', dropDownOptions);

  return (
    <BaseContainer
      headerChild={
        <NavigationHeader title={'Farmer Details'} navigation={navigation} />
      }
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      bodyChildren={
        <View>
          <ScrollView>
            <View style={styles.container}>
              <InputField
                label="Farmer ID"
                placeholder="Farmer ID"
                placeholderTextColor={COLORS.gray_1}
                value={''}
                editable={false}
              />

              <InputField
                label="Land owner Name"
                placeholder="Enter Land owner Name"
                value={''}
                placeholderTextColor={COLORS.gray_1}
                editable={false}
                onChange={value => {}}
              />
              <InputField
                label="PERTANIAGA Membership fee"
                placeholder="Enter PERTANIAGA Membership fee"
                placeholderTextColor={COLORS.gray_1}
                value={formik.values?.pertaniagaMembershipFee ?? ''}
                onChange={value => {
                  updateField('pertaniagaMembershipFee', value);
                }}
              />
              <CustomDropdown
                label="PERTANIAGA Membership Category"
                placeholder="Select PERTANIAGA Membership Category"
                labelField="name"
                valueField="beValue"
                data={
                  Array.isArray(dropDownOptions?.Pertaniaga_Membership_Category)
                    ? dropDownOptions?.Pertaniaga_Membership_Category
                    : []
                }
                value={formik.values?.pertaniagaMembershipCategory ?? ''}
                onFocus={() => {
                  handleOnFocus('pertaniagaMembershipCategory');
                }}
                onBlur={() => {
                  handleBlur('pertaniagaMembershipCategory');
                }}
                onChange={item => {
                  updateField('pertaniagaMembershipCategory', item?.beValue);
                }}
              />

              <CustomDropdown
                label="IC Availability"
                placeholder="Select IC Availability"
                labelField="name"
                valueField="beValue"
                data={
                  Array.isArray(dropDownOptions?.I_C__Availability)
                    ? dropDownOptions?.I_C__Availability
                    : []
                }
                value={formik.values?.icAvailability ?? ''}
                onFocus={() => {
                  handleOnFocus('icAvailability');
                }}
                onBlur={() => {
                  handleBlur('icAvailability');
                }}
                onChange={item => {
                  updateField('icAvailability', item?.beValue);
                }}
              />
              <CustomDropdown
                label="Death Certificate Availability"
                placeholder="Select Death Certificate Availability"
                labelField="name"
                valueField="beValue"
                data={
                  Array.isArray(dropDownOptions?.Death_Certificate_Availability)
                    ? dropDownOptions?.Death_Certificate_Availability
                    : []
                }
                value={formik.values?.deathCertificateAvailability ?? ''}
                onFocus={() => {
                  handleOnFocus('deathCertificateAvailability');
                }}
                onBlur={() => {
                  handleBlur('deathCertificateAvailability');
                }}
                onChange={item => {
                  updateField('deathCertificateAvailability', item?.beValue);
                }}
              />
              <CustomDropdown
                label="ISHF Declaration Form Availability"
                placeholder="Select ISHF Declaration Form Availability"
                labelField="name"
                valueField="beValue"
                data={
                  Array.isArray(
                    dropDownOptions?.ISHF_Declaration_Form_Availability,
                  )
                    ? dropDownOptions?.ISHF_Declaration_Form_Availability
                    : []
                }
                value={formik.values?.ishfDeclarationFormAvailability ?? ''}
                onFocus={() => {
                  handleOnFocus('ishfDeclarationFormAvailability');
                }}
                onBlur={() => {
                  handleBlur('ishfDeclarationFormAvailability');
                }}
                onChange={item => {
                  updateField('ishfDeclarationFormAvailability', item?.beValue);
                }}
              />
              <CustomDropdown
                label="PERTANIAGA Membership Form Availability"
                placeholder="PERTANIAGA Membership Form Availability"
                labelField="name"
                valueField="beValue"
                data={
                  Array.isArray(
                    dropDownOptions?.PERTANIAGA_Membership_Form_Availability,
                  )
                    ? dropDownOptions?.PERTANIAGA_Membership_Form_Availability
                    : []
                }
                value={
                  formik.values?.pertaniagaMembershipFormAvailability ?? ''
                }
                onFocus={() => {
                  handleOnFocus('pertaniagaMembershipFormAvailability');
                }}
                onBlur={() => {
                  handleBlur('pertaniagaMembershipFormAvailability');
                }}
                onChange={item => {
                  updateField(
                    'pertaniagaMembershipFormAvailability',
                    item?.beValue,
                  );
                }}
              />

              <InputField
                label="Owner IC Number"
                placeholder="Enter Owner IC Number"
                placeholderTextColor={COLORS.gray_1}
                value={''}
                editable={false}
              />
              <InputField
                label="Owner Contact Number"
                placeholder="Enter Owner Contact Number"
                placeholderTextColor={COLORS.gray_1}
                value={''}
                editable={false}
              />

              <CustomDropdown
                label="Owner Occupation"
                placeholder="Select Owner Occupation"
                labelField="name"
                valueField="beValue"
                data={
                  Array.isArray(dropDownOptions?.Owner_Occupation)
                    ? dropDownOptions?.Owner_Occupation
                    : []
                }
                value={formik.values?.OwnerOccupation ?? ''}
                onFocus={() => {
                  handleOnFocus('OwnerOccupation');
                }}
                onBlur={() => {
                  handleBlur('OwnerOccupation');
                }}
                onChange={item => {
                  updateField('OwnerOccupation', item?.beValue);
                }}
              />
              <Text
                style={[
                  FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
                  {marginTop: 10},
                ]}>{`Owner Home Address`}</Text>
              <View style={styles.addressContainer}>
                <Text style={styles.addressText}>
                  No 9 Jalan Canggih 3, Taman Perindustrian Cemerlang, Ulu
                  Tiram, 81800, Ulu Tiram, Johor
                </Text>
              </View>
            </View>
          </ScrollView>
          <Button
            label="Submit"
            // type="outlined"
            buttonStyle={styles.button}
            onPress={() => {
              formik.handleSubmit();
            }}
          />
        </View>
      }
    />
  );
};

export default CC_DataCollectionFarmerDetails;

const occupation = [
  {name: 'Government Sector', label: 'Government Sector'},
  {name: 'Private Sector', label: 'Private Sector'},
  {name: 'Self Employeed', label: 'Self Employeed'},
  {name: 'Retired', label: 'Retired'},
  {name: 'Not Working', label: 'Not Working'},
  {name: 'Student', label: 'Student'},
];

const category = [
  {
    name: 'Ahli Biasa Pekebun Kecil Sawit',
    label: 'Ahli Biasa Pekebun Kecil Sawit',
  },
  {
    name: 'Ahli Biasa Pembekal Buah Tandan Segar',
    label: 'Ahli Biasa Pembekal Buah Tandan Segar',
  },
  {name: 'Ahli Bersekutu Individu', label: 'Ahli Bersekutu Individu'},
  {name: 'Ahli Bersekutu Korporat', label: 'Ahli Bersekutu Korporat'},
  {name: 'Ahli Kehormat', label: 'Ahli Kehormat'},
];
