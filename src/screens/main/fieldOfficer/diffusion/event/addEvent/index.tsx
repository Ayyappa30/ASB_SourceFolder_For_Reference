// core
import {types} from '@react-native-documents/picker';
import moment from 'moment';
import React, {useCallback, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  FlatList,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_AddEventRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {formatString, screenHeight} from '../../../../../../utility/common';
import {documentPicker} from '../../../../../../utility/documentPicker';
import {
  validateEmptyField,
  validateStringArrayField,
} from '../../../../../../utility/inputValidations';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  createEventRequest,
  editEventRequest,
  fileUploadRequest,
  getEventDetailsRequest,
  getEventModeListRequest,
  getEventModuleListRequest,
  getSurveyListRequest,
  getTrainingModeListRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';

// svg icons
import CheckBox from '../../../../../../assets/svg/approvals/checkbox.svg';
import UnCheckBox from '../../../../../../assets/svg/approvals/uncheckbox.svg';
import Add from '../../../../../../assets/svg/common/add_1.svg';
import DownArrow from '../../../../../../assets/svg/common/downArrow.svg';
import Calendar from '../../../../../../assets/svg/event/calendar_1.svg';
import Clock from '../../../../../../assets/svg/event/clock_1.svg';
import Delete1 from '../../../../../../assets/svg/event/delete.svg';
import RightArrow from '../../../../../../assets/svg/event/rightArrow.svg';
import Upload1 from '../../../../../../assets/svg/event/upload.svg';
import Close from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';
import Delete2 from '../../../../../../assets/svg/training/delete.svg';

// custom components
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {moderateScale} from 'react-native-size-matters';
import ActionField from '../../../../../../components/actionField';
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import CustomDropdown from '../../../../../../components/dropdown';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import IntimationText from '../../../../../../components/intimationText';
import RadioButton from '../../../../../../components/radioButton';
import {showToast} from '../../../../../../components/toastMessage';
import {useKeyboardListner} from '../../../../../../utility/hooks/useKeyboardListner';
import FileUploadModal from '../../../../../../components/fileUploadModal';
interface EventDetailsType {
  eventName: string;
  location: string;
  days: {
    eventDate: string;
    eventTime: string;
    module: string[];
  }[];
  eventMode: string;
  trainingMode: string[];
  demographicSurvey: string;
  preSurvey: string;
  postSurvey: string;
  post3Survey: string;
  description: string;
  // attachmentName: string;
  // attachments: any[];
  links: {
    linkName: string;
    link: string;
  }[];
  eventId: string;
  attachementDetails: any[];
}

const Diffusion_AddEvent: React.FC = () => {
  const {t} = useTranslation();
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_AddEventRouteProp>();

  const eventDetailsValue = route?.params?.eventDetails;
  const isEdit = route?.params?.isEdit;

  // States
  const [eventModuleList, setEventModuleList] = useState([]);
  const [isFileUploadLoading, setIsFileUploadLoading] = useState(false);
  const [eventModeList, setEventModeList] = useState([]);
  const [preSurveyList, setPreSurveyList] = useState([]);
  const [postSurveyList, setPostSurveyList] = useState([]);
  const [post3monthSurveyList, setPost3monthSurveyList] = useState([]);
  const [demographicSurveyList, setDemographicSurveyList] = useState([]);
  const [trainingOptions, setTrainingOptions] = useState([]);
  const onlineTrainingOptions = [
    {
      label: 'Webinar',
      id: 1,
      value: 'webinar',
    },
  ];

  const [eventDetails, setEventDetails] = useState<EventDetailsType>({
    eventName: '',
    location: '',
    days: [
      {
        eventDate: '',
        eventTime: '',
        module: [],
      },
    ],
    eventMode: '',
    trainingMode: [],
    demographicSurvey: '',
    preSurvey: '',
    postSurvey: '',
    post3Survey: '',
    description: '',
    links: [
      {
        linkName: '',
        link: '',
      },
    ],
    eventId: '',
    attachementDetails: [
      {
        attachementLink: '',
        attachementName: '',
        duration: 0,
        fileType: '',
      },
    ],
  });
  const [error, setError] = useState({
    eventName: '',
    location: '',
    days: {
      eventDate: '',
      eventTime: '',
      module: '',
    },
    eventMode: '',
    trainingMode: '',
    demographicSurvey: '',
    preSurvey: '',
    postSurvey: '',
    post3Survey: '',
  });
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedDays, setSelectedDays] = useState<any>(null);
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [selectedUploadFileIndex, setSelectedUploadFileIndex] = useState<
    null | number
  >(null);
  const [uploadedFile, setUploadedFile] = useState<any>(null);
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);
  const keyboardHeight = useKeyboardListner();

  const getEventDetails = () => {
    dispatch(
      getEventDetailsRequest({
        data: eventDetailsValue?.id,
        date: '',
        async callBack(response: any) {
          const data = response?.event;

          const formattedDetails = {
            eventName: data?.eventName ?? '',
            location: data?.location ?? '',
            days: data?.eventDetails?.map((item: any) => ({
              eventDate: item?.eventDate ?? '',
              eventTime: moment.utc(item?.eventTime).format('h:mm A') || '',
              module: item?.eventModule ?? [],
            })) ?? [
              {
                eventDate: '',
                eventTime: '',
                module: [],
              },
            ],
            eventMode: data?.eventMode ?? '',
            trainingMode: data?.trainingMode ?? [],
            demographicSurvey: data?.demographicSurvey ?? '',
            preSurvey: data?.preSurvey ?? '',
            postSurvey: data?.postSurvey ?? '',
            post3Survey: data?.post3MonthSurvey ?? '',
            description: data?.description ?? '',
            links:
              data?.linkDetails?.length > 0
                ? data?.linkDetails
                : [
                    {
                      linkName: '',
                      link: '',
                    },
                  ],
            eventId: eventDetailsValue?.eventId ?? '',
            attachementDetails:
              data?.attachementDetails?.length > 0
                ? data?.attachementDetails
                : [
                    {
                      attachementLink: '',
                      attachementName: '',
                      duration: 0,
                      fileType: '',
                    },
                  ],
          };

          setEventDetails(formattedDetails);
        },
        async errCallBack(response: any) {
          console.log('errr');
          navigation.goBack();
        },
      }),
    );
  };

  const getModuleList = () => {
    dispatch(
      getEventModuleListRequest({
        data: {},
        async callBack(response: any) {
          const eventModules = response?.data?.map(
            ({id, trainingName}: {id: any; trainingName: string}) => ({
              id,
              label: formatString(trainingName),
            }),
          );
          setEventModuleList(eventModules);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const getEventModeList = () => {
    dispatch(
      getEventModeListRequest({
        data: {
          type: 'event_mode',
        },
        async callBack(response: any) {
          const eventModeOption = response?.event_mode?.map(
            (element: {name: string; beValue: string}) => ({
              id: element.beValue,
              label: element.name,
            }),
          );
          setEventModeList(eventModeOption);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const getTrainingModeList = () => {
    dispatch(
      getTrainingModeListRequest({
        data: {
          type: 'training_mode',
        },
        async callBack(response: any) {
          const trainingOption = response?.training_mode?.map(
            (element: {name: string; beValue: string}, index: number) => ({
              value: (index + 1).toString(),
              label: element.name,
            }),
          );
          setTrainingOptions(trainingOption);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const getSurveyList = () => {
    dispatch(
      getSurveyListRequest({
        data: {},
        async callBack(response: any) {
          const demoGraphic = response?.demographic_survey?.map(
            ({id, name}: {id: any; name: string}) => ({
              label: name,
              value: id.toString(),
            }),
          );
          const post = response?.post_survey?.map(
            ({id, name}: {id: any; name: string}) => ({
              label: name,
              value: id.toString(),
            }),
          );
          const pre = response?.pre_survey?.map(
            ({id, name}: {id: any; name: string}) => ({
              label: name,
              value: id.toString(),
            }),
          );
          const post3Month = response?.post_3_month_survey?.map(
            ({id, name}: {id: any; name: string}) => ({
              label: name,
              value: id.toString(),
            }),
          );
          setDemographicSurveyList(demoGraphic);
          setPostSurveyList(post);
          setPreSurveyList(pre);
          setPost3monthSurveyList(post3Month);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  const addDays = () => {
    setEventDetails(prev => ({
      ...prev,
      days: [
        ...prev.days,
        {
          eventDate: '',
          eventTime: '',
          module: [],
        },
      ],
    }));
  };

  const removeDays = (index: number) => {
    setEventDetails(prev => ({
      ...prev,
      days: prev.days.filter((_, i) => i !== index),
    }));
  };

  const onChangeDate = (selectedDate: any) => {
    if (selectedDate !== undefined && selectedDays !== null) {
      const formattedDate = selectedDate.toISOString().split('T')[0];
      const selectedTime = eventDetails.days[selectedDays]?.eventTime;

      if (selectedTime) {
        const newDateTime = `${formattedDate}_${selectedTime}`
          .trim()
          .toLowerCase();

        const isDuplicate = eventDetails.days.some((item, i) => {
          if (i === selectedDays) return false;
          const existingDateTime = `${item.eventDate}_${item.eventTime}`
            .trim()
            .toLowerCase();
          return (
            item.eventDate && item.eventTime && existingDateTime === newDateTime
          );
        });

        if (isDuplicate) {
          showToast(
            'error',
            'This date and time combination is already used.',
            '',
          );
          return;
        }
      }

      const updatedDays = eventDetails.days.map((day, index) =>
        index === selectedDays ? {...day, eventDate: formattedDate} : day,
      );

      setEventDetails(prev => ({...prev, days: updatedDays}));

      if (selectedDays === 0) {
        setError(prev => ({
          ...prev,
          days: {
            ...prev.days,
            eventDate: validateEmptyField(formattedDate, t),
          },
        }));
      }
    }
    setShowDatePicker(false);
    setSelectedDays(null);
  };

  const hideDatePicker = () => {
    setShowDatePicker(false);
  };
  const onChangeTime = (selectedTime: Date | undefined) => {
    if (selectedTime && selectedDays !== null) {
      // Format and normalize the selected time
      const formattedTime = selectedTime
        .toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true, // ensure AM/PM format
        })
        .replace(/[\u202F\u00A0]/g, ' ') // replace narrow/regular non-breaking spaces
        .trim()
        .toLowerCase();

      const selectedDate = eventDetails.days[selectedDays]?.eventDate;

      if (selectedDate) {
        const newDateTime = `${selectedDate}_${formattedTime}`;

        const isDuplicate = eventDetails.days.some((item, i) => {
          if (i === selectedDays) return false;

          const existingDateTime = `${item.eventDate}_${item.eventTime}`
            .replace(/[\u202F\u00A0]/g, ' ')
            .trim()
            .toLowerCase();

          return (
            item.eventDate && item.eventTime && existingDateTime === newDateTime
          );
        });

        if (isDuplicate) {
          showToast(
            'error',
            'This date and time combination is already used.',
            '',
          );
          return;
        }
      }

      const updatedDays = eventDetails.days.map((day, index) =>
        index === selectedDays
          ? {
              ...day,
              eventTime: formattedTime,
            }
          : day,
      );

      setEventDetails(prev => ({...prev, days: updatedDays}));

      // Set error for first index
      if (selectedDays === 0) {
        setError(prev => ({
          ...prev,
          days: {
            ...prev.days,
            eventTime: validateEmptyField(formattedTime, t),
          },
        }));
      }
    }

    setShowTimePicker(false);
    setSelectedDays(null);
  };

  const toggleModuleSelection = (index: number, id: string) => {
    const updatedDays: any = [...eventDetails.days];
    const selectedModules = updatedDays[index].module;

    updatedDays[index].module = selectedModules.includes(id)
      ? selectedModules.filter((itemId: any) => itemId !== id)
      : [...selectedModules, id];

    setEventDetails(prev => ({...prev, days: updatedDays}));

    if (index === 0) {
      setError(prev => ({
        ...prev,
        days: {
          ...prev.days,
          module: validateEmptyField(
            updatedDays[0]?.module[0]?.toString() ?? '',
            t,
          ),
        },
      }));
    }
  };

  const pickFile = async () => {
    try {
      const pickedFile: any = await documentPicker([types.images, types.pdf]);

      if (pickedFile) {
        setUploadedFile(pickedFile);
      }
    } catch (error) {
      console.log('File upload error:', error);
    }
  };

  const destructure = (fileResponse: any) => {
    const attachmentIndex = selectedUploadFileIndex;

    setEventDetails(prev => ({
      ...prev,
      attachementDetails: prev.attachementDetails.map((item, index) =>
        index === attachmentIndex
          ? {
              ...item,
              attachementLink: fileResponse?.key,
              attachementName: item.attachementName ?? fileResponse?.fileName,
              duration: fileResponse?.duration,
              fileType: uploadedFile?.type,
            }
          : item,
      ),
    }));
  };

  const handleFileUpload = useCallback(() => {
    if (uploadedFile?.uri) {
      setIsFileUploadLoading(true);
      const formData = new FormData();
      formData.append('files', uploadedFile);
      formData.append('duration', 0);
      dispatch(
        fileUploadRequest({
          data: formData,
          async callBack(response: any) {
            if (response?.successRes?.length > 0) {
              let fileResponse = response?.successRes[0];
              destructure(fileResponse);
              setUploadedFile(null);
              setIsUploadModalVisible(false);
              setSelectedUploadFileIndex(null);
            }
          },
          async errCallBack(response: any) {
            console.log('errr');
            showToast('error', 'Failed To Add Attachment', '');
          },
        }),
      ).finally(() => {setIsFileUploadLoading(false)});
    }
  }, [selectedUploadFileIndex, uploadedFile]);

  const addLinks = () => {
    setEventDetails(prev => ({
      ...prev,
      links: [
        ...prev.links,
        {
          linkName: '',
          link: '',
        },
      ],
    }));
  };

  const removeLink = (index: number) => {
    setEventDetails(prev => ({
      ...prev,
      links: prev.links.filter((_, i) => i !== index),
    }));
  };

  const handleLinkInputChange = (
    index: number,
    field: string,
    value: string,
  ) => {
    const updatedLinks = eventDetails.links.map((link, i) =>
      i === index ? {...link, [field]: value} : link,
    );

    setEventDetails(prev => ({
      ...prev,
      links: updatedLinks,
    }));
  };

  const isValid = (): boolean => {
    let isValid = true;
    const newErrors = {...error};

    const {
      eventName,
      location,
      days,
      eventMode,
      trainingMode,
      demographicSurvey,
      preSurvey,
      postSurvey,
      post3Survey,
    } = eventDetails;

    const date = days[0].eventDate.trim();
    const time = days[0].eventTime.trim();

    if (!eventName.trim()) {
      newErrors.eventName = 'Event name is required.';
      isValid = false;
    }
    if (!location.trim()) {
      newErrors.location = 'Location is required.';
      isValid = false;
    }
    if (!date) {
      newErrors.days = {
        ...newErrors.days,
        eventDate: 'Event date is required.',
      };
      isValid = false;
    }
    if (!time) {
      newErrors.days = {
        ...newErrors.days,
        eventTime: 'Event time is required.',
      };
      isValid = false;
    }
    if (date && time) {
      const isDuplicate = days.some(
        (d, i) =>
          i !== 0 && d.eventDate.trim() === date && d.eventTime.trim() === time,
      );

      if (isDuplicate) {
        newErrors.days = {
          ...newErrors.days,
          eventDate: 'Duplicate event date and time.',
          eventTime: 'Duplicate event date and time.',
        };
        isValid = false;
      }
    }
    if (days[0].module.length === 0) {
      newErrors.days = {
        ...newErrors.days,
        module: 'At least one module must be selected.',
      };
      isValid = false;
    }
    if (!eventMode.trim()) {
      newErrors.eventMode = 'Event mode is required.';
      isValid = false;
    }
    if (!Array.isArray(trainingMode) || trainingMode.length === 0) {
      newErrors.trainingMode = 'At least one training mode must be selected.';
      isValid = false;
    }
    if (!demographicSurvey.trim()) {
      newErrors.demographicSurvey = 'Demographic survey link is required.';
      isValid = false;
    }
    if (!preSurvey.trim()) {
      newErrors.preSurvey = 'Pre-survey link is required.';
      isValid = false;
    }
    if (!postSurvey.trim()) {
      newErrors.postSurvey = 'Post-survey link is required.';
      isValid = false;
    }
    if (!post3Survey.trim()) {
      newErrors.post3Survey = '3-month Post-survey link is required.';
      isValid = false;
    }

    setError(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (!isValid()) return;

    const validLinks = eventDetails?.links.length
      ? eventDetails?.links?.filter(
          item => item?.linkName !== '' && item?.link !== '',
        )
      : [];

    const validAttachment = eventDetails?.attachementDetails?.length
      ? eventDetails?.attachementDetails?.filter(
          item => item?.attachementLink !== '' && item?.attachementName !== '',
        )
      : [];
    const payload = {
      eventName: eventDetails?.eventName?.trim(),
      location: eventDetails?.location,
      eventDetails: eventDetails?.days.map((day, index) => ({
        eventDate: new Date(day?.eventDate).toISOString(),
        eventTime: moment(
          `${day.eventDate} ${day.eventTime}`,
          'YYYY-MM-DD h:mm A',
        )
          .utcOffset(0, true)
          .toISOString(),
        eventModule: day?.module,
        // id: index,
      })),
      eventMode: eventDetails?.eventMode,
      trainingMode: Array.isArray(eventDetails?.trainingMode)
        ? eventDetails.trainingMode
        : [],
      preSurvey: eventDetails?.preSurvey,
      postSurvey: eventDetails?.postSurvey,
      post3MonthSurvey: eventDetails?.post3Survey,
      demographicSurvey: eventDetails?.demographicSurvey,
      description: eventDetails?.description,
      attachementDetails: validAttachment?.length
        ? validAttachment.map((file, index) => ({
            ...file,
            fileType: file?.fileType?.split('/')?.pop(),
            duration: index,
          }))
        : [],
      linkDetails: validLinks.length
        ? validLinks?.map((link, index) => ({
            linkName: link.linkName,
            link: link.link,
            id: index,
          }))
        : [],
      pillar: 'DF',
      category: 'diffusion',
    };

    dispatch(
      createEventRequest({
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

  const handleEdit = () => {
    if (!isValid()) return;

    const validAttachment = eventDetails?.attachementDetails.length
      ? eventDetails?.attachementDetails?.filter(
          item => item?.attachementLink !== '' && item?.attachementName !== '',
        )
      : [];

    const validLinks = eventDetails?.links.length
      ? eventDetails?.links?.filter(
          item => item?.linkName !== '' && item?.link !== '',
        )
      : [];
    const payload = {
      eventName: eventDetails?.eventName?.trim(),
      location: eventDetails?.location,
      eventDetails: eventDetails.days.map((day, index) => ({
        eventDate: new Date(day?.eventDate).toISOString(),
        eventTime: moment(
          `${day.eventDate} ${day.eventTime}`,
          'YYYY-MM-DD h:mm A',
        )
          .utcOffset(0, true)
          .toISOString(),
        eventModule: day.module,
        // id: index,
      })),
      eventMode: eventDetails?.eventMode?.toLowerCase(),
      trainingMode: Array.isArray(eventDetails?.trainingMode)
        ? eventDetails.trainingMode
        : [],
      preSurvey: eventDetails?.preSurvey,
      postSurvey: eventDetails?.postSurvey,
      post3MonthSurvey: eventDetails?.post3Survey,
      demographicSurvey: eventDetails?.demographicSurvey,
      description: eventDetails?.description,
      // attachementDetails: eventDetails.attachementDetails,
      attachementDetails: validAttachment?.length
        ? validAttachment.map((file, index) => ({
            ...file,
            fileType: file?.fileType?.split('/')?.pop(),
            duration: index,
          }))
        : [],
      linkDetails: validLinks.length
        ? validLinks?.map((link, index) => ({
            linkName: link.linkName,
            link: link.link,
            id: index,
          }))
        : [],
      pillar: 'DF',
      eventId: eventDetails?.eventId,
      category: 'diffusion',
    };

    dispatch(
      editEventRequest({
        data: payload,
        id: eventDetailsValue?.id,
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

  const removeAttachment = (attachmentIndex: number) => {
    setEventDetails(prev => ({
      ...prev,
      attachementDetails: prev.attachementDetails.filter(
        (_, index) => index !== attachmentIndex,
      ),
    }));
  };

  const removeAttachmentFile = (attachmentIndex: number) => {
    setEventDetails(prev => ({
      ...prev,
      attachementDetails: prev.attachementDetails.map((item, index) =>
        index === attachmentIndex
          ? {
              ...item,
              attachementLink: '',
              attachementName: '',
              fileType: '',
            }
          : item,
      ),
    }));
  };

  const handleAttachmentNameText = (attachmentIndex: number, text: string) => {
    setEventDetails(prev => ({
      ...prev,
      attachementDetails: prev.attachementDetails.map((item, index) =>
        index === attachmentIndex
          ? {
              ...item,
              attachementName: text,
            }
          : item,
      ),
    }));
  };

  const onPressAttachmentUploadField = (index: number) => {
    setSelectedUploadFileIndex(index);
    setIsUploadModalVisible(true);
  };

  useEffect(() => {
    getModuleList();
    getEventModeList();
    getSurveyList();
    getTrainingModeList();
  }, []);

  useEffect(() => {
    if (isEdit) {
      getEventDetails();
    }
  }, [isEdit]);
  console.log('useKeyboardListner', keyboardHeight);

  return (
    <>
      <BaseContainer
        headerChildStyle={{flex: 0.1}}
        bodyChildrenStyle={{flex: 0.86}}
        headerChild={
          <NavigationHeader
            title={isEdit ? 'Edit Event' : 'Add Event'}
            navigation={navigation}
          />
        }
        bodyChildren={
          <>
            {/* <TouchableWithoutFeedback
              onPress={Keyboard.dismiss}
              accessible={false}> */}
            <View
              style={{
                height:
                  Platform.OS === 'android'
                    ? screenHeight * 0.79 - keyboardHeight
                    : undefined,
              }}>
              <KeyboardAwareScrollView
                style={{
                  height:
                    Platform.OS === 'android'
                      ? screenHeight * 0.79 - keyboardHeight
                      : undefined,

                  // height: screenHeight * 0.79 - keyboardHeight,
                  paddingHorizontal: moderateScale(20),
                  paddingTop: moderateScale(20),
                }}
                // onTouchStart={Keyboard.dismiss}
                keyboardShouldPersistTaps="handled">
                <InputField
                  label="Event Name"
                  isRequired
                  placeholder="Event Name"
                  placeholderTextColor={COLORS.gray_1}
                  value={eventDetails?.eventName}
                  onChange={value => {
                    const trimmedValue = value
                      ?.replace(/^\s+/, '')
                      .replace(/\s{2,}/g, ' ');

                    setEventDetails(prev => ({
                      ...prev,
                      eventName: trimmedValue,
                    }));
                    setError(prev => ({
                      ...prev,
                      eventName: validateEmptyField(trimmedValue, t),
                    }));
                  }}
                  maxLength={45}
                />
                <IntimationText message={error?.eventName} type={'error'} />

                <ActionField
                  triggerRootPress={true}
                  label="Location"
                  isRequired
                  value={eventDetails?.location}
                  placeholder="Search Location"
                  rightIcon={<RightArrow stroke={COLORS.green_1} />}
                  rightIconOnpress={() => {
                    navigation.navigate('diffusion_locationPick_fieldOfficer', {
                      getLocation: (location: any) => {
                        setEventDetails({
                          ...eventDetails,
                          location: location,
                        });
                        setError(prev => ({
                          ...prev,
                          location: validateEmptyField(location, t),
                        }));
                      },
                    });
                  }}
                />
                <IntimationText message={error?.location} type={'error'} />

                <View>
                  {eventDetails.days.map((item, index) => {
                    const firstIndex = index === 0;
                    return (
                      <View key={index?.toString()}>
                        {!firstIndex && (
                          <View style={styles.linkNameContainer}>
                            <Text style={styles.title_1}>
                              {`Event Date - Day ${index + 1}`}
                            </Text>
                            <TouchableOpacity
                              hitSlop={15}
                              activeOpacity={0.5}
                              onPress={() => removeDays(index)}>
                              <Delete2 />
                            </TouchableOpacity>
                          </View>
                        )}
                        <ActionField
                          triggerRootPress={true}
                          label={
                            firstIndex ? `Event Date - Day ${index + 1}` : ``
                          }
                          isRequired={firstIndex}
                          value={
                            item?.eventDate
                              ? moment(item.eventDate).format('DD/MM/YYYY')
                              : ''
                          }
                          placeholder="Select Date"
                          rightIcon={<Calendar width={20} height={20} />}
                          rightIconOnpress={() => {
                            setShowTimePicker(false);
                            setSelectedDays(index);
                            setShowDatePicker(true);
                          }}
                        />
                        {firstIndex && (
                          <IntimationText
                            message={error?.days?.eventDate}
                            type={'error'}
                          />
                        )}

                        <ActionField
                          triggerRootPress={true}
                          label={`Event Time - Day ${index + 1}`}
                          isRequired={firstIndex}
                          value={item.eventTime}
                          placeholder="Select Time"
                          rightIcon={
                            <Clock
                              stroke={COLORS.green_1}
                              width={20}
                              height={20}
                            />
                          }
                          rightIconOnpress={() => {
                            setShowDatePicker(false);
                            if (!eventDetails.days[index]?.eventDate) {
                              showToast(
                                'error',
                                'Please select a date first.',
                                '',
                              );
                              return;
                            }
                            setSelectedDays(index);
                            setShowTimePicker(true);
                          }}
                        />
                        {firstIndex && (
                          <IntimationText
                            message={error?.days?.eventTime}
                            type={'error'}
                          />
                        )}

                        <Text style={styles.title}>
                          {`Module - Day ${index + 1} `}
                          {firstIndex && <Text style={styles.required}>*</Text>}
                        </Text>

                        <FlatList
                          numColumns={2}
                          data={eventModuleList ?? []}
                          renderItem={({item}: any) => {
                            const isChecked = eventDetails?.days[
                              index
                            ]?.module.includes(item.id);
                            return (
                              <TouchableOpacity
                                onPress={() =>
                                  toggleModuleSelection(index, item?.id)
                                }
                                style={
                                  index % 2 == 0
                                    ? {
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        width: '45%',
                                        marginRight: '5%',
                                      }
                                    : {
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        width: '45%',
                                      }
                                }>
                                {isChecked ? <CheckBox /> : <UnCheckBox />}
                                <Text
                                  numberOfLines={1}
                                  style={styles.labelStyle}>
                                  {item?.label}
                                </Text>
                              </TouchableOpacity>
                            );
                          }}
                        />

                        {firstIndex && (
                          <View style={{marginTop: moderateScale(5)}}>
                            <IntimationText
                              message={error?.days?.module}
                              type={'error'}
                            />
                          </View>
                        )}
                      </View>
                    );
                  })}
                </View>

                <View style={styles.addBtnContainer}>
                  <TouchableOpacity
                    activeOpacity={0.5}
                    style={styles.addBtn}
                    onPress={() => addDays()}>
                    <Add />
                    <Text
                      style={FONTS.txtStyleFuturaMedium(14, COLORS.primary)}>
                      Add Days
                    </Text>
                  </TouchableOpacity>
                </View>

                <View>
                  <View>
                    <Text style={styles.title_1}>
                      Event Mode <Text style={styles.required}>*</Text>
                    </Text>
                    <RadioButton
                      data={eventModeList}
                      value={eventDetails?.eventMode}
                      onChangeValue={(item: any) => {
                        setEventDetails(prev => ({
                          ...prev,
                          eventMode: item?.id,
                          trainingMode:
                            eventDetails?.eventMode == item?.id
                              ? prev.trainingMode
                              : [],
                        }));
                        setError(prev => ({
                          ...prev,
                          eventMode: validateEmptyField(item?.id, t),
                        }));
                      }}
                      style={styles.radioBtnContainer}
                    />
                  </View>
                  <IntimationText message={error?.eventMode} type={'error'} />
                </View>
                <CustomDropdown
                  rightIcon={<DownArrow />}
                  isMultiSelect={true}
                  label="Training Mode"
                  isRequired
                  placeholder={
                    Array.isArray(eventDetails?.trainingMode) &&
                    eventDetails?.trainingMode?.length > 0
                      ? eventDetails?.trainingMode.join(', ')
                      : 'Select Training Mode'
                  }
                  data={
                    eventDetails?.eventMode === 'offline'
                      ? trainingOptions
                      : onlineTrainingOptions
                  }
                  valueField="label"
                  multiSelectValue={eventDetails?.trainingMode}
                  onMuliSelectChange={item => {
                    setEventDetails(prev => ({
                      ...prev,
                      trainingMode: item,
                    }));
                    setError(prev => ({
                      ...prev,
                      trainingMode: validateStringArrayField(item, t),
                    }));
                  }}
                />
                <IntimationText message={error?.trainingMode} type={'error'} />

                <CustomDropdown
                  // customContainer={styles.customContainer}
                  label="Demographic Survey"
                  isRequired
                  placeholder="Select Demographic Survey*"
                  data={demographicSurveyList}
                  value={eventDetails?.demographicSurvey}
                  onChange={item => {
                    setEventDetails(prev => ({
                      ...prev,
                      demographicSurvey: item?.value,
                    }));
                    setError(prev => ({
                      ...prev,
                      demographicSurvey: validateEmptyField(item?.value, t),
                    }));
                  }}
                />
                <IntimationText
                  message={error?.demographicSurvey}
                  type={'error'}
                />

                <CustomDropdown
                  label="Pre - Survey"
                  isRequired
                  placeholder="Select Pre - Survey"
                  data={preSurveyList}
                  value={eventDetails?.preSurvey}
                  onChange={item => {
                    setEventDetails(prev => ({
                      ...prev,
                      preSurvey: item?.value,
                    }));
                    setError(prev => ({
                      ...prev,
                      preSurvey: validateEmptyField(item?.value, t),
                    }));
                  }}
                />
                <IntimationText message={error?.preSurvey} type={'error'} />

                <CustomDropdown
                  label="Post - Survey"
                  isRequired
                  placeholder="Select Post - Survey"
                  data={postSurveyList}
                  value={eventDetails?.postSurvey}
                  onChange={item => {
                    setEventDetails(prev => ({
                      ...prev,
                      postSurvey: item?.value,
                    }));
                    setError(prev => ({
                      ...prev,
                      postSurvey: validateEmptyField(item?.value, t),
                    }));
                  }}
                />
                <IntimationText message={error?.postSurvey} type={'error'} />

                <CustomDropdown
                  label="Post 3 Months - Survey"
                  isRequired
                  placeholder="Select Post 3 Months - Survey"
                  data={post3monthSurveyList}
                  value={eventDetails?.post3Survey}
                  onChange={item => {
                    setEventDetails(prev => ({
                      ...prev,
                      post3Survey: item?.value,
                    }));
                    setError(prev => ({
                      ...prev,
                      post3Survey: validateEmptyField(item?.value, t),
                    }));
                  }}
                />
                <IntimationText message={error?.post3Survey} type={'error'} />

                <InputField
                  label="Description"
                  placeholder="Description"
                  placeholderTextColor={COLORS.gray_1}
                  value={eventDetails?.description}
                  onChange={value => {
                    setEventDetails(prev => ({...prev, description: value}));
                  }}
                  maxLength={600}
                />

                <View>
                  <Text style={styles.title}>Attachments</Text>
                  {eventDetails?.attachementDetails?.map((item, index) => {
                    return (
                      <View key={index?.toString()} style={{}}>
                        {index != 0 && (
                          <View style={styles.linkNameContainer}>
                            <Text style={styles.title_1}>{`Attachment Name - ${
                              index + 1
                            }`}</Text>
                            <TouchableOpacity
                              hitSlop={15}
                              activeOpacity={0.5}
                              onPress={() => {
                                removeAttachment(index);
                              }}>
                              <Delete2 />
                            </TouchableOpacity>
                          </View>
                        )}
                        <InputField
                          label={
                            index == 0 ? `Attachment Name - ${index + 1}` : ``
                          }
                          placeholder="Attachment Name"
                          placeholderTextColor={COLORS.gray_1}
                          value={decodeURIComponent(
                            item?.attachementName ?? '',
                          )?.replace(/\.[^/.]+$/, '')}
                          onChange={value =>
                            handleAttachmentNameText(index, value)
                          }
                          maxLength={45}
                        />
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}>
                          <View style={{flex: 1}}>
                            <ActionField
                              label="Attachment File"
                              placeholder="Upload File"
                              value={decodeURIComponent(
                                item?.attachementLink ?? '',
                              )
                                ?.split('_')
                                ?.slice(1)
                                ?.join('_')}
                              triggerRootPress={!item?.attachementLink}
                              // rightTouchDisable={
                              //   item?.attachementLink ? true : false
                              // }
                              rightIconOnpress={() => {
                                onPressAttachmentUploadField(index);
                              }}
                              rightIcon={
                                // item?.attachementLink === '' &&
                                <Upload1 width={18} height={18} />
                              }
                            />
                          </View>
                          {item?.attachementLink && (
                            <TouchableOpacity
                              onPress={() => {
                                removeAttachmentFile(index);
                              }}
                              style={{
                                marginTop: '7%',
                                marginLeft: '5%',
                              }}
                              activeOpacity={0.5}>
                              <Delete1 />
                            </TouchableOpacity>
                          )}
                        </View>
                      </View>
                    );
                  })}
                  <View style={styles.addBtnContainer}>
                    <TouchableOpacity
                      activeOpacity={0.5}
                      style={styles.addBtn}
                      onPress={() => {
                        setEventDetails(prev => ({
                          ...prev,
                          attachementDetails: [
                            ...prev.attachementDetails,
                            {
                              attachementLink: '',
                              attachementName: '',
                              duration: 0,
                              fileType: '',
                            },
                          ],
                        }));
                      }}>
                      <Add />
                      <Text
                        style={FONTS.txtStyleFuturaMedium(14, COLORS.primary)}>
                        Add Attachment
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View>
                  <Text style={styles.title}>Links</Text>
                  {eventDetails?.links?.map((item, index) => {
                    return (
                      <View key={index?.toString()}>
                        {index != 0 && (
                          <View style={styles.linkNameContainer}>
                            <Text style={styles.title_1}>{`Link Name - ${
                              index + 1
                            }`}</Text>
                            <TouchableOpacity
                              hitSlop={15}
                              activeOpacity={0.5}
                              onPress={() => removeLink(index)}>
                              <Delete2 />
                            </TouchableOpacity>
                          </View>
                        )}
                        <InputField
                          label={index == 0 ? `Link Name - ${index + 1}` : ``}
                          placeholder="Link Name"
                          placeholderTextColor={COLORS.gray_1}
                          value={item?.linkName}
                          onChange={value =>
                            handleLinkInputChange(index, 'linkName', value)
                          }
                          maxLength={45}
                        />
                        <InputField
                          label={`Link - ${index + 1}`}
                          placeholder="Link"
                          autoCapitalize="none"
                          placeholderTextColor={COLORS.gray_1}
                          value={item?.link}
                          onChange={value =>
                            handleLinkInputChange(index, 'link', value)
                          }
                        />
                      </View>
                    );
                  })}
                </View>
                <View
                  style={[
                    styles.addBtnContainer,
                    {marginBottom: moderateScale(100)},
                  ]}>
                  <TouchableOpacity
                    activeOpacity={0.5}
                    style={styles.addBtn}
                    onPress={() => addLinks()}>
                    <Add />
                    <Text
                      style={FONTS.txtStyleFuturaMedium(14, COLORS.primary)}>
                      Add Link
                    </Text>
                  </TouchableOpacity>
                </View>
              </KeyboardAwareScrollView>
            </View>
            {/* </TouchableWithoutFeedback> */}
            <View style={styles.btnContainer}>
              <Button
                label="Submit"
                onPress={() => (isEdit ? handleEdit() : handleSubmit())}
              />
            </View>

            <FileUploadModal
              isVisible={isUploadModalVisible}
              handleClose={() => {
                setIsUploadModalVisible(false);
                setUploadedFile(null);
                setSelectedUploadFileIndex(null);
              }}
              pickFile={pickFile}
              supportingFormat="Supported formates: PNG, JPG & PDF"
              uploadedFile={uploadedFile}
              handleRemoveFile={() => setUploadedFile(null)}
              isFileUploading={isFileUploadLoading}
              handleFileUpload={handleFileUpload}
            />

            <CrazyModal
              modalContainerStyle={{
                borderRadius: 20,
              }}
              isVisible={isUpdateSuccessModalVisible}>
              <View style={styles.closeIconContainer}>
                <TouchableOpacity hitSlop={15} onPress={() => handleClose()}>
                  <Close />
                </TouchableOpacity>
              </View>
              <View style={styles.modalContentContainer}>
                <View style={styles.modalShadowContainer}>
                  <SuccessLarge />
                  <Text style={styles.promptContainer}>Success!</Text>
                  <Text style={[styles.promptContainer_1, {lineHeight: 30}]}>
                    {isEdit
                      ? 'The Event Has Been Edited!'
                      : 'The Event Has Been Created!'}
                  </Text>
                </View>
              </View>
              <View style={styles.modalFooter}>
                <Button
                  buttonStyle={{height: moderateScale(35)}}
                  label={'Close'}
                  onPress={() => handleClose()}
                />
              </View>
            </CrazyModal>
          </>
        }
      />
      <DateTimePickerModal
        pickerStyleIOS={{
          alignSelf: 'center',
        }}
        isVisible={showDatePicker}
        mode="date"
        onConfirm={onChangeDate}
        onCancel={hideDatePicker}
        date={
          eventDetails?.days?.[selectedDays]?.eventDate
            ? new Date(eventDetails.days[selectedDays].eventDate)
            : new Date()
        }
        display="inline"
        minimumDate={new Date(new Date().setDate(new Date().getDate()))}
      />
      <DateTimePickerModal
        pickerStyleIOS={{
          alignSelf: 'center',
        }}
        isVisible={showTimePicker}
        mode="time"
        onCancel={() => {
          setShowTimePicker(false);
        }}
        display="spinner"
        minimumDate={new Date(new Date().setDate(new Date().getDate()))}
        date={(() => {
          const selectedDay = eventDetails?.days?.[selectedDays];

          if (!selectedDay?.eventDate) return new Date(); // fallback

          const selectedDate = new Date(selectedDay.eventDate);
          const today = new Date();

          // Check if selected date is today
          const isToday =
            selectedDate.getFullYear() === today.getFullYear() &&
            selectedDate.getMonth() === today.getMonth() &&
            selectedDate.getDate() === today.getDate();

          // If time is already selected, parse and return it
          if (selectedDay.eventTime) {
            const time = moment(selectedDay.eventTime, 'h:mm A');
            const dateWithTime = new Date(selectedDate);
            dateWithTime.setHours(time.hours());
            dateWithTime.setMinutes(time.minutes());
            return dateWithTime;
          }

          return isToday ? today : new Date(selectedDate.setHours(0, 0, 0, 0)); // 12:00 AM for future date
        })()}
        onConfirm={selectedTime => {
          if (selectedTime) {
            const selectedDateStr = eventDetails.days[selectedDays]?.eventDate;

            if (!selectedDateStr) {
              showToast('error', 'Please select a date first.', '');
              setShowTimePicker(false);
              setSelectedDays(null);
              return;
            }

            const selectedDate = new Date(selectedDateStr);
            const fullDateTime = new Date(selectedDate);

            fullDateTime.setHours(selectedTime.getHours());
            fullDateTime.setMinutes(selectedTime.getMinutes());
            fullDateTime.setSeconds(0);
            fullDateTime.setMilliseconds(0);

            const now = new Date();

            if (fullDateTime > now) {
              onChangeTime(selectedTime);
            } else {
              showToast('error', 'Please select a future time.', '');
            }

            setShowTimePicker(false);
            setSelectedDays(null);
          } else {
            setShowTimePicker(false);
            setSelectedDays(null);
          }
        }}
      />
    </>
  );
};

export default Diffusion_AddEvent;
