import {types} from '@react-native-documents/picker';
import {t} from 'i18next';
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Keyboard,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import {moderateScale} from 'react-native-size-matters';

// Styles
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
// utility
import {documentPicker} from '../../../../../../utility/documentPicker';
import {
  validateAge,
  validateEmptyField,
  validateICNumber,
  validateMobileNumber,
} from '../../../../../../utility/inputValidations';

// SVG Icons
import Close from '../../../../../../assets/svg/common/close.svg';
import Success from '../../../../../../assets/svg/training/dashboard/successLarge.svg';
import Edit from '../../../../../../assets/svg/training/edit_2.svg';
import PlaceHolderProfileImg from '../../../../../../assets/svg/training/placeholderProfileImg.svg';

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
import {useAppDispatch, useAppSelector} from '../../../../../../redux/hooks';
import {addParticipantRequest_farmer} from '../../../../../../redux/slices/main/farmer/diffusion/eventModuleSlice';
import {getParticipantsDetails_Farmer} from '../../../../../../redux/slices/main/farmer/diffusion/home';
import {
  extractICNumberRequest,
  fileUploadRequest,
  getCollectionCenterListRequest,
  getOrganisationListRequest,
  getParticipantDropdownListRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';
import {screenHeight} from '../../../../../../utility/common';
import {checkAppPermission} from '../../../../../../utility/permissions';

const Farmer_Event_AddParticipant: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const route = useRoute<any>();

  const eventDetails = route?.params?.eventDetails;
  const {farmerDetails} = useAppSelector(state => state?.home);
  const {userDetails} = useAppSelector(state => state?.auth);

  // States
  const [participantTypes, setParticipantTypes] = useState([]);
  const [participantStatus, setParticipantStatus] = useState([]);
  const [eventModeList, setEventModeList] = useState([]);
  const [genderList, setGenderList] = useState([]);
  const [participantDetails, setParticipantDetails] = useState({
    image: farmerDetails?.profileImage ?? '',
    s3Key: '',
    name: farmerDetails?.participantName ?? '',
    mobileNo: farmerDetails?.participantMobileNumber ?? '',
    age: farmerDetails?.participantAge ?? '',
    ICNo: farmerDetails?.participantICNumber ?? '',
    gender: farmerDetails?.gender ?? '',
    type: farmerDetails?.typesOfParticipant ?? '',
    status: farmerDetails?.participantStatus ?? '',
    eventParticipation: farmerDetails?.eventParticipationMode ?? '',
    organisation: farmerDetails?.organisation ?? '',
    collectionCentre: farmerDetails?.collectionCenter ?? '',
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
  const [isSuccess, setIsSuccess] = useState(false);
  const [collectionCenterList, setCollectionCenterList] = useState([]);
  const [organisationList, setOrganisationList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    getDropdownValues();
    getCollectionCenterList();
    getOrganisationList();
  }, []);

  useEffect(() => {
    setParticipantDetails({
      image: farmerDetails?.profileImage ?? '',
      name: farmerDetails?.participantName ?? '',
      mobileNo: userDetails.mobile ?? '',
      age: farmerDetails?.participantAge ?? '',
      ICNo: farmerDetails?.participantICNumber ?? '',
      gender: farmerDetails?.gender ?? '',
      type: farmerDetails?.typesOfParticipant ?? '',
      status: farmerDetails?.participantStatus ?? '',
      eventParticipation: farmerDetails?.eventParticipationMode ?? '',
      organisation: farmerDetails?.organisation ?? '',
      collectionCentre: farmerDetails?.collectionCenter ?? '',
      otherCollectionCentre: '',
      s3Key: '',
    });
  }, [farmerDetails]);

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
          console.log('participants', response);

          const status = response?.participant_status?.map(
            ({name, beValue}: {name: string; beValue: string}) => ({
              value: beValue,
              label: name,
            }),
          );
          setParticipantStatus(status);

          const eventMode = response?.event_mode?.map(
            ({name, beValue}: {name: string; beValue: string}) => ({
              value: beValue,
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

  const pickImage = async () => {
    const granted = await checkAppPermission();
    if (granted) {
      try {
        const pickedFile = await documentPicker([types.images]);
        console.log('pickedFile0', pickedFile);
        if (pickedFile) {
          const formData = new FormData();
          formData.append('files', pickedFile);
          formData.append('duration', 1);

          dispatch(
            fileUploadRequest({
              data: formData,
              async callBack(response: any) {
                console.log('File uploaded successfully:', response.successRes);
                // setParticipantDetails((pre)=>({...pre,}))
                // dispatch(
                //   farmerFileUploadRequest({
                //     data: {key: response?.successRes?.[0]?.key},
                //     async callBack(response: any) {
                //       console.log('response s3Key', response);

                //       // s3Key
                //       // setParticipantDetails((pre)=>({...pre,s3Key:}))
                //     },
                //     async errCallBack(error: any) {
                //       console.error('File upload failed:', error);
                //       showToast('error', 'File upload failed', '');
                //     },
                //   }),
                // );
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
        console.error('Error picking file:', error);
        showToast('error', 'Error picking file', '');
      }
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
      newErrors.name = 'Name is required';
      isValid = false;
    }
    if (!mobileNo.trim()) {
      newErrors.mobileNo = 'Mobile Number is required';
      isValid = false;
    }
    if (!age.toString()?.trim()) {
      newErrors.age = 'Age is required';
      isValid = false;
    }
    if (!ICNo.trim()) {
      newErrors.ICNo = 'IC Number is required';
      isValid = false;
    }
    if (!gender?.toString()?.trim()) {
      newErrors.gender = 'Gender is required';
      isValid = false;
    }
    if (!type.trim()) {
      newErrors.type = 'Participant type is required';
      isValid = false;
    }
    if (!status.trim()) {
      newErrors.status = 'Participation status is required';
      isValid = false;
    }
    if (!eventParticipation.trim()) {
      newErrors.eventParticipation = 'Event participation info is required';
      isValid = false;
    }
    if (!organisation.trim()) {
      newErrors.organisation = 'Organisation name is required';
      isValid = false;
    }
    if (!collectionCentre.trim()) {
      newErrors.collectionCentre = 'Collection centre is required';
      isValid = false;
    }

    setError(newErrors);
    return isValid;
  };

  const handleSubmit = async () => {
    Keyboard.dismiss();
    if (!isValid()) return;

    const payload = {
      participantName: participantDetails?.name,
      participantMobileNumber: participantDetails?.mobileNo,
      gender: participantDetails?.gender,
      participantAge: Number(participantDetails?.age),
      participantICNumber: participantDetails?.ICNo,
      participantStatus: participantDetails?.status,
      typesOfParticipant: participantDetails?.type,
      collectionCenter: participantDetails?.collectionCentre,
      profileImage: participantDetails?.s3Key,
      eventId: eventDetails?.id,
      organisation: participantDetails?.organisation,
      eventParticipationMode: participantDetails?.eventParticipation,
    };

    setIsLoading(true);
    dispatch(
      addParticipantRequest_farmer({
        data: payload,
        async callBack(response: any) {
          getParticipantsDetails();
        },
        async errCallBack(response: any) {
          setIsLoading(false);
          console.log('errr');
          showToast('error', response, '');
        },
      }),
    );
  };

  const getParticipantsDetails = () => {
    dispatch(
      getParticipantsDetails_Farmer({
        data: {},
        async callBack(response: any) {
          setIsSuccess(true);
          setIsLoading(false);
        },
        async errCallBack(response: any) {
          setIsLoading(false);
        },
      }),
    );
  };

  const onSubmit = () => {
    setIsSuccess(false);
    navigation.goBack();
  };

  const toTitleCase = (str: string) => {
    return str
      .toLowerCase()
      ?.split(' ')
      ?.map((word: string) => word?.charAt(0)?.toUpperCase() + word?.slice(1))
      .join(' ');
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

  const getMobileMaxLength = (value: string) => {
    if (value?.startsWith('011') || value?.startsWith('115')) {
      return 11;
    }
    return 10;
  };

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', e => {
      setKeyboardHeight(e.endCoordinates.height);
    });

    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Fill Your Details" navigation={navigation} />
      }
      bodyChildren={
        <>
          <ScrollView
            style={{
              height: screenHeight * 0.79 - keyboardHeight,
              paddingHorizontal: moderateScale(20),
              paddingTop: moderateScale(20),
            }}
            onTouchStart={Keyboard.dismiss}
            keyboardShouldPersistTaps="handled">
            <View style={{marginBottom: moderateScale(20)}}>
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
                      <PlaceHolderProfileImg />
                    </View>
                  )}
                  <TouchableOpacity
                    activeOpacity={0.5}
                    hitSlop={15}
                    style={styles.editIconContainer}
                    onPress={pickImage}>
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
                  const cleaned = value
                    .replace(/^\s+/, '')
                    .replace(/\s{2,}/g, ' ');
                  setParticipantDetails(prev => ({...prev, name: cleaned}));
                  setError(prev => ({
                    ...prev,
                    name: validateEmptyField(cleaned, t),
                  }));
                }}
              />
              <IntimationText message={error?.name} type={'error'} />

              <InputField
                label="Mobile Number"
                isRequired
                editable={false}
                keyboardType="numeric"
                placeholder="Mobile Number"
                placeholderTextColor={COLORS.gray_1}
                value={userDetails.mobile}
                maxLength={11}
                onChange={value => {
                  const sanitizedValue = value.replace(/\D/g, ''); // Remove non-numeric characters
                  setParticipantDetails(prev => ({
                    ...prev,
                    mobileNo: sanitizedValue,
                  }));
                  setError(prev => ({
                    ...prev,
                    mobileNo: validateMobileNumber(value, t),
                  }));
                }}
              />
              <IntimationText message={error?.mobileNo} type={'error'} />

              <InputField
                maxLength={12}
                label="Participant IC Number"
                keyboardType="numeric"
                isRequired
                placeholder="Participant IC Number"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.ICNo}
                onChange={value => {
                  const sanitizedValue = value.replace(/[^0-9-]/g, ''); // Allow only numbers and hyphen
                  if (sanitizedValue?.length <= 12) {
                    setParticipantDetails(prev => ({
                      ...prev,
                      ICNo: sanitizedValue,
                    }));
                    setError(prev => ({
                      ...prev,
                      ICNo: validateICNumber(sanitizedValue, t),
                    }));

                    setParticipantDetails(prev => ({
                      ...prev,
                      age: '',
                    }));
                    setParticipantDetails(prev => ({
                      ...prev,
                      gender: '',
                    }));

                    if (sanitizedValue?.length === 12) {
                      setTimeout(() => {
                        extractICNo(sanitizedValue);
                      }, 200);
                    }
                  }
                }}
              />
              <IntimationText message={error?.ICNo} type={'error'} />

              <InputField
                label="Participant Age"
                isRequired
                editable={false}
                placeholder="Participant Age"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.age}
                // onChange={value => {
                //   setParticipantDetails(prev => ({...prev, age: value}));
                //   setError(prev => ({
                //     ...prev,
                //     age: validateEmptyField(value, t),
                //   }));
                // }}
              />
              {/* <View style={styles.infoContainer}>
                <INFO />
                <IntimationText message={'Enter your Age'} type={'error'} />
              </View> */}
              <IntimationText message={error?.age} type={'error'} />

              <CustomDropdown
                label="Gender"
                isRequired
                disable={true}
                placeholder="Select Gender"
                data={genderList}
                value={participantDetails?.gender}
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
                  value={toTitleCase(participantDetails?.eventParticipation)}
                  onChangeValue={(item: any) => {
                    setParticipantDetails(prev => ({
                      ...prev,
                      eventParticipation: item?.value,
                    }));
                    setError(prev => ({
                      ...prev,
                      eventParticipation: validateEmptyField(item?.value, t),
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
          </ScrollView>
          <View style={styles.buttonContainer}>
            <Button label="Submit" onPress={() => handleSubmit()} />
          </View>
          <CrazyModal
            isVisible={isSuccess}
            modalContainerStyle={styles.modalContainer}>
            <Success height={230} width={226} />
            <View style={styles.closeContainer}>
              <TouchableOpacity onPress={() => onSubmit()}>
                <Close />
              </TouchableOpacity>
            </View>
            <Text style={styles.successContent}>Success!</Text>
            <Text style={styles.successHeader}>
              You are registered for the event
            </Text>

            <Button
              buttonStyle={styles.SuccessButton}
              label="Close"
              onPress={onSubmit}
            />
          </CrazyModal>
          {isLoading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color={COLORS.primary} />
            </View>
          )}
        </>
      }
    />
  );
};

export default Farmer_Event_AddParticipant;
