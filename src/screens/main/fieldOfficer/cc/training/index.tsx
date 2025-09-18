// core
import React, {useCallback, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS, IMAGES} from '../../../../../themes';
import {styles} from './styles';

// redux
import {useAppDispatch} from '../../../../../redux/hooks';
import {
  createCCTrainingModuleRequest,
  deleteCCTrainingModuleRequest,
  getCCTrainingModuleListRequest,
  updateCCTrainingModuleRequest,
} from '../../../../../redux/slices/main/fieldOfficer/cc/trainingModuleSlice';

// Routes
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../routes';

// svg icons
import Add from '../../../../../assets/svg/common/add.svg';
import Add1 from '../../../../../assets/svg/common/add_1.svg';
import Search from '../../../../../assets/svg/common/search.svg';
import AddModules from '../../../../../assets/svg/training/addModule.svg';
import Close from '../../../../../assets/svg/training/dashboard/closeIcon.svg';
import CloseLarge from '../../../../../assets/svg/training/dashboard/closeLarge.svg';
import SuccessLarge from '../../../../../assets/svg/training/dashboard/successLarge.svg';
import Delete from '../../../../../assets/svg/training/delete.svg';
import Edit from '../../../../../assets/svg/training/edit.svg';

// utility
import {validateEmptyField} from '../../../../../utility/inputValidations';

// custom components
import BaseContainer from '../../../../../components/baseContainer';
import Button from '../../../../../components/button';
import CrazyModal from '../../../../../components/crazyModal';
import {MainHeader} from '../../../../../components/header';
import InputField from '../../../../../components/inputField';
import IntimationText from '../../../../../components/intimationText';
import {showToast} from '../../../../../components/toastMessage';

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
        <Text style={styles.noModuleFound}>No Module Found</Text>
        <TouchableOpacity
          onPress={() => setIsUploadModalVisible(true)}
          style={styles.addBtn}>
          <Add />
          <Text style={styles.addText}>Add Module</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const CC_TrainingModuleList: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const {t} = useTranslation();

  // states
  const [moduleList, setModuleList] = useState<any[]>([]);
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [isUpdatePromptVisible, setIsUpdatePromptVisible] = useState(false);
  const [isDeletePromptVisible, setIsDeletePromptVisible] = useState(false);
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);
  const [isDeleteSuccessModalVisible, setIsDeleteSuccessModalVisible] =
    useState(false);
  const [moduleName, setModuleName] = useState('');
  const [moduleNameError, setModuleNameError] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [selectedModule, setSelectedModule] = useState<any>({});

  const fetchTrainingModuleList = async (targetPage = 1, isFresh = false) => {
    if (loading || (!hasMore && !isFresh)) return;

    setLoading(true);

    dispatch(
      getCCTrainingModuleListRequest({
        data: {
          search: searchValue,
          page: targetPage,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          const meta = response?.meta;

          setHasMore(meta?.hasNextPage ?? false);
          setModuleList(prev =>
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

  const handleCreateModule = () => {
    let error = validateEmptyField(moduleName, t);
    if (error) {
      error = 'Module name cannot be empty';
    }
    setModuleNameError(error);

    if (error) return;

    // Proceed to API call if needed
    dispatch(
      createCCTrainingModuleRequest({
        data: {
          trainingName: moduleName?.trim(),
          pillar: 'cc',
        },
        async callBack(response: any) {
          showToast(
            'success',
            'Training Created',
            'Training Created Successfully',
          );
          setPage(1);
          setHasMore(true);
          setModuleList([]);
          fetchTrainingModuleList(1, true);
          setIsUploadModalVisible(false);
          setModuleName('');
          setModuleNameError('');
        },
        async errCallBack(error: any) {
          console.error('Error creating modules:', error);
          if (error?.includes('already exists')) {
            showToast('error', error, '');
          } else {
            showToast('error', 'Unable to create the module', '');
            setIsUploadModalVisible(false);
            setModuleName('');
            setModuleNameError('');
          }
        },
      }),
    );
  };

  const handleEditModule = () => {
    let error = validateEmptyField(moduleName, t);
    if (error) {
      error = 'Module name cannot be empty';
    }
    setModuleNameError(error);

    if (error) return;
    // Proceed to API call if needed
    dispatch(
      updateCCTrainingModuleRequest({
        data: {
          id: selectedModule?.id,
          bodyData: {trainingName: moduleName, pillar: 'cc'},
        },
        async callBack(response: any) {
          setIsUploadModalVisible(false);
          setModuleName('');
          setModuleNameError('');
          setSelectedModule({});
          setIsUpdateSuccessModalVisible(true);
          setPage(1);
          setHasMore(true);
          setModuleList([]);
          fetchTrainingModuleList(1, true);
        },
        async errCallBack(error: any) {
          console.error('Error editing modules:', error);
          if (error?.includes('already exists')) {
            showToast('error', error, '');
          } else {
            showToast('error', 'Unable to edit the module', '');
            setIsUploadModalVisible(false);
            setModuleName('');
            setModuleNameError('');
            setSelectedModule({});
          }
        },
      }),
    );
  };

  const handleDeleteModule = () => {
    // Proceed to API call if needed
    dispatch(
      deleteCCTrainingModuleRequest({
        data: {
          id: selectedModule?.id,
        },
        async callBack(response: any) {
          setIsDeleteSuccessModalVisible(true);
          setPage(1);
          setHasMore(true);
          setModuleList([]);
          fetchTrainingModuleList(1, true);
        },
        async errCallBack(error: any) {
          console.error('Error deleting modules:', error);
          showToast('error', error, '');
        },
      }),
    );
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const renderItem = ({item}: {item: any}) => (
    <TouchableOpacity
      activeOpacity={0.5}
      style={styles.cardContainer}
      onPress={() =>
        navigation.navigate('cc_trainingLessonList_fieldOfficer', {
          moduleDetails: item,
        })
      }>
      <View style={styles.imgContainer}>
        <Image source={IMAGES.CCTrainingModule} style={styles.imageStyle} />
      </View>
      <View style={styles.detailsContainer}>
        <Text numberOfLines={1} style={styles.title}>
          {item?.trainingName}
        </Text>
        <View style={styles.detailsContainer_1}>
          <View style={styles.space}>
            <Text style={styles.labelStyle}>{item?.moduleName}</Text>
            <Text style={styles.labelStyle}>
              {`Lessons: ${item?.lessonCount}`}
            </Text>
          </View>
          <View style={styles.iconContainer}>
            <TouchableOpacity
              onPress={() => {
                setSelectedModule(item);
                setIsUpdatePromptVisible(true);
              }}
              hitSlop={15}>
              <Edit />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setSelectedModule(item);
                setIsDeletePromptVisible(true);
              }}
              hitSlop={15}>
              <Delete />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      setHasMore(true);
      setModuleList([]);
      fetchTrainingModuleList(1, true);
    }, []),
  );

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setPage(1);
      setHasMore(true);
      setModuleList([]);
      fetchTrainingModuleList(1, true); // fetch new search result
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchValue]);

  useEffect(() => {
    if (page !== 1) fetchTrainingModuleList(page);
  }, [page]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={<MainHeader navigation={navigation} />}
      bodyChildren={
        <>
          <View style={styles.container}>
            <View style={styles.headerContainer}>
              <View style={styles.headerTitleContainer}>
                <Text style={FONTS.txtStyleFuturaSemiBold(22, COLORS.primary)}>
                  Module
                </Text>
                <TouchableOpacity
                  activeOpacity={0.5}
                  hitSlop={15}
                  onPress={() => setIsUploadModalVisible(true)}>
                  <Add1 />
                </TouchableOpacity>
              </View>

              <InputField
                placeholder="Search Event"
                placeholderTextColor={COLORS.gray_1}
                value={searchValue}
                onChange={value => setSearchValue(value)}
                leftIcon={<Search />}
              />
            </View>
            <FlatList
              contentContainerStyle={styles.contentContainer}
              data={moduleList}
              renderItem={renderItem}
              keyExtractor={item => item.id}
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
            <View style={styles.header}>
              <Text style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}>
                Create Module
              </Text>
            </View>
            <View style={{marginVertical: moderateScale(10)}}>
              <InputField
                label="Module Name"
                placeholder="Enter Training Module Name"
                placeholderTextColor={COLORS.gray_1}
                value={moduleName}
                onChange={value => {
                  const trimmedValue = value
                    ?.replace(/^\s+/, '')
                    .replace(/\s{2,}/g, ' ');
                  setModuleName(trimmedValue);

                  let error = validateEmptyField(trimmedValue, t);
                  if (error) {
                    error = 'Module name cannot be empty';
                  }
                  setModuleNameError(error);
                }}
              />
              <IntimationText message={moduleNameError} type={'error'} />
            </View>
            <View style={styles.buttonContainer}>
              <Button
                label="Cancel"
                type="outlined"
                buttonStyle={{width: '40%', height: 40}}
                onPress={() => {
                  setIsUploadModalVisible(false);
                  setModuleName('');
                  setModuleNameError('');
                  setSelectedModule({});
                }}
              />
              <Button
                label={
                  Object.keys(selectedModule)?.length > 0 ? 'Update' : 'Create'
                }
                buttonStyle={{width: '40%', height: 40}}
                onPress={() => {
                  if (Object.keys(selectedModule)?.length > 0) {
                    handleEditModule();
                  } else {
                    handleCreateModule();
                  }
                }}
              />
            </View>
          </CrazyModal>

          <CrazyModal isVisible={isUpdatePromptVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setSelectedModule({});
                  setIsUpdatePromptVisible(false);
                }}>
                <Close />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <CloseLarge />
              <Text style={styles.promptContainer}>
                Are you sure you want to edit this resource
              </Text>
              <View style={styles.modalFooter}>
                <Button
                  type="outlined"
                  label={'Cancel'}
                  onPress={() => {
                    setSelectedModule({});
                    setIsUpdatePromptVisible(false);
                  }}
                  buttonStyle={styles.modalFooterBtn}
                />
                <Button
                  label={'Edit'}
                  onPress={() => {
                    setIsUpdatePromptVisible(false);
                    setModuleName(selectedModule?.trainingName);
                    setSelectedModule(selectedModule);
                    setIsUploadModalVisible(true);
                  }}
                  buttonStyle={styles.modalFooterBtn}
                />
              </View>
            </View>
          </CrazyModal>

          <CrazyModal isVisible={isDeletePromptVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setSelectedModule({});
                  setIsDeletePromptVisible(false);
                }}>
                <Close />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <CloseLarge />
              <Text style={styles.promptContainer}>
                Are you sure you want to delete this resource
              </Text>
              <View style={styles.modalFooter}>
                <Button
                  type="outlined"
                  label={'Cancel'}
                  onPress={() => {
                    setSelectedModule({});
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

          <CrazyModal isVisible={isUpdateSuccessModalVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setSelectedModule({});
                  setIsUpdateSuccessModalVisible(false);
                }}>
                <Close />
              </TouchableOpacity>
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
                Resource Edited Successfully!
              </Text>
              <View style={styles.modalFooter}>
                <Button
                  label={'Close'}
                  onPress={() => {
                    setSelectedModule({});
                    setIsUpdateSuccessModalVisible(false);
                  }}
                />
              </View>
            </View>
          </CrazyModal>

          <CrazyModal isVisible={isDeleteSuccessModalVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setSelectedModule({});
                  setIsDeleteSuccessModalVisible(false);
                }}>
                <Close />
              </TouchableOpacity>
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
                    setSelectedModule({});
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

export default CC_TrainingModuleList;
