// core
import {DocumentPickerResponse, types} from '@react-native-documents/picker';
import {t} from 'i18next';
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  PermissionsAndroid,
  Platform,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import RNFS from 'react-native-fs';
import * as XLSX from 'xlsx';

// styles and themes
import {COLORS, FONTS, IMAGES} from '../../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../../routes';

// utility
import {documentPicker} from '../../../../../../../utility/documentPicker';

// redux
import {useAppDispatch} from '../../../../../../../redux/hooks';
import {
  getDownloadSurveyRequest,
  getEventSurveyListRequest,
  getParticipantbyEventIDRequest,
  submitSurveyRequest,
} from '../../../../../../../redux/slices/main/fieldOfficer/diffusion/surveyModuleSlice';

// utility
import {validateEmptyField} from '../../../../../../../utility/inputValidations';

// svg icons
import ModalClose from '../../../../../../../assets/svg/modal/close.svg';
import Delete from '../../../../../../../assets/svg/modal/delete.svg';
import Upload from '../../../../../../../assets/svg/modal/uploadIcon.svg';
import Download from '../../../../../../../assets/svg/survey/download.svg';
import Edit from '../../../../../../../assets/svg/survey/edit_1.svg';
import Share from '../../../../../../../assets/svg/survey/share.svg';
import Close1 from '../../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../../assets/svg/training/dashboard/successLarge.svg';

// custom components
import ActionField from '../../../../../../../components/actionField';
import Button from '../../../../../../../components/button';
import CrazyModal from '../../../../../../../components/crazyModal';
import CustomDropdown from '../../../../../../../components/dropdown';
import InputField from '../../../../../../../components/inputField';
import IntimationText from '../../../../../../../components/intimationText';
import {showToast} from '../../../../../../../components/toastMessage';
import FileUploadModal from '../../../../../../../components/fileUploadModal';

interface DiffusionSurveyDetailsProps {
  eventData: any;
}

const surveyTypeMap: {[key: string]: string} = {
  demographic_survey: 'Demographics Information',
  pre_survey: 'Pre Survey',
  post_survey: 'Post Survey',
  post_3_month_survey: 'Post 3 Month Survey',
  consent_of_survey: 'Consent Of Survey',
};

function getSurveyTypeKeyByTitle(title: string): string | undefined {
  return Object.keys(surveyTypeMap).find(key => title === surveyTypeMap[key]);
}

function getFilteredSurveys(
  surveys: any[],
  surveyTypeKey: string | undefined,
): any[] {
  if (!surveyTypeKey) return [];
  return surveys.filter((s: any) => s.surveyType === surveyTypeKey);
}

function getMatchingSurvey(
  surveys: any[],
  surveyTypeKey: string | undefined,
): any {
  if (!surveyTypeKey) return null;
  return surveys.find((s: any) => s.surveyType === surveyTypeKey) ?? null;
}

const DiffusionSurveyList: React.FC<DiffusionSurveyDetailsProps> = ({
  eventData,
}) => {
  const data = [
    {
      id: '1',
      title: 'Consent Of Survey',
      description: `To allow participant to agree to share the data they have given`,
      file: [],
    },
    {
      id: '2',
      title: 'Demographics Information',
      description: `To gather participant's farm related information`,
      file: [],
    },
    {
      id: '3',
      title: 'Pre Survey',
      description: `To test participant's knowledge on sustainable farming`,
      file: [],
    },
    {
      id: '4',
      title: 'Post Survey',
      description: `To test participant's knowledge on sustainable farming after taking traing`,
      file: [],
    },
    {
      id: '5',
      title: 'Post 3 Month Survey',
      description: `To test participant's knowledge based on implementation`,
      file: [],
    },
  ];
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const {id} = eventData;

  //state
  const [isFileUploadLoading, setIsFileUploadLoading] = useState(false);
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [uploadedFile, setUploadedFile] =
    useState<DocumentPickerResponse | null>(null);
  const [surveyOptions, setSurveyOptions] = useState([
    {label: 'Demographics Information', value: ''},
    {label: 'Pre Survey', value: ''},
    {label: 'Post Survey', value: ''},
    {label: 'Post 3 Month Survey', value: ''},
    // {label: 'Consent Of Survey', value: ''},
  ]);
  const [downloadSurveyType, setdownloadSurveyType] = useState(
    surveyOptions[0]?.value,
  );
  const [selectedItem, setSelectedItem] = useState<any>({
    item_1: null,
    item_2: null,
  });
  const [surveyList, setSurveyList] = useState<any[]>(data);
  const [uploadedSurvey, setUploadedSurvey] = useState<any>({
    surveyType: surveyOptions[0]?.label,
    surveyId: '',
    participantId: '',
    questions: [],
  });
  const [participantIdError, setParticipantIdError] = useState('');
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);
  const [selectedParticipant, setSelectedParticipant] = useState('');
  const [participantNameError, setParticipantNameError] = useState('');
  const [participantList, setParticipantList] = useState([]);

  const getSurveyList = async () => {
    dispatch(
      getEventSurveyListRequest({
        data: {id: id},
        async callBack(response: any) {
          const surveys =
            Array.isArray(response?.data?.surveys) &&
            response?.data?.surveys?.length > 0
              ? response?.data?.surveys
              : [];

          const updatedSurveyList = data.map(item => {
            const surveyTypeKey = getSurveyTypeKeyByTitle(item.title);

            const filteredSurveys = getFilteredSurveys(surveys, surveyTypeKey);

            const firstMatch = filteredSurveys[0];
            return {
              ...item,
              file: filteredSurveys,
              description: firstMatch?.description,
              surveyId: firstMatch?.id,
            };
          });

          const updatedSurveyOptions = surveyOptions.map(option => {
            const surveyTypeKey = getSurveyTypeKeyByTitle(option.label);

            const matchingSurvey = getMatchingSurvey(surveys, surveyTypeKey);

            return {
              label: option.label,
              value: matchingSurvey?.id ?? '', // Or keep old value if not found
            };
          });
          console.log('updatedSurveyList', updatedSurveyList);

          setSurveyList(updatedSurveyList);
          setSurveyOptions(updatedSurveyOptions);
        },
        async errCallBack(error: any) {
          console.error('Error fetching surveys:', error);
        },
      }),
    );
  };

  useEffect(() => {
    requestStoragePermission();
  }, []);

  const requestStoragePermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          // Optional: Only for Android 11 and above
          // PermissionsAndroid.PERMISSIONS.MANAGE_EXTERNAL_STORAGE,
        ]);
        if (
          granted['android.permission.READ_EXTERNAL_STORAGE'] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          granted['android.permission.WRITE_EXTERNAL_STORAGE'] ===
            PermissionsAndroid.RESULTS.GRANTED
        ) {
          console.log('Storage permissions granted');
        } else {
          console.log('Storage permissions denied');
        }
      } catch (err) {
        console.warn(err);
      }
    }
  };

  const downloadeSurvey = async () => {
    setIsFileUploadLoading(true);
    dispatch(
      getDownloadSurveyRequest({
        data: {surveyId: downloadSurveyType.toString(), eventId: id},
        async callBack(response: any) {
          setIsFileUploadLoading(false);
          try {
            const csvData = response; // not response.text()
            const fileName = `Survey_${Date.now()}.csv`;
            const path =
              Platform.OS === 'android'
                ? `${RNFS.DownloadDirectoryPath}/${fileName}`
                : `${RNFS.DocumentDirectoryPath}/${fileName}`;

            await RNFS.writeFile(path, csvData, 'utf8');
            showToast('success', 'File downloaded successfully', '');
          } catch (error) {
            setIsFileUploadLoading(false);
            showToast('error', 'Failed to download file', '');
            if (error instanceof Error) {
              console.log('Error writing file:', error.message);
            } else {
              console.log('Unknown error writing file:', error);
            }
          }
        },
        async errCallBack(error: any) {
          setIsFileUploadLoading(false);
          showToast('error', error, '');
          console.log('Error writing file:', error);
        },
      }),
    );
  };

  const renderItem = ({item}: any) => {
    const isSelected = item?.id == selectedItem?.item_1;
    return (
      <Pressable onPress={() => closeMoreOptions()}>
        <View style={styles.cardContainer}>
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
                  <Text style={{...FONTS.txtStyleFuturaRegular(14, COLORS.black), maxWidth: '70%'}}>
                    {file?.title}
                  </Text>
                  <View style={styles.optionContainer}>
                    <TouchableOpacity
                      activeOpacity={0.5}
                      hitSlop={15}
                      onPress={() => {
                        if (file?.surveyType === 'consent_of_survey') {
                          closeMoreOptions();
                          navigation.navigate(
                            'diffusion_addSurveyResponse_fieldOfficer',
                            {
                              surveyId: file?.id,
                              eventId: id,
                              surveyData: item,
                            },
                          );
                        } else {
                          setSelectedItem(
                            isSelected
                              ? {
                                  item_1: null,
                                  item_2: null,
                                }
                              : {
                                  item_1: item?.id,
                                  item_2: index,
                                },
                          );
                        }
                      }}>
                      <Edit />
                    </TouchableOpacity>
                    {isSelected && selectedItem?.item_2 == index && (
                      <View style={[styles.optionContainer_1]}>
                        <TouchableOpacity
                          onPress={() => {
                            closeMoreOptions();
                            navigation.navigate(
                              'diffusion_addSurveyResponse_fieldOfficer',
                              {
                                surveyId: file?.id,
                                eventId: id,
                                surveyData: item,
                              },
                            );
                          }}
                          style={styles.option_1}>
                          <Text style={styles.optionTitle}>Manual Entry</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          onPress={() => {
                            closeMoreOptions();
                            setdownloadSurveyType(item?.surveyId);
                            setUploadedSurvey({
                              surveyType: item?.title,
                              surveyId: item?.surveyId,
                              participantId: '',
                              questions: [],
                            });
                            setIsUploadModalVisible(true);
                          }}
                          style={[styles.option_1, {borderBottomWidth: 0}]}>
                          <Text style={styles.optionTitle}>
                            Upload Response
                          </Text>
                        </TouchableOpacity>
                      </View>
                    )}
                    <TouchableOpacity
                      activeOpacity={0.5}
                      hitSlop={15}
                      onPress={() => {
                        closeMoreOptions();
                        navigation.navigate(
                          'diffusion_shareSurvey_fieldOfficer',
                          {id: id, surveyId: file?.id, share: true},
                        );
                      }}>
                      <Share />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </Pressable>
    );
  };

  const pickFile = async () => {
    const pickedFile = await documentPicker([...types.csv]);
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
          const updatedData = jsonData
            .filter(
              (item: any) =>
                item['Question number'] !== undefined &&
                item['Question number'] !== '',
            )
            .map((item: any) => ({
              qst: item['Question number'],
              ans:
                item['Survey Response'] != undefined
                  ? item['Survey Response']?.toString()
                  : '',

              inputResponse: '',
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
    if (uploadedSurvey?.participantId == '') {
      setParticipantNameError(t('field_cannot_be_empty'));
      setParticipantIdError(t('field_cannot_be_empty'));
      return;
    }

    setIsUploadModalVisible(false);
    setUploadedFile(null);

    const payload: any = {
      eventId: id,
      participantId: parseInt(uploadedSurvey?.participantId),
      responses: uploadedSurvey?.questions,
      format: 'csv',
      fileName: 'Survey_Response_Error',
    };

    if (uploadedSurvey?.surveyType === 'Demographics Information') {
      payload.demographicSurveyId = parseInt(uploadedSurvey?.surveyId);
    } else if (uploadedSurvey?.surveyType === 'Pre Survey') {
      payload.preSurveyId = parseInt(uploadedSurvey?.surveyId);
    } else if (uploadedSurvey?.surveyType === 'Post Survey') {
      payload.postSurveyId = parseInt(uploadedSurvey?.surveyId);
    } else if (uploadedSurvey?.surveyType === 'Post 3 Month Survey') {
      payload.post3MonthSurveyId = parseInt(uploadedSurvey?.surveyId);
    }
    // else if (uploadedSurvey?.surveyType === 'Consent Of Survey') {
    //   payload.consentOfSurveyId = parseInt(uploadedSurvey?.surveyId);
    // }
    console.log('payload', payload);
    dispatch(
      submitSurveyRequest({
        data: payload,
        async callBack(response: any) {
          setIsUpdateSuccessModalVisible(true);
        },
        async errCallBack(error: any) {
          console.log('error', error);
          showToast('error', error, '');
        },
      }),
    );
    setSelectedParticipant('');
  };

  const closeMoreOptions = () => {
    setSelectedItem({
      item_1: null,
      item_2: null,
    });
  };

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };

  const getSurveyParticipantsList = () => {
    dispatch(
      getParticipantbyEventIDRequest({
        data: {eventId: id},
        async callBack(response: any) {
          let list = Array.isArray(response?.data) ? response?.data : [];

          const filteredList = list.filter((item: any) => {
            const status = item?.surveyStatus;
  
            if (uploadedSurvey?.surveyType === 'Demographics Information') {
              return status?.demographic_survey === false;
            } else if (uploadedSurvey?.surveyType === 'Pre Survey') {
              return status?.pre_survey === false;
            } else if (uploadedSurvey?.surveyType === 'Post Survey') {
              return status?.post_survey === false;
            } else if (uploadedSurvey?.surveyType === 'Post 3 Month Survey') {
              return status?.post_3_month_survey === false;
            } else if (uploadedSurvey?.surveyType === 'Consent Of Survey') {
              return status?.consent_of_survey === false;
            }
  
            return true;
          });
  
          const finalList = filteredList.map((item: any) => ({
            label: item?.participantName,
            value: item?.id,
          }));
          setParticipantList(finalList);
        },
        async errCallBack(error: any) {
          console.error('Error fetching participant list:', error);
        },
      }),
    );
  };

  useEffect(() => {
    getSurveyList();
  }, []);

  useEffect(() => {
    if (uploadedSurvey?.surveyType && isUploadModalVisible) {
      getSurveyParticipantsList();
    }
  }, [uploadedSurvey?.surveyType, isUploadModalVisible]);
  

  return (
    <>
      {/* <TouchableWithoutFeedback onPress={() => closeMoreOptions()}> */}
      <View style={styles.container}>
        <FlatList
          contentContainerStyle={styles.contentContainerStyle}
          data={surveyList}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          ListEmptyComponent={<View></View>}
          onScroll={() => closeMoreOptions()}
        />
      </View>
      {/* </TouchableWithoutFeedback> */}

      <FileUploadModal
        isVisible={isUploadModalVisible}
        header="Upload Survey Response"
        handleClose={() => {
          setIsUploadModalVisible(false);
          setUploadedFile(null);
          setUploadedSurvey({
            surveyType: surveyOptions[0]?.label,
            surveyId: '',
            participantId: '',
            questions: [],
          });
          setdownloadSurveyType(surveyOptions[0]?.label);
          setSelectedParticipant('');
          setParticipantNameError('');
          setParticipantIdError('');
        }}
        pickFile={pickFile}
        supportingFormat="Supported formates: csv"
        uploadedFile={uploadedFile}
        handleRemoveFile={() => setUploadedFile(null)}
        isFileUploading={isFileUploadLoading}
        handleFileUpload={handleFileUpload}>
        <View style={styles.downloadContainer}>
          <View style={{width: '65%'}}>
            <CustomDropdown
              placeholder="Select Survey Type"
              data={surveyOptions}
              value={downloadSurveyType}
              onChange={item => {
                setdownloadSurveyType(item?.value);
              }}
              containerStyle={styles.dropdownContainer}
              iconStyle={{tintColor: COLORS.primary}}
            />
          </View>
          <TouchableOpacity
            activeOpacity={0.5}
            style={styles.buttonContainer_1}
            onPress={downloadeSurvey}>
            <Download />
            <Text style={FONTS.txtStyleFuturaMedium(12, COLORS.primary)}>
              Download
            </Text>
          </TouchableOpacity>
        </View>

        <CustomDropdown
          label="Survey Type"
          isRequired
          placeholder="Select Survey Type"
          data={surveyOptions}
          value={uploadedSurvey?.surveyType}
          onChange={item => {
            setUploadedSurvey((prev: any) => ({
              ...prev,
              surveyType: item?.label,
              surveyId: item?.value,
            }));
            setSelectedParticipant('');
            setUploadedSurvey((prev: any) => ({
              ...prev,
              participantId: '',
            }));
          }}
          containerStyle={{borderColor: COLORS.primary}}
          iconStyle={{tintColor: COLORS.primary}}
        />

        <CustomDropdown
          label="Participant Name"
          isRequired
          placeholder="Select Participant Name"
          data={participantList}
          value={selectedParticipant}
          onChange={item => {
            setSelectedParticipant(item?.value);
            setUploadedSurvey((prev: any) => ({
              ...prev,
              participantId: item?.value?.toString(),
            }));
            setParticipantNameError('');
            setParticipantIdError(
              validateEmptyField(item?.value?.toString(), t),
            );
          }}
          containerStyle={
            !!participantNameError && {
              borderColor: COLORS.primary,
            }
          }
        />
        <IntimationText message={participantNameError} type={'error'} />
        <InputField
          editable={false}
          label="Participant ID"
          isRequired
          placeholder="Participant ID"
          placeholderTextColor={COLORS.gray_1}
          value={uploadedSurvey?.participantId}
        />
        <IntimationText message={participantIdError} type={'error'} />

        {/* <InputField
          label="Participant Id"
          isRequired
          placeholder="Enter Participant Id"
          placeholderTextColor={COLORS.gray_1}
          value={uploadedSurvey?.participantId}
          onChange={value => {
            setUploadedSurvey((prev: any) => ({
              ...prev,
              participantId: value,
            }));
            setParticipantIdError(validateEmptyField(value, t));
          }}
        />
        <IntimationText message={participantIdError} type={'error'} /> */}
      </FileUploadModal>

      <CrazyModal isVisible={isUpdateSuccessModalVisible}>
        <View style={styles.closeIconContainer}>
          <TouchableOpacity hitSlop={15} onPress={() => handleClose()}>
            <Close1 />
          </TouchableOpacity>
        </View>
        <View style={styles.modalContentContainer}>
          <SuccessLarge />
          <Text style={styles.promptContainer}>Success!</Text>
          <Text style={[styles.promptContainer_1, {lineHeight: 35}]}>
            {'Survey Has Been Submitted Successfully'}
          </Text>
          <View style={styles.modalFooter}>
            <Button label={'Close'} onPress={() => handleClose()} />
          </View>
        </View>
      </CrazyModal>
    </>
  );
};

export default DiffusionSurveyList;
