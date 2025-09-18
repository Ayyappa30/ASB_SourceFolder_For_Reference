// core
import {types} from '@react-native-documents/picker';
import {t} from 'i18next';
import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {
  Diffusion_TrainingLessonListRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {fileUploadRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';
import {
  createLessonRequest,
  deleteTrainingModuleLessonRequest,
  getTrainingModuleLessonListRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/trainingModuleSlice';

// utility
import {documentPicker} from '../../../../../../utility/documentPicker';
import {validateEmptyField} from '../../../../../../utility/inputValidations';

// svg icons
import Add from '../../../../../../assets/svg/common/add.svg';
import Delete1 from '../../../../../../assets/svg/modal/delete.svg';
import Upload from '../../../../../../assets/svg/modal/uploadIcon.svg';
import AddModules from '../../../../../../assets/svg/training/addModule.svg';
import Close from '../../../../../../assets/svg/modal/close.svg';
import CloseLarge from '../../../../../../assets/svg/training/dashboard/closeLarge.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';
import Delete from '../../../../../../assets/svg/training/delete.svg';
import Edit from '../../../../../../assets/svg/training/edit.svg';
import Jpg from '../../../../../../assets/svg/training/jpg.svg';
import Mp4 from '../../../../../../assets/svg/training/mp4.svg';
import Pdf from '../../../../../../assets/svg/training/pdf.svg';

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

const NoDataFound = ({
  loading,
  setIsUploadModalVisible,
}: {
  loading: boolean;
  setIsUploadModalVisible: any;
}) => {
  if (loading) return;
  return (
    <View style={styles.container_1}>
      <View style={styles.emptyListContainer}>
        <AddModules />
        <Text style={styles.noModuleFound}>No Lessons Found</Text>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => setIsUploadModalVisible(true)}>
          <Add />
          <Text style={styles.addText}>Add Lessons</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
const Diffusion_TrainingLessonList: React.FC = () => {
  const dispatch = useAppDispatch();

  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_TrainingLessonListRouteProp>();
  const moduleDetails = route?.params?.moduleDetails;

  // states
  const [lessonList, setLessonList] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [isDeletePromptVisible, setIsDeletePromptVisible] = useState(false);
  const [isDeleteSuccessModalVisible, setIsDeleteSuccessModalVisible] =
    useState(false);
  const [selectedLesson, setSelectedLesson] = useState<any>({});
  const [isFileUploadLoading, setIsFileUploadLoading] = useState(false);
  const [uploadedFileData, setUploadedFileData] = useState({
    file: null as any,
    materialType: '',
    lessonTitle: '',
    description: '',
  });
  const materialTypeOption = [
    {label: 'Image', value: 'poster'},
    {label: 'Books', value: 'books'},
    {label: 'Video', value: 'video'},
  ];
  const [error, setError] = useState({
    materialType: '',
    lessonTitle: '',
    description: '',
  });

  const fetchTrainingModuleLessonList = async (
    targetPage = 1,
    isFresh = false,
  ) => {
    if (loading || (!hasMore && !isFresh)) return;

    setLoading(true);

    dispatch(
      getTrainingModuleLessonListRequest({
        data: {
          id: moduleDetails?.id,
          page: targetPage,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.lesson?.data) &&
            response?.lesson?.data?.length > 0
              ? response?.lesson?.data
              : [];
          const meta = response?.lesson?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setLessonList(prev =>
            targetPage === 1 ? newData : [...prev, ...newData],
          );
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    ).finally(() => {
      setLoading(false);
    });
  };

  const handleDeleteModule = () => {
    // Proceed to API call if needed
    dispatch(
      deleteTrainingModuleLessonRequest({
        data: {
          id: selectedLesson?.id,
        },
        async callBack(response: any) {
          setIsDeleteSuccessModalVisible(true);
          fetchTrainingModuleLessonList(1, true);
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    );
  };

  const handleCreateLesson = () => {
    const payload = {
      title: uploadedFileData?.lessonTitle,
      profileType: uploadedFileData?.materialType,
      attachementDetails: [
        {
          attachementName: uploadedFileData?.file?.fileName?.substring(
            0,
            uploadedFileData?.file?.fileName.lastIndexOf('.'),
          ),
          attachementLink: uploadedFileData?.file?.url,
          fileType: uploadedFileData?.file?.fileName?.split('.')?.pop(),
          duration: parseInt(uploadedFileData?.file?.duration),
          id: 0,
        },
      ],
      description: uploadedFileData?.description,
      module: moduleDetails?.moduleName,
      trainingId: moduleDetails?.id,
      lessonNumber: moduleDetails?.lessonCount + 1,
    };
    dispatch(
      createLessonRequest({
        data: payload,
        async callBack(response: any) {
          showToast(
            'success',
            'Lesson Uploaded',
            'Lesson Uploaded Successfully ',
          );
          fetchTrainingModuleLessonList(1, true);
        },
        async errCallBack(error: any) {
          showToast('error', 'Fail To Create Lesson', error);
        },
      }),
    );
    setUploadedFileData({
      file: null,
      materialType: '',
      lessonTitle: '',
      description: '',
    });
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const renderItem = ({item}: {item: any}) => {
    // Extract icon rendering logic to a variable
    let icon = null;
    if (item?.profileType === 'books') {
      icon = <Pdf />;
    } else if (item?.profileType === 'poster') {
      icon = <Jpg />;
    } else if (item?.profileType === 'video') {
      icon = <Mp4 />;
    }

    return (
      <TouchableOpacity
        activeOpacity={0.5}
        style={styles.cardContainer}
        onPress={() =>
          navigation.navigate('diffusion_viewLesson_fieldOfficer', {
            id: item?.id,
            moduleDetails: moduleDetails,
          })
        }>
        <View style={styles.imgContainer_1}>{icon}</View>
        <View style={styles.detailsContainer}>
          <Text numberOfLines={1} style={styles.title}>
            {item?.title}
          </Text>

          <View style={styles.detailsContainer_1}>
            <View style={styles.space}>
              <Text style={styles.labelStyle}>Module: 01</Text>
              <Text style={styles.labelStyle}>
                {`Lessons: ${item?.lessonNumber ?? ''}`}
              </Text>
            </View>
            <View style={styles.iconContainer}>
              <TouchableOpacity
                hitSlop={15}
                activeOpacity={0.5}
                onPress={() => {
                  navigation.navigate(
                    'diffusion_training_editLesson_fieldOfficer',
                    {data: item, moduleDetails: moduleDetails},
                  );
                }}>
                <Edit />
              </TouchableOpacity>
              <TouchableOpacity
                hitSlop={15}
                activeOpacity={0.5}
                onPress={() => {
                  setSelectedLesson(item);
                  setIsDeletePromptVisible(true);
                }}>
                <Delete />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const pickFile = async () => {
    const pickedFile = await documentPicker([
      types.video,
      types.images,
      types.pdf,
    ]);
    const uploadedFile: any = [pickedFile];
    if (uploadedFile?.length > 0) {
      setIsFileUploadLoading(true);
      const formData = new FormData();
      const durations: any = [];

      uploadedFile?.forEach((file: any) => {
        formData.append('files', file);
        durations.push(file?.duration ?? '1');
      });
      formData.append('duration', durations.join(','));

      dispatch(
        fileUploadRequest({
          data: formData,
          async callBack(response: any) {
            setUploadedFileData(prev => ({
              ...prev,
              file: response?.successRes[0],
            }));
          },
          async errCallBack(response: any) {
            setUploadedFileData({
              file: null,
              materialType: '',
              lessonTitle: '',
              description: '',
            });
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

    const {materialType, lessonTitle, description} = uploadedFileData;

    if (!materialType.trim()) {
      newErrors.materialType = message;
      isValid = false;
    }
    if (!lessonTitle.trim()) {
      newErrors.lessonTitle = message;
      isValid = false;
    }
    if (!description.trim()) {
      newErrors.description = message;
      isValid = false;
    }

    setError(newErrors);
    return isValid;
  };

  const handleLessonUpload = () => {
    if (!isValid()) return;
    setIsUploadModalVisible(false);
    handleCreateLesson();
  };

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      setHasMore(true);
      setLessonList([]);
      fetchTrainingModuleLessonList(1, true);
    }, []),
  );

  useEffect(() => {
    if (page !== 1) fetchTrainingModuleLessonList(page);
  }, [page]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title="Resources"
          navigation={navigation}
          rightIcon={<Add />}
          onRightIconPress={() => setIsUploadModalVisible(true)}
        />
      }
      bodyChildren={
        <>
          <View style={[styles.container]}>
            <View style={styles.title_1Container}>
              <Text style={styles.title_1}>{moduleDetails?.trainingName}</Text>
              <View style={styles.title_2Container}>
                {/* <Text style={styles.title_2}>{moduleDetails?.moduleName}</Text>
                <View style={styles.seperator} /> */}
                <Text style={styles.title_2}>
                  Lessons: {lessonList?.length}
                </Text>
              </View>
            </View>
            <FlatList
              contentContainerStyle={styles.contentContainer}
              data={lessonList}
              renderItem={renderItem}
              keyExtractor={(item: any) => item?.id}
              onEndReached={loadMore}
              onEndReachedThreshold={0.5}
              ListEmptyComponent={
                <NoDataFound
                  loading={loading}
                  setIsUploadModalVisible={setIsUploadModalVisible}
                />
              }
              ListFooterComponent={
                loading ? (
                  <ActivityIndicator size="small" color={COLORS.primary} />
                ) : null
              }
            />
          </View>

          <CrazyModal isVisible={isUploadModalVisible}>
            <View style={{alignSelf: 'flex-end'}}>
              <TouchableOpacity
                onPress={() => {
                  setIsUploadModalVisible(false);
                  setUploadedFileData({
                    file: null,
                    materialType: '',
                    lessonTitle: '',
                    description: '',
                  });
                }}>
                <Close />
              </TouchableOpacity>
            </View>
            <View>
              <Text style={styles.header_1}>Upload</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.5}
              style={styles.uploadContainer}
              onPress={() => pickFile()}>
              <Upload />
              <Text style={styles.chooseFile}>Choose File</Text>
              <Text style={styles.supportFormat}>
                Supported formates: MP4, JPEG and PDF
              </Text>
            </TouchableOpacity>

            {uploadedFileData?.file && (
              <View>
                <ActionField
                  label="Uploaded"
                  value={uploadedFileData?.file?.fileName ?? ''}
                  rightIcon={<Delete1 />}
                  rightIconOnpress={() =>
                    setUploadedFileData({
                      file: null,
                      materialType: '',
                      lessonTitle: '',
                      description: '',
                    })
                  }
                  containerStyle={{borderColor: COLORS.primary}}
                />
                <CustomDropdown
                  label="Material Type"
                  placeholder="Select Material Type"
                  isRequired={true}
                  data={materialTypeOption}
                  value={uploadedFileData?.materialType}
                  onChange={item => {
                    setUploadedFileData(prev => ({
                      ...prev,
                      materialType: item?.value,
                    }));
                    setError(prev => ({
                      ...prev,
                      materialType: validateEmptyField(item?.value, t),
                    }));
                  }}
                />
                <IntimationText
                  message={
                    error?.materialType ? 'Material Type is required' : ''
                  }
                  type={'error'}
                />
                <InputField
                  label="Lesson Title"
                  placeholder="Lesson Title"
                  isRequired={true}
                  placeholderTextColor={COLORS.gray_1}
                  value={uploadedFileData?.lessonTitle}
                  onChange={value => {
                    setUploadedFileData(prev => ({
                      ...prev,
                      lessonTitle: value,
                    }));
                    setError(prev => ({
                      ...prev,
                      lessonTitle: validateEmptyField(value, t),
                    }));
                  }}
                />
                <IntimationText
                  message={error?.lessonTitle ? 'Lesson Title is required' : ''}
                  type={'error'}
                />
                <InputField
                  label="Description"
                  placeholder="Description"
                  isRequired={true}
                  placeholderTextColor={COLORS.gray_1}
                  value={uploadedFileData?.description}
                  onChange={value => {
                    setUploadedFileData(prev => ({
                      ...prev,
                      description: value,
                    }));
                    setError(prev => ({
                      ...prev,
                      description: validateEmptyField(value, t),
                    }));
                  }}
                />
              </View>
            )}
            <IntimationText
              message={error?.description ? 'Description is required' : ''}
              type={'error'}
            />

            <Button
              disabled={!uploadedFileData?.file}
              loader={isFileUploadLoading}
              buttonStyle={styles.uploadButton}
              label="Upload Lesson"
              onPress={() => handleLessonUpload()}
            />
          </CrazyModal>

          <CrazyModal isVisible={isDeletePromptVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setSelectedLesson({});
                  setIsDeletePromptVisible(false);
                }}><Close /></TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <CloseLarge />
              <Text style={styles.promptContainer}>
                Are you sure you want to delete this lesson
              </Text>
              <View style={styles.modalFooter}>
                <Button
                  type="outlined"
                  label={'Cancel'}
                  onPress={() => {
                    setSelectedLesson({});
                    setIsDeletePromptVisible(false);
                  }}
                  buttonStyle={styles.modalFooterBtn}
                />
                <Button
                  label={'Delete'}
                  onPress={() => {
                    handleDeleteModule();
                    setIsDeletePromptVisible(false);
                  }}
                  buttonStyle={styles.modalFooterBtn}
                />
              </View>
            </View>
          </CrazyModal>

          <CrazyModal isVisible={isDeleteSuccessModalVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setSelectedLesson({});
                  setIsDeleteSuccessModalVisible(false);
                }}><Close /></TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <SuccessLarge />
              <Text
                style={[
                  styles.promptContainer,
                  FONTS.txtStyleFuturaRegular(19, COLORS.blue_11),
                ]}>
                Success!
              </Text>
              <Text
                style={[
                  styles.promptContainer,
                  FONTS.txtStyleFuturaSemiBold(22, COLORS.black_1),
                  {lineHeight: 35},
                ]}>
                Resource Deleted Successfully!
              </Text>
              <View style={styles.modalFooter}>
                <Button
                  label={'Close'}
                  onPress={() => {
                    setSelectedLesson({});
                    setIsDeleteSuccessModalVisible(false);
                  }}
                />
              </View>
            </View>
          </CrazyModal>
        </>
      }
    />
  );
};

export default Diffusion_TrainingLessonList;
