// core
import {DocumentPickerResponse, types} from '@react-native-documents/picker';
import {useNavigation, useRoute} from '@react-navigation/native';
import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

import {documentPicker} from '../../../../../../utility/documentPicker';

// svg icons
import ViewDocument from '../../../../../../assets/svg/cc/documentView/documentView.svg';
import Add from '../../../../../../assets/svg/common/add_1.svg';
import Delete from '../../../../../../assets/svg/modal/delete.svg';
import Close from '../../../../../../assets/svg/tv/trace/closeSquare.svg';
import Upload1 from '../../../../../../assets/svg/tv/trace/upload_1.svg';

// custom components
import Pdf from 'react-native-pdf';
import {moderateScale, scale} from 'react-native-size-matters';
import {useDispatch} from 'react-redux';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import FileuploadAction from '../../../../../../components/fileUploadActionField';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import {showToast} from '../../../../../../components/toastMessage';
import {useAppSelector} from '../../../../../../redux/hooks';
import {fileUploadRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';
import {
  getTraceDocumentDetailsByID,
  updateTraceDocumentDetailsByID,
} from '../../../../../../redux/slices/main/fieldOfficer/trace/ttpDataSlice';
import {
  NavigationProp,
  TV_ParticipantDocumentDetailsRouteProp,
} from '../../../../../../routes';
import {screenHeight, screenWidth} from '../../../../../../utility/common';
import {
  extractFileType,
  mapMyPayloadToRequiredPayload,
  transformDocumentsBEDataToInitial,
} from '../../../../../../utility/traceFormikHelpers';
import FileUploadModal from '../../../../../../components/fileUploadModal';

interface PdfInputProps {
  title?: string;
  icon?: any;
}
type FileDocument = {
  attachementLink: string;
  attachementName: string;
  fileType: string;
  disabled: boolean;
};

type FarmDocument = {
  farmId: string | number | null;
  farmCode: string | null;
  landTitleDocument: FileDocument;
  supportingDocument: FileDocument[];
  labourDocuments: FileDocument[];
  ffbDocuments: FileDocument;
};

type DocumentsInitialData = {
  nationalIdDocument: FileDocument | null;
  farmDocuments: FarmDocument[];
};
type ArrayFieldKeys = 'supportingDocument' | 'labourDocuments';
type ObjectFieldKeys = 'landTitleDocument' | 'ffbDocuments';

const isArrayField = (key: string): key is ArrayFieldKeys => {
  return ['supportingDocument', 'labourDocuments'].includes(key);
};

const isObjectField = (key: string): key is ObjectFieldKeys => {
  return ['landTitleDocument', 'ffbDocuments'].includes(key);
};
const DOCUMENTS_INTIAL_DATA: DocumentsInitialData = {
  nationalIdDocument: {
    attachementLink: '',
    attachementName: '',
    fileType: '',
    disabled: false,
  },
  farmDocuments: [
    {
      farmId: null,
      farmCode: '',
      landTitleDocument: {
        attachementLink: '',
        attachementName: '',
        fileType: '',
        disabled: false,
      },
      supportingDocument: [
        {
          attachementLink: '',
          attachementName: '',
          fileType: '',
          disabled: false,
        },
      ],
      labourDocuments: [
        {
          attachementLink: '',
          attachementName: '',
          fileType: '',
          disabled: false,
        },
      ],
      ffbDocuments: {
        attachementLink: '',
        attachementName: '',
        fileType: '',
        disabled: false,
      },
    },
  ],
};

const TraceToPlantationDocumentDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  const route = useRoute<TV_ParticipantDocumentDetailsRouteProp>();
  const role = useAppSelector(state => state?.common?.role);
  const isFarmer = role === 'farmer';
  const isCC = route.params.type === 'CC';

  const dispatch = useDispatch();
  const [isFileUploadLoading, setIsFileUploadLoading] = useState(false);
  const [isUploadDocument, setIsUploadDocument] = useState(false);
  const [uploadedFile, setUploadedFile] =
    useState<DocumentPickerResponse | null>(null);
  const [selectedKeyName, setSelectedKeyName] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [selectedFarmIndex, setSelectedFarmIndex] = useState(0);
  const [formData, setFormData] = useState<DocumentsInitialData>({
    ...DOCUMENTS_INTIAL_DATA,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isDocModalVisible, setIsDocModalVisible] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<any>(null);
  const participantDetail = route?.params?.data;
  const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
  console.log('participantDetail-----isCC', isCC);

  const getDocumentDetailsByID = useCallback(() => {
    setIsLoading(true);
    dispatch(
      getTraceDocumentDetailsByID({
        data: {
          farmerId: participantDetail?.form?.id,
        },
        async callBack(response: any) {
          setIsLoading(false);
          console.log('response?.farms', response);
          if (response?.farms?.length > 0) {
            const mergedInitialData = transformDocumentsBEDataToInitial(
              response?.farms,
              response?.farmerDocument,
              isFarmer,
              isCC,
            );
            setFormData(mergedInitialData);
          }
        },
        async errCallBack(response: any) {
          console.log('errr');
          setIsLoading(false);
        },
      }),
    );
  }, [participantDetail]);

  useEffect(() => {
    getDocumentDetailsByID();
  }, []);

  const onPressAddDocument = useCallback(() => {
    const emptyDocument = {
      attachementLink: '',
      attachementName: '',
      fileType: '',
      disabled: false,
    };

    setFormData(prev => ({
      ...prev,
      farmDocuments: prev.farmDocuments.map((farmDoc, index) => {
        if (index !== selectedFarmIndex) return farmDoc;

        return {
          ...farmDoc,
          supportingDocument: [...farmDoc.supportingDocument, emptyDocument],
        };
      }),
    }));
  }, [selectedFarmIndex, formData]);

  const onPressUploadeDocument = async () => {
    setIsUploadDocument(true);
    setSelectedKeyName('nationalIdDocument');
  };

  const pickFile = async () => {
    try {
      const pickedFile = await documentPicker([types.pdf]);

      if (pickedFile) {
        setUploadedFile(pickedFile);
      }
    } catch (error) {
      console.error('Error picking document:', error);
    }
  };

  // Helper function to update array field
  function updateArrayField(
    farmDoc: any,
    keyName: ArrayFieldKeys,
    nestedIndex: number | null,
    fileResponse: any,
    uploadedFile: DocumentPickerResponse | null,
  ) {
    return {
      ...farmDoc,
      [keyName]: farmDoc[keyName].map((doc: any, docIndex: number) => {
        if (docIndex !== nestedIndex) return doc;
        return {
          ...doc,
          attachementLink: fileResponse?.url ?? '',
          attachementName: fileResponse?.fileName ?? '',
          fileType: uploadedFile?.type ?? '',
        };
      }),
    };
  }

  // Helper function to update object field
  function updateObjectField(
    farmDoc: any,
    keyName: ObjectFieldKeys,
    fileResponse: any,
    uploadedFile: DocumentPickerResponse | null,
  ) {
    return {
      ...farmDoc,
      [keyName]: {
        attachementLink: fileResponse?.url ?? '',
        attachementName: fileResponse?.fileName ?? '',
        fileType: uploadedFile?.type ?? '',
      },
    };
  }

  const handleNestedArraySupportingDocuments = useCallback(
    (
      fileResponse: any,
      nestedIndex: number | null,
      FarmIndex: number,
      keyName: string | null,
    ) => {
      setFormData(prev => ({
        ...prev,
        farmDocuments: prev.farmDocuments.map((farmDoc, farmIndex) => {
          if (farmIndex !== FarmIndex) return farmDoc;

          if (keyName && isArrayField(keyName)) {
            return updateArrayField(
              farmDoc,
              keyName,
              nestedIndex,
              fileResponse,
              uploadedFile,
            );
          }

          if (keyName && isObjectField(keyName)) {
            return updateObjectField(
              farmDoc,
              keyName,
              fileResponse,
              uploadedFile,
            );
          }

          return farmDoc; // fallback for any unsupported key
        }),
      }));
      setUploadedFile(null);
      setIsUploadDocument(false);
      setSelectedIndex(null);
      setSelectedKeyName(null);
    },
    [selectedKeyName, formData, selectedIndex, selectedFarmIndex, uploadedFile],
  );

  const handleFileUpload = useCallback(() => {
    if (uploadedFile?.uri && selectedKeyName) {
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
              if (selectedKeyName === 'nationalIdDocument') {
                setFormData(prev => ({
                  ...prev,
                  [selectedKeyName]: {
                    attachementLink: fileResponse?.url ?? '',
                    attachementName: fileResponse?.fileName ?? '',
                    fileType: extractFileType(uploadedFile?.type ?? ''),
                    disabled: false,
                  },
                }));
                setUploadedFile(null);
                setIsUploadDocument(false);
                setSelectedIndex(null);
                setSelectedKeyName(null);
              } else {
                handleNestedArraySupportingDocuments(
                  fileResponse,
                  selectedIndex,
                  selectedFarmIndex,
                  selectedKeyName,
                );
              }
            }
          },
          async errCallBack(err: any) {
            if (err && typeof err === 'string') {
              showToast('error', err, '');
            }
            console.log('errr', err);
          },
        }),
      ).finally(() => {setIsFileUploadLoading(false)});
    }
  }, [
    selectedKeyName,
    uploadedFile,
    selectedIndex,
    formData,
    selectedFarmIndex,
  ]);
  // Helper function to reset a document in an array field
  function resetArrayDocument(
    doc: any,
    docIndex: number,
    nestedIndex?: number,
  ) {
    if (docIndex === nestedIndex) {
      return {
        attachementLink: '',
        attachementName: '',
        fileType: '',
        disabled: false,
      };
    } else {
      return doc;
    }
  }

  // Helper function to map and reset array documents (to reduce nesting)
  function mapAndResetArrayDocuments(array: any[], nestedIndex?: number) {
    return array.map((doc: any, docIndex: number) =>
      resetArrayDocument(doc, docIndex, nestedIndex),
    );
  }

  const handleDelete = useCallback(
    (keyName: string, nestedIndex?: number) => {
      if (keyName) {
        setFormData(prev => ({
          ...prev,
          farmDocuments: prev.farmDocuments.map((farmDoc, farmIndex) => {
            if (farmIndex !== selectedFarmIndex) return farmDoc;

            // For array fields like supportingDocument or labourDocuments
            if (isArrayField(keyName)) {
              return {
                ...farmDoc,
                [keyName]: mapAndResetArrayDocuments(
                  farmDoc[keyName],
                  nestedIndex,
                ),
              };
            }

            // For object fields like landTitleDocument or ffbDocuments
            if (isObjectField(keyName)) {
              return {
                ...farmDoc,
                [keyName]: {
                  attachementLink: '',
                  attachementName: '',
                  fileType: '',
                  disabled: false
                },
              };
            }

            return farmDoc; // fallback
          }),
        }));
      }
    },
    [formData, selectedFarmIndex],
  );

  const onPressSubmitButton = useCallback(() => {
    const selectedFarmPayload = formData?.farmDocuments[selectedFarmIndex];
    const requiredPayload = mapMyPayloadToRequiredPayload(selectedFarmPayload);
    let body = {...requiredPayload};
    if (formData?.nationalIdDocument) {
      if (body?.farmerDocument) {
        body = {
          ...body,
          farmerDocument: {
            ...body.farmerDocument,
            nationalIdDocument: formData?.nationalIdDocument,
          },
        };
      }
    }

    dispatch(
      updateTraceDocumentDetailsByID({
        data: {
          body: body,
          farmerId: participantDetail?.form?.id,
        },
        async callBack(response: any) {
          setIsSuccessModalVisible(true);
          showToast('success', response?.message, '');
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  }, [selectedFarmIndex, formData, participantDetail]);

  const icon = (condition: any) => {
    if (isCC) {
      return <ViewDocument />;
    } else if (condition) {
      return <Delete width={scale(25)} height={scale(25)} />;
    } else {
      return <Upload1 />;
    }
  };

  return (
    <>
      <BaseContainer
        headerChildStyle={{flex: 0.1}}
        bodyChildrenStyle={{flex: 0.86}}
        headerChild={
          <NavigationHeader title={'Documents'} navigation={navigation} />
        }
        bodyChildren={
          <View style={styles.bodyContainer}>
            <ScrollView style={[styles.scrollView, isCC && {height: '100%'}]}>
              <Text style={styles.Header}>Farmer Documents</Text>
              <FileuploadAction
                onRootPress={() => {
                  if (formData?.nationalIdDocument?.attachementName) {
                    setIsDocModalVisible(true);
                    setSelectedDocument({
                      ...formData?.nationalIdDocument,
                      documentTitle: 'National ID Document',
                    });
                  } else {
                    onPressUploadeDocument();
                  }
                }}
                label="National ID Document"
                value={formData?.nationalIdDocument?.attachementName ?? ''}
                containerStyle={
                  formData?.nationalIdDocument?.disabled
                    ? {backgroundColor: COLORS.gray_12}
                    : {}
                }
                placeholder="Upload National ID Document"
                rightIcon={icon(
                  !!formData?.nationalIdDocument?.attachementName &&
                    !formData?.nationalIdDocument?.disabled,
                )}
                rightIconOnpress={() => {
                  if (formData?.nationalIdDocument?.disabled) return;
                  if (formData?.nationalIdDocument?.attachementName) {
                    setFormData(prev => ({
                      ...prev,
                      nationalIdDocument: {
                        attachementLink: '',
                        attachementName: '',
                        fileType: '',
                        disabled: isCC || false,
                      },
                    }));
                  } else {
                    onPressUploadeDocument();
                  }
                }}
              />
              <View style={styles.farmButtonRow}>
                {formData?.farmDocuments?.map((item, index) => {
                  return (
                    <TouchableOpacity
                      key={index?.toString()}
                      onPress={() => {
                        setSelectedFarmIndex(index);
                      }}
                      style={
                        index == selectedFarmIndex
                          ? styles.activeFarmButton
                          : styles.inActiveFarmButton
                      }>
                      <Text
                        style={[
                          FONTS.txtStyleFuturaSemiBold(
                            14,
                            index == selectedFarmIndex
                              ? COLORS.white
                              : COLORS.primary,
                          ),
                        ]}>
                        {`Farm ${index + 1}`}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              <Text style={styles.Header}>Farm Details</Text>
              <View>
                <InputField
                  label="Farm ID"
                  editable={false}
                  placeholder="Farm ID"
                  placeholderTextColor={COLORS.gray_1}
                  value={
                    formData?.farmDocuments[selectedFarmIndex]?.farmCode ?? ''
                  }
                  onChange={() => {}}
                />
                <FileuploadAction
                  label="Land Title Document"
                  value={
                    formData?.farmDocuments[selectedFarmIndex]
                      ?.landTitleDocument?.attachementName
                      ? formData?.farmDocuments[selectedFarmIndex]
                          ?.landTitleDocument?.attachementName
                      : ''
                  }
                  containerStyle={
                    formData?.farmDocuments[selectedFarmIndex]
                      ?.landTitleDocument?.disabled
                      ? {backgroundColor: COLORS.gray_12}
                      : {}
                  }
                  placeholder="Upload Land title Document"
                  rightIcon={icon(
                    !formData?.farmDocuments[selectedFarmIndex]
                      ?.landTitleDocument?.disabled &&
                      formData?.farmDocuments[selectedFarmIndex]
                        ?.landTitleDocument?.attachementName,
                  )}
                  rightIconOnpress={() => {
                    if (
                      formData?.farmDocuments[selectedFarmIndex]
                        ?.landTitleDocument?.disabled
                    )
                      return;
                    if (
                      formData?.farmDocuments[selectedFarmIndex]
                        ?.landTitleDocument?.attachementName
                    ) {
                      handleDelete('landTitleDocument');
                    } else {
                      setIsUploadDocument(true);
                      setSelectedKeyName('landTitleDocument');
                    }
                  }}
                  onRootPress={() => {
                    if (
                      formData?.farmDocuments[selectedFarmIndex]
                        ?.landTitleDocument?.attachementName
                    ) {
                      setIsDocModalVisible(true);
                      setSelectedDocument({
                        ...formData?.farmDocuments[selectedFarmIndex]
                          ?.landTitleDocument,
                        documentTitle: 'Land Title Document',
                      });
                    } else {
                      setIsUploadDocument(true);
                      setSelectedKeyName('landTitleDocument');
                    }
                  }}
                />
                {formData?.farmDocuments[
                  selectedFarmIndex
                ]?.supportingDocument?.map(
                  (supportDoc, supportIndex: number) => {
                    const disabled = supportDoc?.disabled;
                    return (
                      <View key={`supportingDoc-${supportIndex?.toString}`}>
                        <FileuploadAction
                          label={`Supporting Document ${supportIndex + 1}`}
                          value={
                            supportDoc?.attachementName
                              ? supportDoc?.attachementName
                              : ''
                          }
                          containerStyle={
                            disabled ? {backgroundColor: COLORS.gray_12} : {}
                          }
                          placeholder="Upload Supporting Document"
                          rightIcon={icon(
                            !disabled && supportDoc?.attachementName,
                          )}
                          rightIconOnpress={() => {
                            if (disabled) return;
                            if (supportDoc?.attachementName) {
                              handleDelete('supportingDocument', supportIndex);
                            } else {
                              setIsUploadDocument(true);
                              setSelectedKeyName('supportingDocument');

                              setSelectedIndex(supportIndex);
                            }
                          }}
                          onRootPress={() => {
                            if (supportDoc?.attachementName) {
                              setIsDocModalVisible(true);
                              setSelectedDocument({
                                ...supportDoc,
                                documentTitle: `Supporting Document ${
                                  supportIndex + 1
                                }`,
                              });
                            } else {
                              setIsUploadDocument(true);
                              setSelectedKeyName('supportingDocument');

                              setSelectedIndex(supportIndex);
                            }
                          }}
                        />
                      </View>
                    );
                  },
                )}
                {!isCC && (
                  <View style={styles.addBtnContainer}>
                    <TouchableOpacity
                      activeOpacity={0.5}
                      style={styles.addBtn}
                      onPress={onPressAddDocument}>
                      <Add />
                      <Text
                        style={FONTS.txtStyleFuturaMedium(16, COLORS.primary)}>
                        Add Another Document
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}

                <Text style={styles.Header}>Labour Document</Text>
                {formData?.farmDocuments[
                  selectedFarmIndex
                ]?.labourDocuments?.map((labourDoc, labourIndex) => {
                  const disabled = labourDoc?.disabled;
                  return (
                    <View key={labourIndex?.toString()}>
                      <FileuploadAction
                        label={`Labour ${labourIndex + 1} Work Permit`}
                        containerStyle={
                          disabled ? {backgroundColor: COLORS.gray_12} : {}
                        }
                        value={
                          labourDoc?.attachementName
                            ? labourDoc?.attachementName
                            : ''
                        }
                        placeholder="Upload Work Permit"
                        rightIcon={icon(
                          !disabled && labourDoc?.attachementName,
                        )}
                        rightIconOnpress={() => {
                          if (disabled) return;
                          if (labourDoc?.attachementName) {
                            handleDelete('labourDocuments', labourIndex);
                          } else {
                            setIsUploadDocument(true);
                            setSelectedKeyName('labourDocuments');

                            setSelectedIndex(labourIndex);
                          }
                        }}
                        onRootPress={() => {
                          if (labourDoc?.attachementName) {
                            setIsDocModalVisible(true);
                            setSelectedDocument({
                              ...labourDoc,
                              documentTitle: `Labour ${
                                labourIndex + 1
                              } Work Permit`,
                            });
                          } else {
                            setIsUploadDocument(true);
                            setSelectedKeyName('labourDocuments');

                            setSelectedIndex(labourIndex);
                          }
                        }}
                      />
                    </View>
                  );
                })}
                <Text style={styles.Header}>FFB Document</Text>
                <FileuploadAction
                  // isRootTouchEnabled={
                  //   formData?.farmDocuments[selectedFarmIndex].ffbDocuments
                  //     .disabled
                  // }
                  label="FFB Receipt Document"
                  value={
                    formData?.farmDocuments[selectedFarmIndex]?.ffbDocuments
                      ?.attachementName
                      ? formData?.farmDocuments[selectedFarmIndex]?.ffbDocuments
                          ?.attachementName
                      : ''
                  }
                  containerStyle={
                    formData?.farmDocuments[selectedFarmIndex]?.ffbDocuments
                      ?.disabled
                      ? {backgroundColor: COLORS.gray_12}
                      : {}
                  }
                  placeholder="Upload FFB Receipts"
                  rightIcon={icon(
                    !formData?.farmDocuments[selectedFarmIndex]?.ffbDocuments
                      ?.disabled &&
                      formData?.farmDocuments[selectedFarmIndex]?.ffbDocuments
                        ?.attachementName,
                  )}
                  rightIconOnpress={() => {
                    if (
                      formData?.farmDocuments[selectedFarmIndex]?.ffbDocuments
                        ?.disabled
                    )
                      return;
                    if (
                      formData?.farmDocuments[selectedFarmIndex]?.ffbDocuments
                        ?.attachementName
                    ) {
                      handleDelete('ffbDocuments');
                    } else {
                      setIsUploadDocument(true);
                      setSelectedKeyName('ffbDocuments');
                    }
                  }}
                  onRootPress={() => {
                    if (
                      formData?.farmDocuments[selectedFarmIndex]?.ffbDocuments
                        ?.attachementName
                    ) {
                      setIsDocModalVisible(true);
                      setSelectedDocument({
                        ...formData?.farmDocuments[selectedFarmIndex]
                          ?.ffbDocuments,
                        documentTitle: 'FFB Receipt Document',
                      });
                    } else {
                      setIsUploadDocument(true);
                      setSelectedKeyName('ffbDocuments');
                    }
                  }}
                />

                {/* {formData?.farmDocuments[
                  selectedFarmIndex
                ]?.ffbDocuments?.map((labourDoc, labourIndex) => {
                  const disabled = labourDoc?.disabled;
                  return (
                    <View key={labourIndex?.toString()}>
                      <FileuploadAction
                        label={`FFB Receipt Document ${labourIndex + 1}`}
                        containerStyle={
                          disabled ? {backgroundColor: COLORS.gray_12} : {}
                        }
                        value={
                          labourDoc?.attachementName
                            ? labourDoc?.attachementName
                            : ''
                        }
                        placeholder="Upload FFB Receipts"
                        rightIcon={icon(
                          !disabled && labourDoc?.attachementName,
                        )}
                        rightIconOnpress={() => {
                          if (disabled) return;
                          if (labourDoc?.attachementName) {
                            handleDelete('ffbDocuments', labourIndex);
                          } else {
                            setIsUploadDocument(true);
                            setSelectedKeyName('ffbDocuments');

                            setSelectedIndex(labourIndex);
                          }
                        }}
                        onRootPress={() => {
                          if (labourDoc?.attachementName) {
                            setIsDocModalVisible(true);
                            setSelectedDocument({
                              ...labourDoc,
                              documentTitle: `FFB Receipt Document ${
                                labourIndex + 1
                              }`,
                            });
                          } else {
                            setIsUploadDocument(true);
                            setSelectedKeyName('ffbDocuments');

                            setSelectedIndex(labourIndex);
                          }
                        }}
                      />
                    </View>
                  );
                })} */}
              </View>
            </ScrollView>
            {isCC ? null : (
              <Button
                label={`Submit Farm ${selectedFarmIndex + 1}`}
                buttonStyle={{
                  marginHorizontal: moderateScale(20),
                  marginVertical: moderateScale(10),
                  width: screenWidth - moderateScale(40),
                  backgroundColor: isLoading ? COLORS.gray_12 : COLORS.primary,
                }}
                disabled={isLoading}
                onPress={() => {
                  onPressSubmitButton();
                }}
              />
            )}

            <FileUploadModal
              isVisible={isUploadDocument}
              handleClose={() => {
                setIsUploadDocument(false);
                setUploadedFile(null);
              }}
              pickFile={pickFile}
              supportingFormat="Supported formate: PDF"
              uploadedFile={uploadedFile}
              handleRemoveFile={() => setUploadedFile(null)}
              isFileUploading={isFileUploadLoading}
              handleFileUpload={handleFileUpload}
            />
            <CrazyModal
              isVisible={isDocModalVisible}
              // containerStyle={{justifyContent: 'flex-end'}}
              modalContainerStyle={styles.modalContainerStyle}>
              <View style={styles.filterHeader}>
                <Text
                  style={[FONTS.txtStyleFuturaSemiBold(20, COLORS.primary)]}>
                  Documents
                </Text>
                <TouchableOpacity
                  hitSlop={15}
                  onPress={() => {
                    setIsDocModalVisible(false);
                  }}>
                  <Close />
                </TouchableOpacity>
              </View>

              <View
                style={{
                  height: screenHeight,
                  width: screenWidth,
                  // marginHorizontal: 15,
                }}>
                <View style={styles.pdfView}>
                  {selectedDocument?.attachementName && (
                    <Text style={styles.documentView}>
                      {selectedDocument?.documentTitle}
                    </Text>
                  )}
                  {selectedDocument?.attachementLink && (
                    <Pdf
                      trustAllCerts={false} // Set to false as true can cause loading issues
                      source={{
                        uri: selectedDocument?.attachementLink,
                        cache: true, // Enable caching
                        expiration: 0, // Never expire
                      }}
                      style={styles.pdf}
                      renderActivityIndicator={() => (
                        <ActivityIndicator
                          color={COLORS.primary}
                          size="small" // Make loader more visible
                        />
                      )}
                      onLoadComplete={(numberOfPages, filePath) => {
                        console.log(`Number of pages: ${numberOfPages}`);
                      }}
                      onError={error => {
                        console.log('PDF Error:', error);
                      }}
                    />
                  )}
                  {/* <PdfViewer pdf={selectedDocument?.attachementLink} /> */}
                </View>
              </View>
            </CrazyModal>
            <CrazyModal isVisible={isSuccessModalVisible}>
              <View style={styles.modalContentContainer}>
                <SuccessLarge />
                <Text style={styles.promptContainer}>Success!</Text>
                <Text style={[styles.promptContainer_1, {lineHeight: 35}]}>
                  {`Document for Farm ${
                    selectedFarmIndex + 1
                  } have been updated successfully.`}
                </Text>
                <View style={styles.modalFooter}>
                  <Button
                    label={'Continue'}
                    onPress={() => {
                      getDocumentDetailsByID();
                      setIsSuccessModalVisible(false);
                      if (
                        formData?.farmDocuments?.length == 1 ||
                        formData?.farmDocuments?.length ===
                          selectedFarmIndex + 1
                      ) {
                        navigation.goBack();
                      } else if (
                        formData?.farmDocuments?.length > 1 &&
                        formData?.farmDocuments?.length !==
                          selectedFarmIndex + 1
                      ) {
                        setSelectedFarmIndex(prev => prev + 1);
                      }
                    }}
                  />
                </View>
              </View>
            </CrazyModal>
          </View>
        }
      />
      {isLoading && (
        <View
          style={{
            position: 'absolute',
            height: '100%',
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <ActivityIndicator size="small" color={COLORS.primary} />
        </View>
      )}
    </>
  );
};

export default TraceToPlantationDocumentDetails;
