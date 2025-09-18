import {useRoute} from '@react-navigation/native';
import React, {useCallback, useEffect, useState} from 'react';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import {moderateScale, verticalScale} from 'react-native-size-matters';

import Add from '../../../../../assets/svg/common/add_1.svg';

import Eye from '../../../../../assets/svg/common/eye.svg';
import Delete from '../../../../../assets/svg/modal/delete.svg';

import {DocumentPickerResponse, types} from '@react-native-documents/picker';
import {useFormik} from 'formik';
import {useDispatch} from 'react-redux';

import ActionField from '../../../../../components/actionField';
import BaseContainer from '../../../../../components/baseContainer';
import Button from '../../../../../components/button';
import {NavigationHeader} from '../../../../../components/header';
import {showToast} from '../../../../../components/toastMessage';
import {getAllDropdownOptions} from '../../../../../redux/slices/commonSlice';
import {fileUploadRequest} from '../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';
import {CC_ParticipantDetailsRouteProps} from '../../../../../routes';
import {COLORS, FONTS} from '../../../../../themes';
import {formatString, getInitials} from '../../../../../utility/common';
import {documentPicker} from '../../../../../utility/documentPicker';
import {initialDocumentValues} from '../intialValues';
import {styles} from './styles';
import FileUploadModal from '../../../../../components/fileUploadModal';

type ArrayFieldKeys = 'supportingDocuments';
type ObjectFieldKeys = 'landTitleDocument' | 'ffbDocuments';

const isArrayField = (key: string): key is ArrayFieldKeys => {
  return ['supportingDocuments'].includes(key);
};

const isObjectField = (key: string): key is ObjectFieldKeys => {
  return [
    'landTitleDocument',
    'supportingDocument',
    'mpobLicense',
    'mspoCerticiate',
    'registerationDocument',
  ].includes(key);
};

const RenderProfile = ({data}: {data: any}) => {
  let statusText = {color: COLORS.black_3};
  if (data?.status === 'verified') {
    statusText = {color: COLORS.green_7};
  } else if (data?.status === 'pending') {
    statusText = {color: COLORS.orange_6};
  } else if (data?.status === 'partially') {
    statusText = {color: COLORS.blue_4};
  }
  const colors = (item: string) => {
    if (item == 'Eligible') {
      return COLORS.green_20;
    } else if (item == 'pending') {
      return COLORS.orange_10;
    } else if (item == 'partially') {
      return COLORS.blue_21;
    }
  };
  let statusLabel = '';
  if (data.status === 'partially') {
    statusLabel = 'Partially Verified';
  } else if (data.status === 'pending') {
    statusLabel = 'Yet To Verify';
  } else {
    statusLabel = formatString(data.status);
  }
  return (
    <View style={styles.listItemContainer}>
      <View style={styles.farmerDetails}>
        {data?.profileImage ? (
          <FastImage
            source={{
              uri: data?.profileImage,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
            style={styles.farmerImage}
          />
        ) : (
          <View style={[styles.farmerImage, styles.letterStyle]}>
            <Text style={styles.letterTxt}>
              {getInitials(data?.participantName)}
            </Text>
          </View>
        )}
        <View style={styles.farmerDetailsContainer}>
          <Text numberOfLines={1} style={styles.farmerName}>
            {data?.participantName}
          </Text>
          {data?.id && (
            <Text style={styles.farmerId}>{`Participant ID#${data?.id}`}</Text>
          )}
        </View>
      </View>
      <View
        style={[
          styles.farmerStatusContainer,
          {
            backgroundColor: colors(data?.status) ?? COLORS.gray_2,
            borderRadius: 10,
          },
        ]}>
        <Text style={[styles.farmerStatus, statusText]}>{statusLabel}</Text>
      </View>
    </View>
  );
};
const CC_DataCollectionDocument: React.FC = ({navigation}: any) => {
  const route = useRoute<CC_ParticipantDetailsRouteProps>();
  const data = route?.params?.data;
  const dispatch = useDispatch();
  const intialData = {
    farmerDetails: {
      title: 'Farm Details',
      completionStatus: 20,
      id: 1,
    },
    farms: [
      {
        farmDetails: [
          {
            id: 1,
            title: 'Farm Details',
            completionStatus: 40,
            onPress: () => {
              navigation.navigate('CC_DocumentCollection_FarmDetails');
            },
          },
          {
            id: 2,
            title: 'Chemical details',
            onPress: () => {},
            completionStatus: 30,
            data: [
              {
                date: '2023-10-01',
                chemicalName: 'Data 1',
              },
              {
                date: '2023-10-01',
                chemicalName: 'Data 2',
              },
              {
                date: '2023-10-01',
                chemicalName: 'Data 4',
              },
            ],
          },
          {
            id: 3,
            title: 'Expense details',
            onPress: () => {
              navigation.navigate('cc_DocumentExpenseDetails', {
                data: data,
              });
            },
            completionStatus: 50,
          },
          {
            id: 4,
            title: 'Fertilizer Details',
            onPress: () => {
              navigation.navigate('CC_DocumentFertilizerDetails', {
                data: data,
              });
            },
            completionStatus: 60,
          },
          {
            id: 5,
            title: 'FFB Details',
            onPress: () => {
              navigation.navigate('cc_DocumentFFB_Details', {
                data: data,
              });
            },
            completionStatus: 30,
          },
          {
            id: 7,
            title: 'Worker Details',
            onPress: () => {
              navigation.navigate('CC_DocumentWorker_Details', {
                data: data,
              });
            },
            completionStatus: 100,
          },
        ],
      },
      {
        farmDetails: [
          {
            id: 1,
            title: 'Farm Details',
            completionStatus: 20,
          },
          {
            id: 2,
            title: 'Chemical details',
            onPress: () => {},
            completionStatus: 80,
            data: [
              {
                date: '2023-10-01',
                chemicalName: 'Data 1',
              },
              {
                date: '2023-10-01',
                chemicalName: 'Data 2',
              },
            ],
          },
          {
            id: 3,
            title: 'Expense details',
            onPress: () => {
              navigation.navigate('cc_DocumentExpenseDetails', {
                data: data,
              });
            },
            completionStatus: 80,
          },
          {
            id: 4,
            title: 'Fertilizer Details',
            onPress: () => {},
            completionStatus: 40,
          },
          {
            id: 5,
            title: 'FFB Details',
            onPress: () => {
              navigation.navigate('cc_DocumentFFB_Details', {
                data: data,
              });
            },
            completionStatus: 40,
          },
          {
            id: 7,
            title: 'Worker Details',
            onPress: () => {
              navigation.navigate('CC_DocumentWorker_Details', {
                data: data,
              });
            },
            completionStatus: 100,
          },
        ],
      },
    ],
  };
  const [formFields, setFormFields] = useState<any>(intialData);
  const [selectedFarm, setSelectedFarm] = useState(0);
  const [documentSelectedFarm, setDocumentSelectedFarm] = useState(0);
  const [selectedKeyName, setSelectedKeyName] = useState<string | null>(null);
  const [isDocumentSelected, setIsDocumentSelected] = useState(true);
  const [isFileUploadLoading, setIsFileUploadLoading] = useState(false);
  const [isUploadDocument, setIsUploadDocument] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const [uploadedFile, setUploadedFile] =
    useState<DocumentPickerResponse | null>(null);
  const documentFormik = useFormik({
    initialValues: initialDocumentValues,
    onSubmit: values => {
      // handle submit
    },
  });
  const getAllDropDownOption = () => {
    const query = {
      type: 'ALL',
    };
    dispatch(getAllDropdownOptions({query}));
  };
  useEffect(() => {
    getAllDropDownOption();
  }, []);
  // Helper functions for updating/removing documents

  const updateFarmDocument = (farmIndex: number, field: string, value: any) => {
    documentFormik.setFieldValue(`farms[${farmIndex}].${field}`, value);
  };

  const addSupportingDocument = (farmIndex: number, document: any) => {
    const currentDocs =
      documentFormik.values.farms[farmIndex].supportingDocuments || [];
    documentFormik.setFieldValue(`farms[${farmIndex}].supportingDocuments`, [
      ...currentDocs,
      document,
    ]);
  };

  const removeSupportingDocument = (farmIndex: number, docIndex: number) => {
    const currentDocs =
      documentFormik.values.farms[farmIndex].supportingDocuments || [];
    const updatedDocs = currentDocs.filter((_, idx) => idx !== docIndex);
    documentFormik.setFieldValue(
      `farms[${farmIndex}].supportingDocuments`,
      updatedDocs,
    );
  };

  const updateNationalIDDocument = (value: any) => {
    documentFormik.setFieldValue('nationalIDDocument', value);
  };
  const onPressAddNewData = (item: any) => {
    navigation.navigate('cc_DataCollectionChemicalDetails', {data: item});
  };
  const percentage = 33;

  function updateArrayField(
    farmDoc: any,
    keyName: any,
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
    keyName: any,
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
      const updatedFarmValues = documentFormik?.values?.farms.map(
        (farmDoc, farmIndex) => {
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
        },
      );

      documentFormik.setValues({
        ...documentFormik?.values,
        farms: updatedFarmValues,
      });
      console.log('updatedFarmValues', updatedFarmValues);

      setUploadedFile(null);
      setIsUploadDocument(false);
      setSelectedIndex(null);
      setSelectedKeyName(null);
    },
    [
      selectedKeyName,
      documentFormik,
      selectedIndex,
      documentSelectedFarm,
      uploadedFile,
    ],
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
                setUploadedFile(null);
                setIsUploadDocument(false);
                setSelectedKeyName(null);
              } else {
                handleNestedArraySupportingDocuments(
                  fileResponse,
                  selectedIndex,
                  documentSelectedFarm,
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
  }, [selectedKeyName, uploadedFile, selectedIndex, documentSelectedFarm]);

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

  const _renderFarmData = () => {
    return (
      <View
        style={{
          gap: verticalScale(16),
        }}>
        <TouchableOpacity
          activeOpacity={0.5}
          style={[styles.formDetailsContainer, {height: verticalScale(60)}]}
          onPress={() => {
            navigation.navigate('cc_DataCollectionFarmerDetails', {
              data: data,
            });
          }}>
          <View style={styles.formDetailsContainer_1}>
            <Text style={FONTS.txtStyleFuturaMedium(14, COLORS.gray_34)}>
              {'Farmer Details'}
            </Text>
            <Text
              style={[
                FONTS.txtStyleFuturaMedium(
                  12,
                  percentage === 100 ? COLORS.green_3 : COLORS.primary,
                ),
                {marginTop: moderateScale(5)},
              ]}>
              {percentage + '%'}
            </Text>
          </View>
          {percentage > 0 && (
            <View
              style={[
                styles.progressBar,
                {
                  width: `${percentage}%`,
                  backgroundColor:
                    percentage === 100 ? COLORS.green_7 : COLORS.orange_5,
                },
              ]}
            />
          )}
        </TouchableOpacity>
        <View style={styles.buttonsRow}>
          {formFields?.farms?.map((item: any, index: number) => {
            return (
              <TouchableOpacity
                onPress={() => {
                  setSelectedFarm(index);
                }}
                key={index?.toString()}
                style={
                  index === selectedFarm
                    ? styles.headerActiveButton
                    : styles.headerInActiveButton
                }>
                <Text
                  style={FONTS.txtStyleFuturaRegular(
                    14,
                    index === selectedFarm ? COLORS.white : COLORS.primary,
                  )}>
                  {`Farm ${index + 1}`}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        {formFields?.farms?.[selectedFarm]?.farmDetails?.map((item: any) => {
          return (
            <>
              {item.title === 'Chemical details' ? (
                <TouchableOpacity
                  activeOpacity={1}
                  style={styles.formDetailsContainer}
                  onPress={() => {}}>
                  <View style={styles.formDetailsContainer_1_2}>
                    <View>
                      <Text
                        style={FONTS.txtStyleFuturaMedium(14, COLORS.gray_34)}>
                        {'Chemical details'}
                      </Text>
                      <Text
                        style={[
                          FONTS.txtStyleFuturaMedium(
                            12,
                            // 69 === 100
                            //   ? COLORS.green_3
                            //   :
                            COLORS.primary,
                          ),
                          {marginTop: moderateScale(5)},
                        ]}>
                        {89 + '%'}
                      </Text>
                    </View>
                    <TouchableOpacity onPress={() => onPressAddNewData(item)}>
                      <View style={styles.addNewDataContainer}>
                        <Text
                          style={FONTS.txtStyleFuturaSemiBold(
                            14,
                            COLORS.primary,
                          )}>
                          + Add New data
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.line} />
                  {item?.data?.map((dataItem: any, index: number) => (
                    <View
                      key={index?.toString()}
                      style={styles.chemicalDetailsContainer}>
                      <View>
                        <Text
                          style={FONTS.txtStyleFuturaMedium(
                            14,
                            COLORS.gray_34,
                          )}>
                          {dataItem?.chemicalName ?? '-'}
                        </Text>
                        <Text
                          style={[
                            FONTS.txtStyleFuturaMedium(12, COLORS.gray_34),
                            {marginTop: moderateScale(5)},
                          ]}>
                          {dataItem?.date ?? '-'}
                        </Text>
                      </View>
                      <TouchableOpacity onPress={() => onPressAddNewData(item)}>
                        <Text style={styles.viewText}>View</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                  {percentage > 0 && (
                    <View
                      style={[
                        styles.progressBar,
                        {
                          width: `${percentage}%`,
                          backgroundColor: COLORS.orange_5,
                        },
                      ]}
                    />
                  )}
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  activeOpacity={0.5}
                  style={[
                    styles.formDetailsContainer,
                    {height: verticalScale(60)},
                  ]}
                  onPress={() => item?.onPress()}>
                  <View style={styles.formDetailsContainer_1}>
                    <Text
                      style={FONTS.txtStyleFuturaMedium(14, COLORS.gray_34)}>
                      {item?.title}
                    </Text>
                    <Text
                      style={[
                        FONTS.txtStyleFuturaMedium(
                          12,
                          item?.completionStatus === 100
                            ? COLORS.green_3
                            : COLORS.primary,
                        ),
                        {marginTop: moderateScale(5)},
                      ]}>
                      {item?.completionStatus + '%'}
                    </Text>
                  </View>
                  {item?.completionStatus > 0 && (
                    <View
                      style={[
                        styles.progressBar,
                        {
                          width: `${item?.completionStatus}%`,
                          backgroundColor:
                            item?.completionStatus === 100
                              ? COLORS.green_7
                              : COLORS.orange_5,
                        },
                      ]}
                    />
                  )}
                </TouchableOpacity>
              )}
            </>
          );
        })}
      </View>
    );
  };

  const _renderDocumentData = () => {
    return (
      <View
        style={{
          gap: verticalScale(10),
        }}>
        <ActionField
          label="National ID Document"
          value={''}
          placeholder="Upload National ID Document"
          rightIcon={<Eye />}
          rightIconOnpress={() => {}}
        />
        <View style={styles.buttonsRow}>
          {documentFormik?.values?.farms?.map((item: any, index: number) => {
            return (
              <TouchableOpacity
                onPress={() => {
                  setDocumentSelectedFarm(index);
                }}
                key={index?.toString()}
                style={
                  index === documentSelectedFarm
                    ? styles.headerActiveButton
                    : styles.headerInActiveButton
                }>
                <Text
                  style={FONTS.txtStyleFuturaRegular(
                    14,
                    index === documentSelectedFarm
                      ? COLORS.white
                      : COLORS.primary,
                  )}>
                  {`Farm ${index + 1}`}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <View>
          <ActionField
            label="Land Title Document"
            value={
              documentFormik?.values?.farms[documentSelectedFarm]
                ?.landTitleDocument?.attachementName ?? ''
            }
            placeholder="Upload Land Title Document"
            rightIcon={<Eye />}
            rightIconOnpress={() => {
              setIsUploadDocument(true);
              setSelectedKeyName('landTitleDocument');
            }}
            triggerRootPress={true}
          />
          <ActionField
            label="Supporting Document"
            value={
              documentFormik?.values?.farms[documentSelectedFarm]
                ?.supportingDocument?.attachementName ?? ''
            }
            placeholder="Upload Supporting Document"
            rightIcon={<Eye />}
            rightIconOnpress={() => {
              setIsUploadDocument(true);
              setSelectedKeyName('supportingDocument');
            }}
            triggerRootPress={true}
          />
          <ActionField
            label="MPOB License"
            value={
              documentFormik?.values?.farms[documentSelectedFarm]?.mpobLicense
                ?.attachementName ?? ''
            }
            placeholder="Upload MPOB License"
            rightIcon={<Eye />}
            rightIconOnpress={() => {
              setIsUploadDocument(true);
              setSelectedKeyName('mpobLicense');
            }}
            triggerRootPress={true}
          />
          <ActionField
            label="MSPO Certificate"
            value={
              documentFormik?.values?.farms[documentSelectedFarm]
                ?.mspoCerticiate?.attachementName ?? ''
            }
            placeholder="Upload MSPO Certificate"
            rightIcon={<Eye />}
            rightIconOnpress={() => {
              setIsUploadDocument(true);
              setSelectedKeyName('mspoCerticiate');
            }}
            triggerRootPress={true}
          />
          <ActionField
            label="Registration Document"
            value={
              documentFormik?.values?.farms[documentSelectedFarm]
                ?.registerationDocument?.attachementName ?? ''
            }
            placeholder="Upload Registration Document"
            rightIcon={<Eye />}
            rightIconOnpress={() => {
              setIsUploadDocument(true);
              setSelectedKeyName('registerationDocument');
            }}
            triggerRootPress={true}
          />
          {documentFormik?.values?.farms[
            documentSelectedFarm
          ]?.supportingDocuments?.map((item, index) => {
            return (
              <View key={index?.toString()}>
                <View style={styles.supportingDocumentsRow}>
                  <Text
                    style={FONTS.txtStyleFuturaSemiBold(
                      14,
                      COLORS.gray_1,
                    )}>{`Supporting Document ${index + 1}`}</Text>
                  <TouchableOpacity
                    onPress={() => {
                      removeSupportingDocument(documentSelectedFarm, index);
                    }}>
                    <Delete width={25} height={25} />
                  </TouchableOpacity>
                </View>

                <ActionField
                  value={item?.attachementName ?? ''}
                  placeholder="Upload Supporting Documents"
                  rightIcon={<Eye />}
                  rightIconOnpress={() => {
                    setIsUploadDocument(true);
                    setSelectedKeyName('supportingDocuments');
                    setSelectedIndex(index);
                  }}
                  triggerRootPress={true}
                />
              </View>
            );
          })}
          <TouchableOpacity
            onPress={() => {
              addSupportingDocument(documentSelectedFarm, {
                attachementLink: '',
                attachementName: '',
                fileType: '',
                disabled: '',
              });
            }}
            style={styles.addAnotherDocumentButton}>
            <Add />
            <Text style={FONTS.txtStyleFuturaMedium(16, COLORS.primary)}>
              Add Another Document
            </Text>
          </TouchableOpacity>
        </View>
        <Button
          onPress={() => {
            documentFormik.handleSubmit();
          }}
          label="Submit"
        />
      </View>
    );
  };
  return (
    <BaseContainer
      headerChild={
        <NavigationHeader title={'Data Collection'} navigation={navigation} />
      }
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      bodyChildren={
        <View>
          <ScrollView>
            <View style={styles.container}>
              <RenderProfile data={data} />
              <View style={styles.buttonsRow}>
                <TouchableOpacity
                  onPress={() => {
                    setIsDocumentSelected(true);
                  }}
                  style={
                    isDocumentSelected
                      ? styles.headerActiveButton
                      : styles.headerInActiveButton
                  }>
                  <Text
                    style={FONTS.txtStyleFuturaRegular(
                      14,
                      isDocumentSelected ? COLORS.white : COLORS.primary,
                    )}>
                    Documents
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    setIsDocumentSelected(false);
                  }}
                  style={
                    !isDocumentSelected
                      ? styles.headerActiveButton
                      : styles.headerInActiveButton
                  }>
                  <Text
                    style={FONTS.txtStyleFuturaRegular(
                      14,
                      !isDocumentSelected ? COLORS.white : COLORS.primary,
                    )}>
                    Data
                  </Text>
                </TouchableOpacity>
              </View>
              <Text style={FONTS.txtStyleFuturaSemiBold(16, COLORS.black)}>
                Details
              </Text>
              {isDocumentSelected ? _renderDocumentData() : _renderFarmData()}
            </View>
          </ScrollView>

          {/* upload modal */}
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
        </View>
      }
    />
  );
};

export default CC_DataCollectionDocument;
