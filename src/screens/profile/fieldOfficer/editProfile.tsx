// core
import {types} from '@react-native-documents/picker';
import React, {useEffect, useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS} from '../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  FieldOfficer_EditProfileRouteProp,
  NavigationProp,
} from '../../../routes';

// utility
import {formatString} from '../../../utility/common';
import {documentPicker} from '../../../utility/documentPicker';

// redux
import {useAppDispatch} from '../../../redux/hooks';
import {
  fileUploadRequest,
  getParticipantDropdownListRequest,
} from '../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';
import {
  getCityTownRequest,
  getDistrictStateFromLocation,
  updateProfileRequest,
} from '../../../redux/slices/commonSlice';

// svg icons
import Edit from '../../../assets/svg/training/edit_2.svg';
import PlaceholderProfileImg from '../../../assets/svg/training/placeholderProfileImg.svg';

// custom components
import BaseContainer from '../../../components/baseContainer';
import Button from '../../../components/button';
import CustomDropdown from '../../../components/dropdown';
import {NavigationHeader} from '../../../components/header';
import InputField from '../../../components/inputField';
import {showToast} from '../../../components/toastMessage';

const FieldOfficer_EditProfile: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<FieldOfficer_EditProfileRouteProp>();
  const userDetails = route?.params?.data;

  // State
  const [participantDetails, setParticipantDetails] = useState({
    image: userDetails?.profilePicUrl ?? '',
    s3Key: '',
    name: userDetails?.name ?? '',
    designation: userDetails?.designation ?? '',
    pillar: userDetails?.pillar ?? '',
    email: userDetails?.email ?? '',
    mobileNo: userDetails?.mobile ?? '',
    gender: userDetails?.gender ?? '',
    bloodGroup: userDetails?.bloodGroup ?? '',
    streetName: userDetails?.address?.street ?? '',
    cityTown: userDetails?.address?.cityTown?.id ?? '',
    zipcode: userDetails?.address?.streetzipcode ?? '',
  });
  const [genderList, setGenderList] = useState([]);
  const [cityList, setCityList] = useState([]);
  const [districtId, setDistrictId] = useState();
  const [stateId, setStateId] = useState();

  const getDropdownValues = () => {
    dispatch(
      getParticipantDropdownListRequest({
        data: {},
        async callBack(response: any) {
          const gender = response?.gender?.map(
            ({name, beValue}: {name: string; beValue: string}) => ({
              value: beValue,
              label: name,
            }),
          );
          setGenderList(gender);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const getStateAndDistrict = (locationName: string) => {
    dispatch(
      getDistrictStateFromLocation({
        data: {
          locationName,
        },
        async callBack(response: any) {
          if (response?.districtId && response?.stateId) {
            setDistrictId(response?.districtId);
            setStateId(response?.stateId);
          }
        },

        async errCallBack(error: any) {
          console.error('Error fetching location', error);
        },
      }),
    );
  };

  const getCityTownValues = () => {
    dispatch(
      getCityTownRequest({
        data: {
          order: 'ASC',
          page: 1,
        },
        async callBack(response: any) {
          const cities = response?.data
            .filter((item: any) => item.activeStatus)
            .map((item: any) => ({label: item.name, value: item.id}));
          setCityList(cities);
          if (userDetails?.address?.cityTown?.id) {
            const findCityName: any = cities?.find(
              (item: any) => item?.value == userDetails?.address?.cityTown?.id,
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

  const pickImage = async () => {
    try {
      const pickedFile = await documentPicker([types.images]);
      if (pickedFile) {
        const formData = new FormData();
        formData.append('files', pickedFile);
        formData.append('duration', 1);

        dispatch(
          fileUploadRequest({
            data: formData,
            async callBack(response: any) {
              setParticipantDetails(prev => ({
                ...prev,
                image: response?.successRes?.[0]?.url,
                s3Key: response?.successRes?.[0]?.key,
              }));
            },
            async errCallBack(error: any) {
              showToast('error', 'File upload failed', '');
            },
          }),
        );
      }
    } catch (error) {
      console.log('Error picking file:', error);
      showToast('error', 'Error picking file', '');
    }
  };

  const handleSubmit = () => {
    const payload = {
      name: participantDetails?.name,
      email: participantDetails?.email,
      mobile: participantDetails?.mobileNo,
      profilePic: participantDetails?.s3Key,
      gender: participantDetails?.gender,
      bloodGroup: participantDetails?.bloodGroup,
      address: {
        street: participantDetails?.streetName,
        cityTownId: participantDetails?.cityTown,
        districtId: districtId,
        stateId: stateId,
        pincode: participantDetails?.zipcode,
      },
    };

    dispatch(
      updateProfileRequest({
        data: payload,
        async callBack(response: any) {
          showToast('success', response?.message, '');
          navigation.goBack();
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  };

  useEffect(() => {
    getDropdownValues();
    getCityTownValues();
  }, []);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Edit Profile" navigation={navigation} />
      }
      bodyChildren={
        <View style={{flex: 1}}>
          <KeyboardAwareScrollView
            style={styles.container}
            contentContainerStyle={styles.bodyContentContainer}
            extraScrollHeight={0}
            keyboardShouldPersistTaps="handled"
            enableOnAndroid={true}>
            <View>
              <View style={styles.imageContainer}>
                <Text style={styles.labelStyle}>Profile Image</Text>
                <View>
                  {participantDetails?.image ? (
                    <FastImage
                      source={{
                        uri: participantDetails?.image,
                        priority: FastImage.priority.high,
                        cache: FastImage.cacheControl.immutable,
                      }}
                      style={styles.profileImage_1}
                    />
                  ) : (
                    <View style={styles.profileImage_1}>
                      <PlaceholderProfileImg />
                    </View>
                  )}
                  <TouchableOpacity
                    activeOpacity={0.5}
                    hitSlop={15}
                    style={styles.editIconContainer_1}
                    onPress={() => pickImage()}>
                    <Edit />
                  </TouchableOpacity>
                </View>
              </View>
              <InputField
                label="Name"
                placeholder="Name"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.name}
                editable={false}
              />

              <InputField
                label="Designation"
                placeholder="Designation"
                placeholderTextColor={COLORS.gray_1}
                value={formatString(participantDetails?.designation)}
                editable={false}
              />

              <InputField
                label="Pillar"
                placeholder="Pillar"
                placeholderTextColor={COLORS.gray_1}
                value={formatString(participantDetails?.pillar)}
                editable={false}
              />

              <InputField
                label="Email"
                placeholder="Email"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.email}
                editable={false}
              />

              <InputField
                label="Contact Number"
                keyboardType="numeric"
                placeholder="Contact Number"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.mobileNo}
                editable={false}
              />

              <CustomDropdown
                label="Gender"
                placeholder="Select Gender"
                data={genderList}
                value={participantDetails?.gender}
                disable={true}
              />

              <InputField
                label="Blood Group"
                placeholder="Enter Blood Group"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.bloodGroup}
                onChange={value => {
                  setParticipantDetails(prev => ({...prev, bloodGroup: value}));
                }}
              />

              <InputField
                label="Street Name"
                placeholder="Street Name"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.streetName}
                onChange={value => {
                  setParticipantDetails(prev => ({...prev, streetName: value}));
                }}
              />

              <CustomDropdown
                label="City/Town"
                placeholder="Select City/Town"
                data={cityList}
                search
                value={participantDetails?.cityTown}
                onChange={item => {
                  setParticipantDetails(prev => ({
                    ...prev,
                    cityTown: item?.value,
                  }));
                  getStateAndDistrict(item?.label);
                }}
                iconStyle={{tintColor: COLORS.green_1}}
              />

              <InputField
                label="Zipcode"
                placeholder="Enter Zipcode"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.zipcode}
                onChange={value => {
                  setParticipantDetails(prev => ({...prev, zipcode: value}));
                }}
              />
            </View>
          </KeyboardAwareScrollView>
          <View style={styles.btnContainer}>
            <Button label="Submit" onPress={() => handleSubmit()} />
          </View>
        </View>
      }
    />
  );
};

export default FieldOfficer_EditProfile;
