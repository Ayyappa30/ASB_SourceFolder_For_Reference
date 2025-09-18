// core
import {DocumentPickerResponse, types} from '@react-native-documents/picker';
import React, {useCallback, useState} from 'react';
import {
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import RNFS from 'react-native-fs';
import * as XLSX from 'xlsx';

// styles and themes
import {COLORS, FONTS, IMAGES} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// utility
import {documentPicker} from '../../../../../../utility/documentPicker';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  deleteSurveyRequest,
  getAllSurveyListRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/surveyModuleSlice';

// svg icons
import Edit from '../../../../../../assets/svg/survey/edit_1.svg';
import Close from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import CloseLarge from '../../../../../../assets/svg/training/dashboard/closeLarge.svg';
import Add from '../../../../../../assets/svg/tv/trace/addSquare.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import CustomDropdown from '../../../../../../components/dropdown';
import {NavigationHeader} from '../../../../../../components/header';
import {showToast} from '../../../../../../components/toastMessage';
import FileUploadModal from '../../../../../../components/fileUploadModal';

const Diffusion_AllSurvey: React.FC = () => {
  const data = [
    {
      id: '1',
      title: 'Demographics Information',
      description: `To gather participant's farm related information`,
      file: [],
    },
    {
      id: '2',
      title: 'Pre Survey',
      description: `To test participant's knowledge on sustainable farming`,
      file: [],
    },
    {
      id: '3',
      title: 'Post Survey',
      description: `To test participant's knowledge on sustainable farming after taking traing`,
      file: [],
    },
    {
      id: '4',
      title: 'Post 3 Month Survey',
      description: `To test participant's knowledge based on implementation`,
      file: [],
    },
    // {
    //   id: '5',
    //   title: 'Consent Of Survey',
    //   description: `To allow participant to agree to share the data they have given`,
    //   file: [],
    // },
  ];

  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  //state
  const [isFileUploadLoading, setIsFileUploadLoading] = useState(false);
  const [moreOptionVisible, setMoreOptionVisible] = useState(false);
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [uploadedFile, setUploadedFile] =
    useState<DocumentPickerResponse | null>(null);
  const surveyOptions = [
    {label: 'Demographics Information', value: 'Demographics Information'},
    {label: 'Pre Survey', value: 'Pre Survey'},
    {label: 'Post Survey', value: 'Post Survey'},
    {label: 'Post 3 Month Survey', value: 'Post 3 Month Survey'},
    // {label: 'Consent Of Survey', value: 'Consent Of Survey'},
  ];
  const [surveyList, setSurveyList] = useState<any[]>(data);
  const [selectedSurvey, setSelectedSurvey] = useState<any>(null);
  const [isDeleteSuccessModalVisible, setIsDeleteSuccessModalVisible] =
    useState(false);
  const [uploadedSurvey, setUploadedSurvey] = useState<any>({
    surveyType: surveyOptions[0]?.value,
    questions: [],
  });

  // Helper function to map survey data
  const mapSurveyData = (
    survey: any,
    response: any,
    surveyTypeMap: {[key: string]: string},
  ) => {
    const matchingKey = Object.keys(surveyTypeMap).find(
      key => survey.title === surveyTypeMap[key],
    );
    return {
      ...survey,
      file: matchingKey ? response[matchingKey] : [],
    };
  };

  const getSurveyList = async () => {
    dispatch(
      getAllSurveyListRequest({
        data: {},
        async callBack(response: any) {
          const surveyTypeMap: {[key: string]: string} = {
            demographic_survey: 'Demographics Information',
            pre_survey: 'Pre Survey',
            post_survey: 'Post Survey',
            post_3_month_survey: 'Post 3 Month Survey',
            // consent_of_survey: 'Consent Of Survey',
          };

          const updatedSurveyList = data.map(survey =>
            mapSurveyData(survey, response, surveyTypeMap),
          );

          setSurveyList(updatedSurveyList);
        },
        async errCallBack(error: any) {
          console.error('Error fetching surveys:', error);
        },
      }),
    );
  };

  const handleDelete = () => {
    dispatch(
      deleteSurveyRequest({
        data: {
          id: selectedSurvey,
        },
        async callBack(response: any) {
          setIsDeleteSuccessModalVisible(false);
          getSurveyList();
          showToast('success', response?.message, '');
        },
        async errCallBack(error: any) {
          setIsDeleteSuccessModalVisible(false);
          console.error('Error fetching modules:', error);
          showToast('error', error, '');
        },
      }),
    );
  };

  const renderItem = ({item}: any) => {
    return (
      <TouchableOpacity
        activeOpacity={1}
        style={styles.cardContainer}
        onPress={() => {
          setMoreOptionVisible(false);
        }}>
        <View style={styles.imgContainer}>
          <Image source={IMAGES.SurveyList} style={styles.imageStyle} />
        </View>
        <View style={styles.mainContainer}>
          <View style={styles.mainContainer_1}>
            <View style={styles.textContainer}>
              <Text style={styles.titleStyle}>{item?.title}</Text>
              <Text style={styles.descriptionStyle}>{item?.description}</Text>
            </View>
          </View>
          {item?.file?.map((file: any, index: number) => {
            return (
              <View key={index?.toString()} style={styles.btnContainer}>
                <Text
                  numberOfLines={1}
                  style={{
                    ...FONTS.txtStyleFuturaRegular(14, COLORS.black),
                    maxWidth: '85%',
                  }}>
                  {file?.name}
                </Text>
                <View style={styles.optionContainer}>
                  <TouchableOpacity
                    activeOpacity={0.5}
                    hitSlop={15}
                    onPress={() => {
                      setMoreOptionVisible(false);
                      navigation.navigate(
                        'diffusion_createSurvey_fieldOfficer',
                        {
                          data: file,
                          isEdit: true,
                        },
                      );
                    }}>
                    <Edit />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </View>
      </TouchableOpacity>
    );
  };

  const pickFile = async () => {
    const pickedFile = await documentPicker([
      ...types.xls,
      ...types.csv,
      ...types.plainText,
      'public.comma-separated-values-text',
      'text/comma-separated-values',
      'text/csv',
    ]);
    if (pickedFile) {
      try {
        setIsFileUploadLoading(true);

        // Read file as base64 string
        const fileContent = await RNFS.readFile(pickedFile.uri, 'base64');

        // Parse the base64 file content
        const workbook = XLSX.read(fileContent, {type: 'base64'});

        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(sheet);

        if (jsonData?.length > 0) {
          const updatedData = jsonData.map((item: any) => ({
            fieldName: item['Question'],
            fieldType: item['Input type'],
            active: item['Active/ Inactive'],
            inputType: item['Answer options'],
          }));

          setUploadedSurvey((prev: any) => ({
            ...prev,
            questions: updatedData,
          }));
          setTimeout(() => {
            setUploadedFile(pickedFile);
            setIsFileUploadLoading(false);
          }, 1000);
        }
      } catch (error) {
        setIsFileUploadLoading(false);
        console.error('Error reading file:', error);
        setUploadedFile(null);
        showToast('error', 'Error reading file', '');
      }
    }
  };

  const handleFileUpload = async () => {
    if (uploadedFile === null) return;
    setIsUploadModalVisible(false);
    setUploadedFile(null);
    navigation.navigate('diffusion_createSurvey_fieldOfficer', {
      data: uploadedSurvey,
      isEdit: false,
    });
  };

  useFocusEffect(
    useCallback(() => {
      getSurveyList();
    }, []),
  );

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <>
          <NavigationHeader
            title={'All Surveys'}
            navigation={navigation}
            rightIcon={<Add />}
            onRightIconPress={() => setMoreOptionVisible(!moreOptionVisible)}
          />
          {moreOptionVisible && (
            <View style={styles.optionContainer_1}>
              <TouchableOpacity
                activeOpacity={0.5}
                style={styles.option_1}
                onPress={() => {
                  setMoreOptionVisible(false);
                  navigation.navigate('diffusion_createSurvey_fieldOfficer', {
                    isEdit: false,
                  });
                }}>
                <Text style={styles.optionTitle}>Create Survey</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.5}
                style={styles.option_1}
                onPress={() => {
                  setMoreOptionVisible(false);
                  setIsUploadModalVisible(true);
                  setUploadedSurvey({
                    surveyType: surveyOptions[0]?.value,
                    questions: null,
                  });
                }}>
                <Text style={styles.optionTitle}>Upload Survey</Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      }
      bodyChildren={
        <View style={styles.container}>
          <TouchableWithoutFeedback onPress={() => setMoreOptionVisible(false)}>
            <View>
              <FlatList
                contentContainerStyle={styles.contentContainerStyle}
                data={surveyList}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ListEmptyComponent={<View></View>}
              />
            </View>
          </TouchableWithoutFeedback>

          <FileUploadModal
            isVisible={isUploadModalVisible}
            header="Upload Survey"
            handleClose={() => {
              setIsUploadModalVisible(false);
              setUploadedFile(null);
              setUploadedSurvey({
                surveyType: surveyOptions[0]?.value,
                questions: null,
              });
            }}
            pickFile={pickFile}
            supportingFormat="Supported formates: csv"
            uploadedFile={uploadedFile}
            handleRemoveFile={() => setUploadedFile(null)}
            isFileUploading={isFileUploadLoading}
            handleFileUpload={handleFileUpload}>
            <CustomDropdown
              label="Survey Type"
              placeholder="Select Survey Type"
              data={surveyOptions}
              value={uploadedSurvey?.surveyType}
              onChange={item => {
                setUploadedSurvey((prev: any) => ({
                  ...prev,
                  surveyType: item?.value,
                }));
              }}
              containerStyle={{borderColor: COLORS.primary}}
              iconStyle={{tintColor: COLORS.primary}}
            />
          </FileUploadModal>

          <CrazyModal isVisible={isDeleteSuccessModalVisible}>
            <View style={styles.closeIconContainer}>
              <TouchableOpacity
                hitSlop={15}
                onPress={() => {
                  setSelectedSurvey(null);
                  setIsDeleteSuccessModalVisible(false);
                }}>
                <Close />
              </TouchableOpacity>
            </View>
            <View style={styles.modalContentContainer}>
              <CloseLarge />
              <Text style={styles.promptContainer}>
                Are You Sure You Want To Delete This Survey
              </Text>
              <View style={styles.modalFooter}>
                <View style={styles.buttonContainer}>
                  <Button
                    label="Cancel"
                    type="outlined"
                    buttonStyle={styles.buttonContainer_1}
                    onPress={() => {
                      setSelectedSurvey(null);
                      setIsDeleteSuccessModalVisible(false);
                    }}
                  />
                  <Button
                    label="Delete"
                    buttonStyle={styles.buttonContainer_1}
                    onPress={() => handleDelete()}
                  />
                </View>
              </View>
            </View>
          </CrazyModal>
        </View>
      }
    />
  );
};

export default Diffusion_AllSurvey;
