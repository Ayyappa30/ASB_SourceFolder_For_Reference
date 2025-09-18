import {types} from '@react-native-documents/picker';
import {t} from 'i18next';
import React, {useEffect, useState} from 'react';
import {
  Keyboard,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// Styles
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_Event_AddParticipantRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {documentPicker} from '../../../../../../utility/documentPicker';
import {
  validateAge,
  validateEmptyField,
  validateICNumber,
  validateMobileNumber,
} from '../../../../../../utility/inputValidations';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  addParticipantRequest,
  extractICNumberRequest,
  fileUploadRequest,
  getCollectionCenterListRequest,
  getOrganisationListRequest,
  getParticipantDropdownListRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';

// SVG Icons
import Close from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';
import Edit from '../../../../../../assets/svg/training/edit_2.svg';
import PlaceHolderProfileImage from '../../../../../../assets/svg/training/placeholderProfileImg.svg';

// Custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import CustomDropdown from '../../../../../../components/dropdown';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import IntimationText from '../../../../../../components/intimationText';
import RadioButton from '../../../../../../components/radioButton';
import {showToast} from '../../../../../../components/toastMessage';

const Diffusion_Event_AddParticipant: React.FC = () => {
  const dispatch = useAppDispatch();

  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_Event_AddParticipantRouteProp>();
  const {id} = route?.params ?? {};

  // States
  const [participantTypes, setParticipantTypes] = useState([]);
  const [participantStatus, setParticipantStatus] = useState([]);
  const [eventModeList, setEventModeList] = useState([]);
  const [genderList, setGenderList] = useState([]);
  const [organisationList, setOrganisationList] = useState([]);
  const [collectionCenterList, setCollectionCenterList] = useState([]);
  const [participantDetails, setParticipantDetails] = useState({
    image: '',
    s3Key: '',
    name: '',
    mobileNo: '',
    age: '',
    ICNo: '',
    gender: '',
    type: '',
    status: '',
    eventParticipation: '',
    organisation: '',
    collectionCentre: '',
    otherCollectionCentre: '',
  });

  const [error, setError] = useState({
    name: '',
    mobileNo: '',
    age: '',
    ICNo: '',
    gender: '',
    type: '',
    status: '',
    eventParticipation: '',
    organisation: '',
    collectionCentre: '',
  });
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);

  const getDropdownValues = () => {
    dispatch(
      getParticipantDropdownListRequest({
        data: {},
        async callBack(response: any) {
          const participants = response?.types_of_participant?.map(
            ({name, beValue}: {name: string; beValue: string}) => ({
              value: beValue,
              label: name,
            }),
          );
          setParticipantTypes(participants);

          const status = response?.participant_status?.map(
            ({name, beValue}: {name: string; beValue: string}) => ({
              value: beValue,
              label: name,
            }),
          );
          setParticipantStatus(status);

          const eventMode = response?.event_mode?.map(
            ({name, beValue}: {name: string; beValue: string}) => ({
              id: beValue,
              label: name,
            }),
          );
          setEventModeList(eventMode);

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

  const getOrganisationList = () => {
    dispatch(
      getOrganisationListRequest({
        data: {},
        async callBack(response: any) {
          const organisation = response?.data?.map(
            ({id, organisationName}: {id: any; organisationName: string}) => ({
              label: organisationName,
              value: organisationName,
            }),
          );

          setOrganisationList(organisation);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const getCollectionCenterList = () => {
    dispatch(
      getCollectionCenterListRequest({
        data: {},
        async callBack(response: any) {
          const collectionCenter = response?.data?.map(
            ({
              id,
              collectionCenterName,
            }: {
              id: any;
              collectionCenterName: string;
            }) => ({
              label: collectionCenterName,
              value: collectionCenterName,
            }),
          );

          setCollectionCenterList(collectionCenter);
        },
        async errCallBack(response: any) {
          console.log('errr');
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

  const isValid = (): boolean => {
    let isValid = true;
    const newErrors = {...error};

    const {
      name,
      mobileNo,
      age,
      ICNo,
      gender,
      type,
      status,
      eventParticipation,
      organisation,
      collectionCentre,
    } = participantDetails;

    if (!name.trim()) {
      newErrors.name = 'Name is required.';
      isValid = false;
    }

    const mobileError = validateMobileNumber(mobileNo, t);
    if (mobileError) {
      newErrors.mobileNo = 'Enter Your Contact Number';
      isValid = false;
    }

    const ageError = validateAge(age, t);
    if (ageError) {
      newErrors.age = 'Age is required';
      isValid = false;
    }

    const icNoError = validateICNumber(ICNo, t);
    if (icNoError) {
      newErrors.ICNo = 'IC Number is required';
      isValid = false;
    }

    if (!gender.trim()) {
      newErrors.gender = 'Gender is required.';
      isValid = false;
    }
    if (!type.trim()) {
      newErrors.type = 'Type is required.';
      isValid = false;
    }
    if (!status.trim()) {
      newErrors.status = 'Status is required.';
      isValid = false;
    }
    if (!eventParticipation.trim()) {
      newErrors.eventParticipation = 'Event participation status is required.';
      isValid = false;
    }
    if (!organisation.trim()) {
      newErrors.organisation = 'Organisation is required.';
      isValid = false;
    }
    if (!collectionCentre.trim()) {
      newErrors.collectionCentre = 'Collection centre is required.';
      isValid = false;
    }

    setError(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (!isValid()) return;

    const payload = {
      participantName: participantDetails?.name?.trim(),
      participantMobileNumber: participantDetails?.mobileNo,
      gender: participantDetails?.gender,
      participantAge: participantDetails?.age,
      participantICNumber: participantDetails?.ICNo,
      participantStatus: participantDetails?.status,
      typesOfParticipant: participantDetails?.type,
      collectionCenter: participantDetails?.collectionCentre,
      profileImage: participantDetails?.s3Key,
      eventId: id,
      eventParticipationMode: participantDetails?.eventParticipation,
      organisation: participantDetails?.organisation,
    };
    dispatch(
      addParticipantRequest({
        data: payload,
        async callBack(response: any) {
          setIsUpdateSuccessModalVisible(true);
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  };

  const extractICNo = (value: string) => {
    if (participantDetails?.ICNo == '') return;

    const payload = {
      icNumber: value,
    };
    dispatch(
      extractICNumberRequest({
        data: payload,
        async callBack(response: any) {
          const value = response?.data[0].withYearOnly;
          if (value) {
            setParticipantDetails(prev => ({
              ...prev,
              age: value?.age?.toString(),
            }));
            setError(prev => ({
              ...prev,
              age: validateAge(value?.age?.toString(), t),
            }));
            setParticipantDetails(prev => ({
              ...prev,
              gender: value?.gender?.toLowerCase(),
            }));
            setError(prev => ({
              ...prev,
              gender: validateEmptyField(value?.gender?.toLowerCase(), t),
            }));
          }
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  };

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };
  const handleMoreParticipant = () => {
    setParticipantDetails({
      image: '',
      s3Key: '',
      name: '',
      mobileNo: '',
      age: '',
      ICNo: '',
      gender: '',
      type: '',
      status: '',
      eventParticipation: '',
      organisation: '',
      collectionCentre: '',
      otherCollectionCentre: '',
    });
    setError({
      name: '',
      mobileNo: '',
      age: '',
      ICNo: '',
      gender: '',
      type: '',
      status: '',
      eventParticipation: '',
      organisation: '',
      collectionCentre: '',
    });

    setIsUpdateSuccessModalVisible(false);
  };

  useEffect(() => {
    getDropdownValues();
    getOrganisationList();
    getCollectionCenterList();
  }, []);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Add Participant" navigation={navigation} />
      }
      bodyChildren={
        <View style={{flex: 1}}>
          <TouchableWithoutFeedback
            onPress={Keyboard.dismiss}
            accessible={false}>
            <KeyboardAwareScrollView
              style={styles.container}
              contentContainerStyle={styles.bodyContentContainer}
              extraScrollHeight={100}
              keyboardShouldPersistTaps="handled"
              enableOnAndroid={true}>
              <View>
                <View style={styles.imageContainer}>
                  <Text style={styles.labelStyle}>Participant Image</Text>
                  <View>
                    {participantDetails?.image ? (
                      <FastImage
                        source={{
                          uri: participantDetails?.image,
                          priority: FastImage.priority.high,
                          cache: FastImage.cacheControl.immutable,
                        }}
                        style={styles.profileImage}
                      />
                    ) : (
                      <View style={styles.profileImage}>
                        <PlaceHolderProfileImage />
                      </View>
                    )}
                    <TouchableOpacity
                      activeOpacity={0.5}
                      hitSlop={15}
                      style={styles.editIconContainer}
                      onPress={() => pickImage()}>
                      <Edit />
                    </TouchableOpacity>
                  </View>
                </View>
                <InputField
                  maxLength={50}
                  label="Participant Name"
                  isRequired
                  placeholder="Participant Name"
                  placeholderTextColor={COLORS.gray_1}
                  value={participantDetails?.name}
                  onChange={value => {
                    const trimmedValue = value
                      ?.replace(/^\s+/, '')
                      .replace(/\s{2,}/g, ' ');

                    setParticipantDetails(prev => ({
                      ...prev,
                      name: trimmedValue,
                    }));
                    setError(prev => ({
                      ...prev,
                      name: validateEmptyField(trimmedValue, t),
                    }));
                  }}
                />
                <IntimationText message={error?.name} type={'error'} />

                <InputField
                  maxLength={11}
                  label="Contact Number"
                  isRequired
                  keyboardType="numeric"
                  placeholder="Contact Number"
                  placeholderTextColor={COLORS.gray_1}
                  value={participantDetails?.mobileNo}
                  onChange={value => {
                    let cleaned = value.replace(/\D/g, '');

                    const maxLength = 11;

                    if (cleaned.length > maxLength) return;

                    setParticipantDetails(prev => ({
                      ...prev,
                      mobileNo: cleaned,
                    }));
                    setError(prev => ({
                      ...prev,
                      mobileNo: validateMobileNumber(cleaned, t),
                    }));
                  }}
                />
                <IntimationText message={error?.mobileNo} type={'error'} />

                <InputField
                  maxLength={12}
                  label="Participant IC Number"
                  isRequired
                  keyboardType="numeric"
                  placeholder="Participant IC Number"
                  placeholderTextColor={COLORS.gray_1}
                  value={participantDetails?.ICNo}
                  onChange={value => {
                    if (value?.length <= 12) {
                      setParticipantDetails(prev => ({...prev, ICNo: value}));
                      setError(prev => ({
                        ...prev,
                        ICNo: validateICNumber(value, t),
                      }));

                      setParticipantDetails(prev => ({
                        ...prev,
                        age: '',
                      }));
                      setParticipantDetails(prev => ({
                        ...prev,
                        gender: '',
                      }));

                      if (value?.length === 12) {
                        setTimeout(() => {
                          extractICNo(value);
                        }, 200);
                      }
                    }
                  }}
                />
                <View style={styles.infoContainer}>
                  {/* <INFO />
                <IntimationText
                  message={'Enter your IC number.'}
                  type={'error'}
                /> */}
                </View>
                <IntimationText message={error?.ICNo} type={'error'} />

                <InputField
                  label="Participant Age"
                  isRequired
                  keyboardType="numeric"
                  placeholder="Participant Age"
                  placeholderTextColor={COLORS.gray_1}
                  value={participantDetails?.age}
                  editable={false}
                  // onChange={value => {
                  //   setParticipantDetails(prev => ({...prev, age: value}));
                  //   setError(prev => ({
                  //     ...prev,
                  //     age: validateAge(value, t),
                  //   }));
                  // }}
                />
                <IntimationText message={error?.age} type={'error'} />

                <CustomDropdown
                  label="Gender"
                  isRequired
                  placeholder="Select Gender"
                  data={genderList}
                  value={participantDetails?.gender}
                  disable={true}
                  // onChange={item => {
                  //   setParticipantDetails(prev => ({
                  //     ...prev,
                  //     gender: item?.value,
                  //   }));
                  //   setError(prev => ({
                  //     ...prev,
                  //     gender: validateEmptyField(item?.value, t),
                  //   }));
                  // }}
                  iconStyle={{tintColor: COLORS.green_1}}
                />
                <IntimationText message={error?.gender} type={'error'} />

                <CustomDropdown
                  label="Participant Type"
                  isRequired
                  placeholder="Select Participant Type"
                  data={participantTypes}
                  value={participantDetails?.type}
                  onChange={item => {
                    setParticipantDetails(prev => ({
                      ...prev,
                      type: item?.value,
                    }));
                    setError(prev => ({
                      ...prev,
                      type: validateEmptyField(item?.value, t),
                    }));
                  }}
                  iconStyle={{tintColor: COLORS.green_1}}
                />
                <IntimationText message={error?.type} type={'error'} />

                <CustomDropdown
                  label="Participant Status"
                  isRequired
                  placeholder="Select Participant Status"
                  data={participantStatus}
                  value={participantDetails?.status}
                  onChange={item => {
                    setParticipantDetails(prev => ({
                      ...prev,
                      status: item?.value,
                    }));
                    setError(prev => ({
                      ...prev,
                      status: validateEmptyField(item?.value, t),
                    }));
                  }}
                  iconStyle={{tintColor: COLORS.green_1}}
                />
                <IntimationText message={error?.status} type={'error'} />

                <View>
                  <Text style={styles.labelStyle}>
                    Event Participation <Text style={styles.required}>*</Text>
                  </Text>
                  <RadioButton
                    data={eventModeList}
                    value={participantDetails?.eventParticipation}
                    onChangeValue={(item: any) => {
                      setParticipantDetails(prev => ({
                        ...prev,
                        eventParticipation: item?.id,
                      }));
                      setError(prev => ({
                        ...prev,
                        eventParticipation: validateEmptyField(item?.id, t),
                      }));
                    }}
                    style={styles.radioBtnContainer}
                  />
                </View>
                <IntimationText
                  message={error?.eventParticipation}
                  type={'error'}
                />

                <CustomDropdown
                  label="Organisation"
                  isRequired
                  placeholder="Select Organisation"
                  data={organisationList}
                  value={participantDetails?.organisation}
                  onChange={item => {
                    setParticipantDetails(prev => ({
                      ...prev,
                      organisation: item?.value,
                    }));
                    setError(prev => ({
                      ...prev,
                      organisation: validateEmptyField(item?.value, t),
                    }));
                  }}
                  iconStyle={{tintColor: COLORS.green_1}}
                />
                <IntimationText message={error?.organisation} type={'error'} />

                <CustomDropdown
                  label="Collection Centre"
                  isRequired
                  placeholder="Select Collection Centre"
                  data={collectionCenterList}
                  value={participantDetails?.collectionCentre}
                  onChange={item => {
                    setParticipantDetails(prev => ({
                      ...prev,
                      collectionCentre: item?.value,
                    }));
                    setError(prev => ({
                      ...prev,
                      collectionCentre: validateEmptyField(item?.value, t),
                    }));
                  }}
                  iconStyle={{tintColor: COLORS.green_1}}
                />
                <IntimationText
                  message={error?.collectionCentre}
                  type={'error'}
                />

                <InputField
                  maxLength={50}
                  label="Other Collection Centre"
                  placeholder="Other Collection Centre"
                  placeholderTextColor={COLORS.gray_1}
                  value={participantDetails?.otherCollectionCentre}
                  onChange={value => {
                    setParticipantDetails(prev => ({
                      ...prev,
                      otherCollectionCentre: value,
                    }));
                  }}
                />
              </View>
            </KeyboardAwareScrollView>
          </TouchableWithoutFeedback>
          <View style={styles.buttonContainer}>
            <Button label="Submit" onPress={() => handleSubmit()} />
          </View>

          <CrazyModal isVisible={isUpdateSuccessModalVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity hitSlop={15} onPress={() => handleClose()}>
                <Close />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <SuccessLarge height={200} width={200} />
              <Text style={styles.promptContainer}>Success!</Text>
              <Text style={[styles.promptContainer_1, {lineHeight: 35}]}>
                Participant Registration Submitted For Approval
              </Text>
              <View style={styles.modalFooter}>
                <Button
                  buttonStyle={{
                    width: '90%',
                    backgroundColor: COLORS.white,
                    borderWidth: 1,
                    borderColor: COLORS.primary,
                  }}
                  labelStyle={{color: COLORS.primary}}
                  label={'Add More Participants'}
                  onPress={() => handleMoreParticipant()}
                />
              </View>
              <View style={styles.modalFooter}>
                <Button
                  buttonStyle={{width: '90%'}}
                  label={'Close'}
                  onPress={() => handleClose()}
                />
              </View>
            </View>
          </CrazyModal>
        </View>
      }
    />
  );
};

export default Diffusion_Event_AddParticipant;
