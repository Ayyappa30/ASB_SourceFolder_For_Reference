// core
import {types} from '@react-native-documents/picker';
import {t} from 'i18next';
import React, {useState} from 'react';
import {ActivityIndicator, Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {CC_EditLessonRouteProp, NavigationProp} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {fileUploadRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';
import {editCCLessonRequest} from '../../../../../../redux/slices/main/fieldOfficer/cc/trainingModuleSlice';

// utility
import {documentPicker} from '../../../../../../utility/documentPicker';
import {validateEmptyField} from '../../../../../../utility/inputValidations';

// svg icons
import Delete from '../../../../../../assets/svg/event/delete.svg';
import Upload1 from '../../../../../../assets/svg/event/upload.svg';
import Upload from '../../../../../../assets/svg/modal/uploadIcon.svg';
import Close from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';

// custom components
import ActionField from '../../../../../../components/actionField';
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import CustomDropdown from '../../../../../../components/dropdown';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import IntimationText from '../../../../../../components/intimationText';
import {showToast} from '../../../../../../components/toastMessage';
import FileUploadModal from '../../../../../../components/fileUploadModal';

interface LessonDetailsType {
  title: string;
  materialType: string;
  description: string;
  attachments: any;
}

const CC_EditLesson: React.FC = () => {
  const dispatch = useAppDispatch();

  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_EditLessonRouteProp>();
  const {
    title,
    profileType,
    description,
    attachementDetails,
    lessonNumber,
    id,
  } = route?.params?.data ?? {};
  const moduleDetails = route?.params?.moduleDetails;

  // state
  const [lessonDetails, setLessonDetails] = useState<LessonDetailsType>({
    title: title ?? '',
    materialType: profileType ?? '',
    description: description ?? '',
    attachments: attachementDetails[0] ?? null,
  });

  const [error, setError] = useState({
    title: '',
    materialType: '',
    description: '',
    attachments: '',
  });
  const [isFileUploadLoading, setIsFileUploadLoading] = useState(false);
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<any[]>([]);
  const materialTypeOption = [
    {label: 'Image', value: 'poster'},
    {label: 'Books', value: 'text'},
    {label: 'Video', value: 'video'},
  ];
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);

  const handleEditLesson = () => {
    const payload = {
      title: lessonDetails?.title,
      profileType: lessonDetails?.materialType,
      attachementDetails: [
        {
          attachementName:
            lessonDetails?.attachments?.attachementName ??
            lessonDetails?.attachments?.fileName?.substring(
              0,
              lessonDetails?.attachments?.fileName.lastIndexOf('.'),
            ),
          attachementLink:
            lessonDetails?.attachments?.attachementLink ??
            lessonDetails?.attachments?.url,
          fileType:
            lessonDetails?.attachments?.fileType ??
            lessonDetails?.attachments?.fileName?.split('.')?.pop(),
          duration: parseInt(lessonDetails?.attachments?.duration ?? 1),
        },
      ],
      description: lessonDetails?.description,
      module: moduleDetails?.moduleName,
      trainingId: parseInt(moduleDetails?.id),
      lessonNumber: parseInt(lessonNumber),
    };
    dispatch(
      editCCLessonRequest({
        data: payload,
        id: id,
        async callBack(response: any) {
          setIsUpdateSuccessModalVisible(true);
        },
        async errCallBack(error: any) {
          showToast('error', 'Fail To Update Lesson', error);
        },
      }),
    );
  };

  const pickFile = async () => {
    const pickedFile = await documentPicker([
      types.video,
      types.images,
      types.pdf,
    ]);
    if (pickedFile) {
      setUploadedFile([pickedFile]);
    }
  };

  const handleDeleteFile = () => {
    setLessonDetails(prev => ({
      ...prev,
      attachments: null,
    }));
  };

  const isVideoFile = (filename: string) => {
    const videoExtensions = ['.mp4', '.mov', '.m4v', '.webm', '.avi', '.mkv'];
    const lower = filename.toLowerCase();
    return videoExtensions.some(ext => lower.endsWith(ext));
  };

  const isPdfFile = (filename: string) => {
    return filename.toLowerCase().endsWith('.pdf');
  };

  const isImageFile = (filename: string) => {
    const imageExtensions = [
      '.jpg',
      '.jpeg',
      '.png',
      '.gif',
      '.bmp',
      '.webp',
      '.heic',
      '.svg',
    ];
    return imageExtensions.some(ext => filename.toLowerCase().endsWith(ext));
  };

  const handleFileUpload = () => {
    if (uploadedFile?.length > 0) {
      setIsFileUploadLoading(true);
      const formData = new FormData();
      const durations: any = [];

      uploadedFile.forEach(file => {
        formData.append('files', file);
        durations.push(file?.duration ?? '1');
      });
      formData.append('duration', durations.join(','));

      dispatch(
        fileUploadRequest({
          data: formData,
          async callBack(response: any) {
            console.log('FILE RES', response);
            // setLessonDetails(prev => ({
            //   ...prev,

            // }));
            if (isVideoFile(response?.successRes[0]?.fileName)) {
              setLessonDetails(prev => ({
                ...prev,
                attachments: response?.successRes[0],
                materialType: 'video',
              }));
            } else if (isPdfFile(response?.successRes[0]?.fileName)) {
              setLessonDetails(prev => ({
                ...prev,
                attachments: response?.successRes[0],
                materialType: 'text',
              }));
            } else if (isImageFile(response?.successRes[0]?.fileName)) {
              setLessonDetails(prev => ({
                ...prev,
                attachments: response?.successRes[0],
                materialType: 'poster',
              }));
            }
            setError(prev => ({
              ...prev,
              attachments: validateEmptyField(
                response?.successRes[0]?.fileName,
                t,
              ),
            }));
            setIsUploadModalVisible(false);
            setUploadedFile([]);
          },
          async errCallBack(response: any) {
            showToast('error', 'Fail To Upload File', response);
          },
        }),
      ).finally(() => {setIsFileUploadLoading(false)});
    }
  };

  const isValid = (): boolean => {
    let isValid = true;
    let message = t('field_cannot_be_empty');
    const newErrors = {...error};

    const {title, materialType, description, attachments} = lessonDetails;

    if (!title.trim()) {
      newErrors.title = message;
      isValid = false;
    }
    if (!materialType.trim()) {
      newErrors.materialType = message;
      isValid = false;
    }
    if (!description.trim()) {
      newErrors.description = message;
      isValid = false;
    }
    if (attachments == null) {
      newErrors.attachments = message;
      isValid = false;
    }

    setError(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (!isValid()) return;
    handleEditLesson();
  };

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title="Resources"
          navigation={navigation}
          // rightIcon={<Edit />}
        />
      }
      bodyChildren={
        <View style={styles.container}>
          <KeyboardAwareScrollView
            style={styles.container_2}
            contentContainerStyle={styles.contentContainer_1}
            extraScrollHeight={0}
            keyboardShouldPersistTaps="handled"
            enableOnAndroid={true}>
            <View>
              <InputField
                label="Lesson Title"
                isRequired
                placeholder="Title"
                placeholderTextColor={COLORS.gray_1}
                value={lessonDetails?.title}
                onChange={value => {
                  setLessonDetails(prev => ({...prev, title: value}));
                  setError(prev => ({
                    ...prev,
                    title: validateEmptyField(value, t),
                  }));
                }}
              />
              <IntimationText
                message={error?.title ? 'Lesson Title is required' : ''}
                type={'error'}
              />

              <CustomDropdown
                label="Material Type"
                isRequired
                placeholder="Select Material Type"
                data={materialTypeOption}
                value={lessonDetails?.materialType}
                onChange={item => {
                  setLessonDetails(prev => ({
                    ...prev,
                    materialType: item?.value,
                  }));
                  setError(prev => ({
                    ...prev,
                    title: validateEmptyField(item?.value, t),
                  }));
                }}
              />
              <IntimationText
                message={error?.materialType ? 'Material Type is required' : ''}
                type={'error'}
              />

              <InputField
                label="Description"
                isRequired
                placeholder="Description"
                placeholderTextColor={COLORS.gray_1}
                value={lessonDetails?.description}
                onChange={value => {
                  setLessonDetails(prev => ({...prev, description: value}));
                  setError(prev => ({
                    ...prev,
                    description: validateEmptyField(value, t),
                  }));
                }}
              />
              <IntimationText
                message={error?.description ? 'Description is required' : ''}
                type={'error'}
              />

              <View>
                <Text style={styles.labelStyle_1}>
                  Attachment <Text style={styles.required}>*</Text>
                </Text>

                <View style={styles.fileContainer}>
                  <View style={{width: '85%'}}>
                    <ActionField
                      triggerRootPress={true}
                      placeholder="Upload"
                      value={
                        lessonDetails?.attachments?.attachementName ??
                        lessonDetails?.attachments?.fileName ??
                        ''
                      }
                      rightIcon={<Upload1 />}
                      rightIconOnpress={() => setIsUploadModalVisible(true)}
                      containerStyle={{borderColor: COLORS.primary}}
                    />
                  </View>
                  <TouchableOpacity
                    activeOpacity={0.5}
                    onPress={() => handleDeleteFile()}>
                    <Delete />
                  </TouchableOpacity>
                </View>
                <IntimationText
                  message={error?.attachments ? 'Attachment is Required' : ''}
                  type={'error'}
                />
              </View>
            </View>
          </KeyboardAwareScrollView>
          <View style={styles.buttonContainer_1}>
            <Button label="Submit" onPress={() => handleSubmit()} />
          </View>

          <FileUploadModal
            isVisible={isUploadModalVisible}
            handleClose={() => {
              setIsUploadModalVisible(false);
              setUploadedFile([]);
            }}
            pickFile={pickFile}
            supportingFormat="Supported formates: PNG, JPG, MP4 & PDF"
            uploadedFile={uploadedFile[0]}
            handleRemoveFile={() => setUploadedFile([])}
            isFileUploading={isFileUploadLoading}
            handleFileUpload={handleFileUpload}
          />

          <CrazyModal isVisible={isUpdateSuccessModalVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity hitSlop={15} onPress={() => handleClose()}>
                <Close />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <SuccessLarge />
              <Text style={styles.promptContainer_1}>Success!</Text>
              <Text style={[styles.promptContainer_2, {lineHeight: 35}]}>
                The Lesson Has Been Updated!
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

export default CC_EditLesson;
