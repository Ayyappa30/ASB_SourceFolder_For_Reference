import {types} from '@react-native-documents/picker';
import {t} from 'i18next';
import React, {useEffect, useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// Styles
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_Training_AddParticipantRouteProp,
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
  extractICNumberRequest,
  fileUploadRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';
import {
  addTrainingParticipantRequest,
  getTrainingCollectionCenterListRequest,
  getTrainingOrganisationListRequest,
  getTrainingParticipantDropdownListRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/trainingModuleSlice';

// SVG Icons
import Info from '../../../../../../assets/svg/common/info.svg';
import Close from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';
import Edit from '../../../../../../assets/svg/training/edit_2.svg';
import PlaceholderProfileImg from '../../../../../../assets/svg/training/placeholderProfileImg.svg';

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

const Diffusion_Training_AddParticipant: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_Training_AddParticipantRouteProp>();
  const id = route?.params?.id;

  // States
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
  const [participantTypes, setParticipantTypes] = useState([]);
  const [participantStatus, setParticipantStatus] = useState([]);
  const [eventModeList, setEventModeList] = useState([]);
  const [genderList, setGenderList] = useState([]);
  const [organisationList, setOrganisationList] = useState([]);
  const [collectionCenterList, setCollectionCenterList] = useState([]);
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);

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
    let message = t('field_cannot_be_empty');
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
      newErrors.name = message;
      isValid = false;
    }
    const mobileError = validateMobileNumber(mobileNo, t);
    if (mobileError) {
      newErrors.mobileNo = mobileError;
      isValid = false;
    }
    const ageError = validateAge(age, t);
    if (ageError) {
      newErrors.age = ageError;
      isValid = false;
    }
    const icNoError = validateICNumber(ICNo, t);
    if (icNoError) {
      newErrors.ICNo = icNoError;
      isValid = false;
    }
    if (!gender.trim()) {
      newErrors.gender = message;
      isValid = false;
    }
    if (!type.trim()) {
      newErrors.type = message;
      isValid = false;
    }
    if (!status.trim()) {
      newErrors.status = message;
      isValid = false;
    }
    if (!eventParticipation.trim()) {
      newErrors.eventParticipation = message;
      isValid = false;
    }
    if (!organisation.trim()) {
      newErrors.organisation = message;
      isValid = false;
    }
    if (!collectionCentre.trim()) {
      newErrors.collectionCentre = message;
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
      InviteSent: true,
      profileImage: participantDetails?.s3Key,
      eventId: id,
      eventParticipationMode: participantDetails?.eventParticipation,
      organisation: participantDetails?.organisation,
    };
    dispatch(
      addTrainingParticipantRequest({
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

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };

  const getDropdownValues = () => {
    dispatch(
      getTrainingParticipantDropdownListRequest({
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
      getTrainingOrganisationListRequest({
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
      getTrainingCollectionCenterListRequest({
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
          showToast('error', 'Invalid IC Number', '');
        },
      }),
    );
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
          <KeyboardAwareScrollView
            style={styles.container_2}
            contentContainerStyle={styles.bodyContentContainer}
            extraScrollHeight={0}
            keyboardShouldPersistTaps="handled"
            enableOnAndroid={true}>
            <View>
              <View style={styles.imageContainer}>
                <Text style={styles.labelStyle_2}>Participant Image</Text>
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
                      <PlaceholderProfileImg />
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
                label="Contact Number"
                isRequired
                keyboardType="numeric"
                placeholder="Contact Number"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.mobileNo}
                maxLength={11}
                onChange={value => {
                  let cleaned = value.replace(/\D/g, '');

                  const maxLength = 11;

                  if (cleaned.length > maxLength) return;

                  setParticipantDetails(prev => ({...prev, mobileNo: cleaned}));
                  setError(prev => ({
                    ...prev,
                    mobileNo: validateMobileNumber(cleaned, t),
                  }));
                }}
              />
              <IntimationText message={error?.mobileNo} type={'error'} />

              <InputField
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
              <View style={styles.infoContainer_5}>
                <Info />
                <IntimationText
                  message={'Enter your IC number.'}
                  type={'error'}
                />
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
                  setParticipantDetails(prev => ({...prev, type: item?.value}));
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
                <Text style={styles.labelStyle_2}>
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
              <SuccessLarge />
              <Text style={styles.promptContainer}>Success!</Text>
              <Text style={[styles.promptContainer_1, {lineHeight: 35}]}>
                Participant Has Been Added To The Event
              </Text>
              <View style={styles.modalFooter}>
                <Button label={'Close'} onPress={() => handleClose()} />
              </View>
            </View>
          </CrazyModal>
        </View>
      }
    />
  );
};

export default Diffusion_Training_AddParticipant;
