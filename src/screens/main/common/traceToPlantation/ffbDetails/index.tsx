// core
import {DocumentPickerResponse, types} from '@react-native-documents/picker';
import moment from 'moment';
import React, {useCallback, useEffect, useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';
import {styles} from './styles';

// types
import {FFBDetailsType, FormType} from '../types';

// utility
import {documentPicker} from '../../../../../utility/documentPicker';

// svg icons
import Add from '../../../../../assets/svg/common/add_1.svg';
import Calendar from '../../../../../assets/svg/event/calendar_1.svg';

// custom components
import {FormikProps} from 'formik';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import ActionField from '../../../../../components/actionField';
import Button from '../../../../../components/button';
import FileUploadModal from '../../../../../components/fileUploadModal';
import InputField from '../../../../../components/inputField';
import IntimationText from '../../../../../components/intimationText';
import {useAppSelector} from '../../../../../redux/hooks';
import {
  disableTraceInputFields,
  getNestedError,
} from '../../../../../utility/common';

interface FFBDetailsProps {
  data: FFBDetailsType[];
  setData: React.Dispatch<React.SetStateAction<FormType>>;
  ffbFarmIndex: number;
  setFFBFarmIndex: React.Dispatch<React.SetStateAction<number>>;
  formik: FormikProps<FormType>;
  setFarmDetailsCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  setFarmDetailsFarmIndex: React.Dispatch<React.SetStateAction<number>>;
  setTabIndex: React.Dispatch<React.SetStateAction<number>>;
  setDisableBottomButtons: React.Dispatch<React.SetStateAction<boolean>>;
  statusOfField: any;
  isCC?: boolean;
}

const TVFFBDetails: React.FC<FFBDetailsProps> = ({
  data,
  setData,
  ffbFarmIndex,
  setFFBFarmIndex,
  formik,
  setFarmDetailsCurrentStep,
  setFarmDetailsFarmIndex,
  setTabIndex,
  setDisableBottomButtons,
  statusOfField,
  isCC = false,
}) => {
  const [isFileUploadLoading, setIsFileUploadLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [uploadedFile, setUploadedFile] =
    useState<DocumentPickerResponse | null>(null);
  const [isFarmIdModalVisible, setIsFarmIdModalVisible] = useState(false);
  const role = useAppSelector(state => state?.common?.role);

  const addFFB = useCallback(() => {
    const newFFB = {
      ffpDeliveryDate: '',
      ffpProductionVolume: '',
      status: 'draft',
    };
    const path = `ffbDetails[${ffbFarmIndex}].entries`;
    const existing = formik.values.ffbDetails?.[ffbFarmIndex]?.entries || [];

    formik.setFieldValue(path, [...existing, newFFB]);
  }, [ffbFarmIndex, formik]);

  const onChangeDate = useCallback(
    (selectedDate: Date | undefined) => {
      if (selectedDate && selectedIndex !== null) {
        const formattedDate = selectedDate.toISOString().split('T')[0];
        formik.setFieldValue(
          `ffbDetails[${ffbFarmIndex}].entries[${selectedIndex}].ffpDeliveryDate`,
          formattedDate,
        );
      }
      setShowDatePicker(false);
      setSelectedIndex(null);
    },
    [selectedIndex, ffbFarmIndex, data],
  );

  const pickFile = async () => {
    const pickedFile = await documentPicker([types.pdf]);
    if (pickedFile) {
      setIsFileUploadLoading(true);
      setTimeout(() => {
        setUploadedFile(pickedFile);
        setIsFileUploadLoading(false);
      }, 1000);
    }
  };

  const handleFileUpload = () => {
    if (!uploadedFile || selectedIndex === null) return;

    setData(prev => ({
      ...prev,
      ffbDetails: prev.ffbDetails.map((item, index) =>
        index === selectedIndex
          ? {...item, ffbReceiptFile: uploadedFile}
          : item,
      ),
    }));

    setUploadedFile(null);
    setIsUploadModalVisible(false);
    setSelectedIndex(null);
  };

  const onSelectingFarm = useCallback(
    (index: number) => {
      if (ffbFarmIndex !== index) {
        setFFBFarmIndex(index);
      }
    },
    [ffbFarmIndex],
  );

  const ffbValues = formik.values.ffbDetails?.[ffbFarmIndex];
  const ffbErrors =
    Array.isArray(formik.errors.ffbDetails) &&
    typeof formik.errors.ffbDetails[ffbFarmIndex] === 'object'
      ? formik.errors.ffbDetails[ffbFarmIndex]
      : undefined;

  const ffbTouched =
    Array.isArray(formik.touched.ffbDetails) &&
    typeof formik.touched.ffbDetails[ffbFarmIndex] === 'object'
      ? formik.touched.ffbDetails[ffbFarmIndex]
      : undefined;

  const handleLaboursInputFields = useCallback(
    (labourIndex: number, key: string, value: string) => {
      formik.setFieldValue(
        `ffbDetails[${ffbFarmIndex}].entries[${labourIndex}].${key}`,
        value,
      );
    },
    [ffbFarmIndex],
  );
  const handleLaboursInputFocus = useCallback(
    (labourIndex: number, key: string) => {
      formik.setFieldTouched(
        `ffbDetails[${ffbFarmIndex}].entries[${labourIndex}].${key}`,
        true,
      );
    },
    [ffbFarmIndex],
  );
  const handleLaboursInputBlur = useCallback(
    (labourIndex: number, key: string) => {
      formik.handleBlur(
        `ffbDetails[${ffbFarmIndex}].entries[${labourIndex}].${key}`,
      );
    },
    [ffbFarmIndex],
  );
  useEffect(() => {
    if (!formik.values.farmDetails[ffbFarmIndex]?.farmID) {
      setIsFarmIdModalVisible(true);
      setDisableBottomButtons(true);
    } else {
      setIsFarmIdModalVisible(false);
      setDisableBottomButtons(false);
    }
  }, [ffbFarmIndex, formik?.values?.farmDetails]);

  const navigateToFarmDetails = useCallback(() => {
    setFarmDetailsCurrentStep(0);
    setFarmDetailsFarmIndex(ffbFarmIndex);
    setTabIndex(1);
  }, [ffbFarmIndex]);

  const findFieldStatusForFarmerDetails = (data: any, farmID: any) => {
    let disabled = false;
    if (isCC) {
      return true;
    }
    if (data?.farmWiseFFBData?.length > 0) {
      const findFarm = data?.farmWiseFFBData?.find(
        (item: any) => item?.farmData?.id == farmID,
      );

      if (
        !disableTraceInputFields(role) &&
        findFarm &&
        findFarm?.farmFFBCompletionPercentage === 100
      ) {
        disabled = true;
      }
    }
    return disabled;
  };

  return (
    <View style={styles.flex_1}>
      <View style={styles.multipileFarmContainer}>
        <View style={styles.farmSelectionRow}>
          {formik?.values?.ffbDetails?.map((item, index) => {
            const isActive = index === ffbFarmIndex;
            return (
              <TouchableOpacity
                onPress={() => {
                  onSelectingFarm(index);
                }}
                key={index?.toString()}
                style={[
                  styles.farmTitleContainer,
                  !isActive && {borderBottomColor: COLORS.gray_17},
                ]}>
                <Text
                  style={[
                    FONTS.txtStyleFuturaMedium(
                      14,
                      isActive ? COLORS.primary : COLORS.gray_17,
                    ),
                  ]}>
                  Farm {index + 1}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
      <KeyboardAwareScrollView
        style={styles.container}
        contentContainerStyle={styles.bodyContentContainer}
        extraScrollHeight={0}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}>
        <InputField
          label="Farm ID"
          placeholder="Farm ID"
          placeholderTextColor={COLORS.gray_1}
          value={ffbValues?.farmID ?? ''}
          editable={false}
        />
        {ffbValues?.entries?.map((ffbDetails, index) => {
          const ffbProductionVolumeError =
            getNestedError<string>(ffbErrors, [
              'entries',
              index,
              'ffpProductionVolume',
            ]) ?? '';

          const ffbDeliveryDateError =
            getNestedError<string>(ffbErrors, [
              'entries',
              index,
              'ffpDeliveryDate',
            ]) ?? '';
          return (
            <View key={index?.toString()}>
              <InputField
                editable={
                  !findFieldStatusForFarmerDetails(
                    statusOfField?.ffbDetailsResponse,
                    formik?.values?.ffbDetails[ffbFarmIndex]?.farmIDFromBE,
                  )
                }
                label={`FFB Production Volume(mT) - ${index + 1}`}
                placeholder="FFB Production Volume(mT)"
                placeholderTextColor={COLORS.gray_1}
                value={ffbDetails?.ffpProductionVolume ?? ''}
                onChange={value =>
                  handleLaboursInputFields(index, 'ffpProductionVolume', value)
                }
                onFocus={() => {
                  handleLaboursInputFocus(index, 'ffpProductionVolume');
                }}
                onBlur={() => {
                  handleLaboursInputBlur(index, 'ffpProductionVolume');
                }}
              />
              <IntimationText
                message={
                  Array.isArray(ffbTouched?.entries) &&
                  ffbTouched?.entries[index]?.ffpProductionVolume &&
                  ffbProductionVolumeError
                    ? ffbProductionVolumeError
                    : ''
                }
                type={'error'}
              />

              <ActionField
                triggerRootPress={true}
                rightTouchDisable={findFieldStatusForFarmerDetails(
                  statusOfField?.ffbDetailsResponse,
                  formik?.values?.ffbDetails[ffbFarmIndex]?.farmIDFromBE,
                )}
                label="FFB delivery Date"
                value={
                  ffbDetails.ffpDeliveryDate
                    ? moment(ffbDetails.ffpDeliveryDate).format('DD/MM/YYYY')
                    : ''
                }
                placeholder="Select Date"
                rightIcon={<Calendar />}
                rightIconOnpress={() => {
                  setSelectedIndex(index);
                  setShowDatePicker(true);
                }}
              />
              <IntimationText
                message={
                  Array.isArray(ffbTouched?.entries) &&
                  ffbTouched?.entries[index]?.ffpDeliveryDate &&
                  ffbDeliveryDateError
                    ? ffbDeliveryDateError
                    : ''
                }
                type={'error'}
              />
            </View>
          );
        })}
        {!findFieldStatusForFarmerDetails(
          statusOfField?.ffbDetailsResponse,
          formik?.values?.ffbDetails[ffbFarmIndex]?.farmIDFromBE,
        ) && (
          <View style={styles.addBtnContainer}>
            <TouchableOpacity
              activeOpacity={0.5}
              style={styles.addBtn}
              onPress={() => addFFB()}>
              <Add />
              <Text style={FONTS.txtStyleFuturaMedium(14, COLORS.primary)}>
                Add FFB Details
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAwareScrollView>
      {isFarmIdModalVisible && (
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text
              style={[
                FONTS.txtStyleFuturaMedium(14, COLORS.black),
                {
                  marginVertical: '2%',
                  lineHeight: 20,
                },
              ]}>
              Please select a Collection Center to Generate Farm ID from Farm
              Details.
            </Text>
            <Button
              label="Navigate to Farm Details"
              buttonStyle={{marginTop: '10%'}}
              onPress={() => {
                navigateToFarmDetails();
              }}
            />
          </View>
        </View>
      )}
      <FileUploadModal
        isVisible={isUploadModalVisible}
        handleClose={() => {
          setIsUploadModalVisible(false);
          setUploadedFile(null);
        }}
        pickFile={pickFile}
        supportingFormat="Supported format: PDF"
        uploadedFile={uploadedFile}
        handleRemoveFile={() => setUploadedFile(null)}
        isFileUploading={isFileUploadLoading}
        handleFileUpload={handleFileUpload}
      />

      <DateTimePickerModal
        pickerStyleIOS={{
          alignSelf: 'center',
        }}
        isVisible={showDatePicker}
        mode="date"
        onConfirm={onChangeDate}
        onCancel={() => {
          setShowDatePicker(false);
        }}
        date={
          selectedIndex !== null &&
          ffbValues?.entries[selectedIndex]?.ffpDeliveryDate
            ? moment(ffbValues?.entries[selectedIndex].ffpDeliveryDate).toDate()
            : new Date()
        }
        display="inline"
      />
    </View>
  );
};

export default TVFFBDetails;
