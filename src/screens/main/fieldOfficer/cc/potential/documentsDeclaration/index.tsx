import {useFormik} from 'formik';
import React, {useCallback, useState} from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import BaseContainer from '../../../../../../components/baseContainer';
import CrazyModal from '../../../../../../components/crazyModal';
import FileuploadAction from '../../../../../../components/fileUploadActionField';
import {NavigationHeader} from '../../../../../../components/header';
import {COLORS, FONTS} from '../../../../../../themes';
import {screenWidth} from '../../../../../../utility/common';

import ActionField from '../../../../../../components/actionField';
import Button from '../../../../../../components/button';

import {types} from '@react-native-documents/picker';
import {useFocusEffect, useRoute} from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import Pdf from 'react-native-pdf';
import {moderateScale, scale} from 'react-native-size-matters';
import Eye from '../../../../../../assets/svg/common/eye.svg';
import ModalClose from '../../../../../../assets/svg/modal/close.svg';
import Delete from '../../../../../../assets/svg/modal/delete.svg';
import Upload from '../../../../../../assets/svg/modal/uploadIcon.svg';
import Upload1 from '../../../../../../assets/svg/tv/trace/upload_1.svg';
import {showToast} from '../../../../../../components/toastMessage';
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  getDeclarationFromListRequest,
  uploadFarmerAssessmentFormPostApi,
} from '../../../../../../redux/slices/main/fieldOfficer/cc/potentialModuleSlice';
import {fileUploadRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';
import {documentPicker} from '../../../../../../utility/documentPicker';
import {styles} from './styles';
import {DocumentInitialForms} from './types';
import FileUploadModal from '../../../../../../components/fileUploadModal';
const CC_DocumentsDeclaration: React.FC = ({navigation}: any) => {
  const route: any = useRoute();
  const data = route.params;
  const dispatch = useAppDispatch();
  const [isUploadDocument, setIsUploadDocument] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<any>(null);
  const [isFileUploadLoading, setIsFileUploadLoading] = useState(false);
  const initialValues = {};

  const documentFormik = useFormik<DocumentInitialForms>({
    initialValues: initialValues,
    enableReinitialize: true,
    // validationSchema: documentValidationSchema,
    onSubmit: values => {
      if (Object.keys(values)?.length > 0) {
        handleSubmit(values);
      } else {
        showToast('error', 'Please upload at least one document.', '');
      }
    },
  });
  const [isLoading, setIsLoading] = useState(false);

  const [isPdfModalVisible, setIsPdfModalVisible] = useState(false);
  const [selectedPdfUrl, setSelectedPdfUrl] = useState<any>(null);
  const [selectedPdfTitle, setSelectedPdfTitle] = useState('');
  const [documentDetails, setDocumentDetails] = useState<any>(null);
  const [selectedField, setSelectedField] = useState<any>(null);

  const getDeclarationForm = useCallback(() => {
    dispatch(
      getDeclarationFromListRequest({
        data: {
          id: data?.data?.id,
        },
        async callBack(response: any) {
          let updatedResponse = response;
          // if (response?.smallHolderDeclaration?.docType === 'raw_document') {
          //   documentFormik?.setFieldValue(
          //     'smallHolderDeclarationRawDoc',
          //     response?.smallHolderDeclaration?.smallHolderDeclarationRawDoc,
          //   );
          // }
          // if (response?.participatoryAgreement?.docType === 'raw_document') {
          //   documentFormik?.setFieldValue(
          //     'participatoryAgreementRawDoc',
          //     response?.participatoryAgreement?.participatoryAgreementRawDoc,
          //   );
          // }
          // if (
          //   response?.status?.membershipformstatus !== 'approved' &&
          //   response?.membershipForm?.docType === 'raw_document'
          // ) {
          //   documentFormik?.setFieldValue(
          //     'membershipFormRawDoc',
          //     response?.membershipForm?.membershipFormRawDoc,
          //   );
          //   documentFormik?.setFieldValue(
          //     'docTypesmallmembershipForm',
          //     'raw_document',
          //   );
          //   updatedResponse.membershipForm = null;
          // }
          setDocumentDetails(updatedResponse);
          console.log('Fetched declaration data:', response);
          // You can update Formik or local state here if needed
        },
        async errCallBack(error: any) {
          console.log('Error fetching declaration:', error);
        },
      }),
    );
  }, [data, documentFormik]);

  useFocusEffect(
    useCallback(() => {
      if (data?.data?.id) {
        getDeclarationForm();
      }
    }, [data?.data?.id]),
  );

  const pickFile = async () => {
    try {
      const picked = await documentPicker([types.pdf]);
      setUploadedFile(picked);
    } catch (error) {
      console.error('Error picking document:', error);
    }
  };

  const handleFileUpload = useCallback(() => {
    if (!uploadedFile || !selectedField) return;
    setIsFileUploadLoading(true);

    const formData = new FormData();
    formData.append('files', uploadedFile);
    formData.append('duration', 0);

    dispatch(
      fileUploadRequest({
        data: formData,
        async callBack(response: any) {
          const fileRes = response?.successRes?.[0];
          if (fileRes) {
            const fileObj = {
              attachementLink: fileRes.url,
              attachementName: fileRes.fileName,
              // fileType: extractFileType(uploadedFile?.type ?? ''),
              fileType: uploadedFile?.type ?? '',

              key: fileRes?.key,
            };
            const documentTypeKey =
              selectedField === 'smallHolderDeclarationRawDoc'
                ? 'docTypesmallHolderDeclaration'
                : selectedField === 'participatoryAgreementRawDoc'
                ? 'docTypesmallparticipatoryAgreement'
                : 'docTypesmallmembershipForm';
            documentFormik?.setFieldValue(selectedField, fileObj);
            documentFormik?.setFieldValue(documentTypeKey, 'raw_document');
          }
          setUploadedFile(null);
          setSelectedField(null);
          setIsUploadDocument(false);
          setIsFileUploadLoading(false);
        },
        async errCallBack(error: any) {
          showToast('error', 'Upload failed', error);
          setUploadedFile(null);
          setSelectedField(null);
          setIsUploadDocument(false);
          setIsFileUploadLoading(false);
        },
      }),
    );
  }, [uploadedFile, selectedField, documentFormik]);

  const handleSubmit = async (values: any) => {
    try {
      setIsLoading(true);
      dispatch(
        uploadFarmerAssessmentFormPostApi({
          data: values,
          id: data?.data?.id,
          async callBack(response: any) {
            if (response?.success) {
              setIsLoading(false);
              showToast('success', 'Document updated successfully', '');
              getDeclarationForm();
            }
          },
          async errCallBack(response: any) {
            setIsLoading(false);
            showToast('error', response, '');
          },
        }),
      );
    } catch (err) {
      setIsLoading(false);
      console.error('API Error:', err);
    }
  };
  const getFileTypeFromMime = (mimeType: string): 'image' | 'pdf' | 'other' => {
    if (mimeType?.length > 0) {
      if (mimeType.startsWith('image/')) return 'image';
      if (mimeType === 'application/pdf') return 'pdf';
      return 'other';
    } else {
      return 'other';
    }
  };

  const handleDocumentSubmit = useCallback(async () => {
    const errors = await documentFormik.validateForm();
    if (Object.keys(errors).length > 0) {
      showToast('error', 'Please upload at least one document.', '');
      return;
    }
    documentFormik.handleSubmit(); // This will call your actual onSubmit
  }, [documentFormik]);
  console.log('dou', documentFormik?.errors);
  console.log('values', documentFormik?.values);

  return (
    <BaseContainer
      headerChild={
        <NavigationHeader
          title={'Declaration Documents'}
          navigation={navigation}
        />
      }
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      bodyChildren={
        <View style={{flex: 1}}>
          {isLoading && (
            <View style={styles.loader}>
              <ActivityIndicator size={'large'} color={COLORS.primary} />
            </View>
          )}
          <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.Header}>Declaration Documents</Text>
            <View style={{width: '100%'}}>
              <View style={styles.declarationContainer}>
                <FileuploadAction
                  rightTouchDisable={
                    documentDetails?.smallHolderDeclaration?.docType === 'esign'
                  }
                  isRootTouchEnabled={
                    documentDetails?.smallHolderDeclaration?.docType === 'esign'
                  }
                  containerStyle={{
                    width:
                      documentFormik?.values?.smallHolderDeclarationRawDoc
                        ?.attachementLink ||
                      documentDetails?.smallHolderDeclaration
                        ?.smallHolderDeclarationRawDoc?.attachementLink
                        ? screenWidth - moderateScale(32)
                        : screenWidth - moderateScale(32) - 120,
                  }}
                  onRootPress={() => {
                    if (
                      documentDetails?.smallHolderDeclaration
                        ?.smallHolderDeclarationRawDoc?.attachementLink
                    ) {
                      setSelectedPdfUrl({
                        fileType:
                          documentDetails?.smallHolderDeclaration
                            ?.smallHolderDeclarationRawDoc?.fileType,
                        attachementLink:
                          documentDetails?.smallHolderDeclaration
                            ?.smallHolderDeclarationRawDoc?.attachementLink,
                      });
                      setIsPdfModalVisible(true);
                      return;
                    }
                    if (
                      documentFormik?.values?.smallHolderDeclarationRawDoc
                        ?.attachementLink
                    ) {
                      setSelectedPdfUrl({
                        fileType:
                          documentFormik?.values.smallHolderDeclarationRawDoc
                            ?.fileType,
                        attachementLink:
                          documentFormik?.values.smallHolderDeclarationRawDoc
                            .attachementLink,
                      });

                      setIsPdfModalVisible(true);
                    } else {
                      setSelectedField('smallHolderDeclarationRawDoc');
                      setSelectedPdfTitle('Small Holder Declaration');
                      setIsUploadDocument(true);
                    }
                  }}
                  label={'Small Holder Declaration'}
                  value={
                    documentDetails?.smallHolderDeclaration
                      ?.smallHolderDeclarationRawDoc?.attachementName ??
                    documentFormik?.values?.smallHolderDeclarationRawDoc
                      ?.attachementName ??
                    ''
                  }
                  placeholder="Upload Small Holder Declaration"
                  rightIcon={
                    documentDetails?.smallHolderDeclaration
                      ?.smallHolderDeclarationRawDoc?.attachementLink ? (
                      <Eye />
                    ) : documentFormik?.values?.smallHolderDeclarationRawDoc
                        ?.attachementLink ? (
                      <Delete width={scale(25)} height={scale(25)} />
                    ) : (
                      <Upload1 />
                    )
                  }
                  rightIconOnpress={() => {
                    if (
                      documentDetails?.smallHolderDeclaration
                        ?.smallHolderDeclarationRawDoc?.attachementLink
                    ) {
                      setSelectedPdfUrl({
                        fileType:
                          documentDetails?.smallHolderDeclaration
                            ?.smallHolderDeclarationRawDoc?.fileType,
                        attachementLink:
                          documentDetails?.smallHolderDeclaration
                            ?.smallHolderDeclarationRawDoc?.attachementLink,
                      });
                      setIsPdfModalVisible(true);
                      return;
                    }
                    if (
                      documentFormik?.values?.smallHolderDeclarationRawDoc
                        ?.attachementLink
                    ) {
                      let values = documentFormik.values;
                      delete values.smallHolderDeclarationRawDoc;
                      delete values.docTypesmallHolderDeclaration;
                      documentFormik.setValues({...values});
                    } else {
                      setIsUploadDocument(true);
                      setSelectedField('smallHolderDeclarationRawDoc');
                      setSelectedPdfTitle('Small Holder Declaration');
                    }
                  }}
                />
                {!documentFormik?.values.smallHolderDeclarationRawDoc
                  ?.attachementLink &&
                  !documentDetails?.smallHolderDeclaration
                    ?.smallHolderDeclarationRawDoc?.attachementLink && (
                    <Button
                      label={'E - Sign'}
                      buttonStyle={styles.eSignButton}
                      onPress={() => {
                        navigation.navigate('cc_smallHolderForm', {
                          id: data?.data?.id,
                          documentDetails:
                            documentDetails?.smallHolderDeclaration,
                          isFieldDisabled:
                            documentDetails?.status
                              ?.smallHolderDeclarationstatus === 'approved',
                        });
                      }}
                    />
                  )}
              </View>

              {documentDetails?.status?.smallHolderDeclarationstatus && (
                <Text
                  style={[
                    FONTS.txtStyleFuturaSemiBold(
                      14,
                      documentDetails?.status?.smallHolderDeclarationstatus ==
                        'approved'
                        ? COLORS.green_7
                        : COLORS.red_22,
                    ),
                  ]}>
                  {documentDetails?.status?.smallHolderDeclarationstatus ===
                  'approved'
                    ? 'Approved'
                    : 'Rejected'}
                </Text>
              )}
            </View>
            <View style={{width: '100%'}}>
              <View style={styles.declarationContainer}>
                <FileuploadAction
                  rightTouchDisable={
                    documentDetails?.participatoryAgreement?.docType === 'esign'
                  }
                  isRootTouchEnabled={
                    documentDetails?.participatoryAgreement?.docType === 'esign'
                  }
                  containerStyle={{
                    width:
                      documentFormik?.values?.participatoryAgreementRawDoc
                        ?.attachementLink ||
                      documentDetails?.participatoryAgreement
                        ?.participatoryAgreementRawDoc?.attachementLink
                        ? screenWidth - moderateScale(32)
                        : screenWidth - moderateScale(32) - 120,
                  }}
                  onRootPress={() => {
                    if (
                      documentDetails?.participatoryAgreement
                        ?.participatoryAgreementRawDoc?.attachementLink
                    ) {
                      setSelectedPdfUrl({
                        fileType:
                          documentDetails?.participatoryAgreement
                            ?.participatoryAgreementRawDoc?.fileType,
                        attachementLink:
                          documentDetails?.participatoryAgreement
                            ?.participatoryAgreementRawDoc?.attachementLink,
                      });
                      setIsPdfModalVisible(true);
                      return;
                    }
                    if (
                      documentFormik?.values?.participatoryAgreementRawDoc
                        ?.attachementLink
                    ) {
                      setSelectedPdfUrl({
                        fileType:
                          documentFormik?.values.participatoryAgreementRawDoc
                            ?.fileType,
                        attachementLink:
                          documentFormik?.values.participatoryAgreementRawDoc
                            ?.attachementLink,
                      });
                      setIsPdfModalVisible(true);
                    } else {
                      setSelectedField('participatoryAgreementRawDoc');
                      setSelectedPdfTitle('Small Holder Declaration');
                      setIsUploadDocument(true);
                    }
                  }}
                  label={'Participatory Agreement'}
                  value={
                    documentDetails?.participatoryAgreement
                      ?.participatoryAgreementRawDoc?.attachementName ??
                    documentFormik?.values?.participatoryAgreementRawDoc
                      ?.attachementName ??
                    ''
                  }
                  placeholder="Upload Participatory Agreement"
                  rightIcon={
                    documentDetails?.participatoryAgreement
                      ?.participatoryAgreementRawDoc?.attachementLink ? (
                      <Eye />
                    ) : documentFormik?.values?.participatoryAgreementRawDoc
                        ?.attachementLink ? (
                      <Delete width={scale(25)} height={scale(25)} />
                    ) : (
                      <Upload1 />
                    )
                  }
                  rightIconOnpress={() => {
                    if (
                      documentDetails?.participatoryAgreement
                        ?.participatoryAgreementRawDoc?.attachementLink
                    ) {
                      setSelectedPdfUrl({
                        fileType:
                          documentDetails?.participatoryAgreement
                            ?.participatoryAgreementRawDoc?.fileType,
                        attachementLink:
                          documentDetails?.participatoryAgreement
                            ?.participatoryAgreementRawDoc?.attachementLink,
                      });
                      setIsPdfModalVisible(true);
                      return;
                    }
                    if (
                      documentFormik?.values?.participatoryAgreementRawDoc
                        ?.attachementLink
                    ) {
                      let values = documentFormik.values;
                      delete values.participatoryAgreementRawDoc;
                      delete values.docTypesmallparticipatoryAgreement;
                      documentFormik.setValues({...values});
                    } else {
                      setIsUploadDocument(true);
                      setSelectedField('participatoryAgreementRawDoc');
                      setSelectedPdfTitle('Small Holder Declaration');
                    }
                  }}
                />
                {!documentFormik?.values.participatoryAgreementRawDoc
                  ?.attachementLink &&
                  !documentDetails?.participatoryAgreement
                    ?.participatoryAgreementRawDoc?.attachementLink && (
                    <Button
                      label={'E - Sign'}
                      buttonStyle={styles.eSignButton}
                      onPress={() => {
                        navigation.navigate('cc_participatoryForm', {
                          id: data?.data?.id,
                          documentDetails:
                            documentDetails?.participatoryAgreement,
                          isFieldDisabled:
                            documentDetails?.status
                              ?.participatoryAgreementstatus === 'approved',
                        });
                      }}
                    />
                  )}
              </View>
              {documentDetails?.status?.participatoryAgreementstatus && (
                <Text
                  style={[
                    FONTS.txtStyleFuturaSemiBold(
                      14,
                      documentDetails?.status?.participatoryAgreementstatus ==
                        'approved'
                        ? COLORS.green_7
                        : COLORS.red_22,
                    ),
                  ]}>
                  {documentDetails?.status?.participatoryAgreementstatus ===
                  'approved'
                    ? 'Approved'
                    : 'Rejected'}
                </Text>
              )}
            </View>
            <View style={{width: '100%'}}>
              <View style={styles.declarationContainer}>
                <FileuploadAction
                  rightTouchDisable={
                    documentDetails?.membershipForm?.docType === 'esign'
                  }
                  isRootTouchEnabled={
                    documentDetails?.membershipForm?.docType === 'esign'
                  }
                  containerStyle={{
                    width:
                      documentFormik?.values?.membershipFormRawDoc
                        ?.attachementLink ||
                      documentDetails?.membershipForm?.membershipFormRawDoc
                        ?.attachementLink
                        ? screenWidth - moderateScale(32)
                        : screenWidth - moderateScale(32) - 120,
                  }}
                  onRootPress={() => {
                    if (
                      documentDetails?.membershipForm?.membershipFormRawDoc
                        ?.attachementLink
                    ) {
                      setSelectedPdfUrl({
                        fileType:
                          documentDetails?.membershipForm?.membershipFormRawDoc
                            ?.fileType,
                        attachementLink:
                          documentDetails?.membershipForm?.membershipFormRawDoc
                            ?.attachementLink,
                      });
                      setIsPdfModalVisible(true);
                      return;
                    }
                    if (
                      documentFormik?.values?.membershipFormRawDoc
                        ?.attachementLink
                    ) {
                      setSelectedPdfUrl({
                        fileType:
                          documentFormik?.values.membershipFormRawDoc?.fileType,
                        attachementLink:
                          documentFormik?.values.membershipFormRawDoc
                            ?.attachementLink,
                      });
                      setIsPdfModalVisible(true);
                    } else {
                      setSelectedField('membershipFormRawDoc');
                      setSelectedPdfTitle('Membership Form');
                      setIsUploadDocument(true);
                    }
                  }}
                  label={'Membership Form'}
                  value={
                    documentDetails?.membershipForm?.membershipFormRawDoc
                      ?.attachementName ??
                    documentFormik?.values?.membershipFormRawDoc
                      ?.attachementName ??
                    ''
                  }
                  placeholder="Upload Member Form"
                  rightIcon={
                    documentDetails?.membershipForm?.membershipFormRawDoc
                      ?.attachementLink ? (
                      <Eye />
                    ) : documentFormik?.values?.membershipFormRawDoc
                        ?.attachementLink ? (
                      <Delete width={scale(25)} height={scale(25)} />
                    ) : (
                      <Upload1 />
                    )
                  }
                  rightIconOnpress={() => {
                    if (
                      documentDetails?.membershipForm?.membershipFormRawDoc
                        ?.attachementLink
                    ) {
                      setSelectedPdfUrl({
                        fileType:
                          documentDetails?.membershipForm?.membershipFormRawDoc
                            ?.fileType,
                        attachementLink:
                          documentDetails?.membershipForm?.membershipFormRawDoc
                            ?.attachementLink,
                      });
                      setIsPdfModalVisible(true);
                      return;
                    }
                    if (
                      documentFormik?.values?.membershipFormRawDoc
                        ?.attachementLink
                    ) {
                      let values = documentFormik.values;
                      delete values.membershipFormRawDoc;
                      delete values.docTypesmallmembershipForm;
                      documentFormik.setValues({...values});
                    } else {
                      setIsUploadDocument(true);
                      setSelectedField('membershipFormRawDoc');
                      setSelectedPdfTitle('Membership Form');
                    }
                  }}
                />
                {!documentFormik?.values.membershipFormRawDoc
                  ?.attachementLink &&
                  !documentDetails?.membershipForm?.membershipFormRawDoc
                    ?.attachementLink && (
                    <Button
                      label={'E - Sign'}
                      buttonStyle={styles.eSignButton}
                      onPress={() =>
                        navigation.navigate('cc_memberForm', {
                          id: data?.data?.id,
                          documentDetails: documentDetails?.membershipForm,
                          isFieldDisabled:
                            documentDetails?.status?.membershipformstatus ===
                            'approved',
                        })
                      }
                    />
                  )}
              </View>
              {documentDetails?.status?.membershipformstatus && (
                <Text
                  style={[
                    FONTS.txtStyleFuturaSemiBold(
                      14,
                      documentDetails?.status?.membershipformstatus ==
                        'approved'
                        ? COLORS.green_7
                        : COLORS.red_22,
                    ),
                  ]}>
                  {documentDetails?.status?.membershipformstatus === 'approved'
                    ? 'Approved'
                    : 'Rejected'}
                </Text>
              )}
            </View>
          </ScrollView>
          {(documentDetails?.status?.membershipformstatus !== 'approved' ||
            documentDetails?.status?.participatoryAgreementstatus !==
              'approved' ||
            documentDetails?.status?.smallHolderDeclarationstatus !==
              'approved') && (
            <Button
              label="Save Documents"
              buttonStyle={{
                marginHorizontal: moderateScale(16),
                width: screenWidth - moderateScale(32),
                marginTop: 170,
              }}
              onPress={() => {
                documentFormik.handleSubmit();
                // handleDocumentSubmit();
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
            supportingFormat="Supported format: PDF"
            uploadedFile={uploadedFile}
            handleRemoveFile={() => setUploadedFile(null)}
            isFileUploading={isFileUploadLoading}
            handleFileUpload={handleFileUpload}
          />

          <CrazyModal isVisible={isPdfModalVisible}>
            {/* Modal Header */}
            <View style={styles.headerContainer}>
              <Text style={styles.headerText}>Document Preview</Text>
              <TouchableOpacity
                onPress={() => {
                  setIsPdfModalVisible(false);
                  setSelectedPdfUrl(null);
                }}>
                <ModalClose />
              </TouchableOpacity>
            </View>

            {/* Modal Subheading */}
            <Text style={styles.subheading}>{selectedPdfTitle}</Text>

            {/* PDF Viewer */}
            <View style={styles.pdfContainer}>
              {getFileTypeFromMime(selectedPdfUrl?.fileType) === 'image' ? (
                <FastImage
                  resizeMode="contain"
                  source={{
                    uri: selectedPdfUrl?.attachementLink,
                    priority: FastImage.priority.high,
                    cache: FastImage.cacheControl.immutable,
                  }}
                  style={{
                    height: '100%',
                    width: '100%',
                    marginVertical: moderateScale(10),
                  }}
                />
              ) : (
                getFileTypeFromMime(selectedPdfUrl?.fileType) === 'pdf' && (
                  <Pdf
                    trustAllCerts={false}
                    source={{
                      uri: selectedPdfUrl?.attachementLink,
                    }}
                    style={[
                      {
                        height: '100%',
                        width: '100%',
                        marginVertical: moderateScale(10),
                      },
                    ]}
                    renderActivityIndicator={() => (
                      <ActivityIndicator color={COLORS.primary} size="small" />
                    )}
                  />
                )
              )}
              {/* <PdfViewer pdf={selectedPdfUrl} /> */}
            </View>
          </CrazyModal>
        </View>
      }
    />
  );
};

export default CC_DocumentsDeclaration;
