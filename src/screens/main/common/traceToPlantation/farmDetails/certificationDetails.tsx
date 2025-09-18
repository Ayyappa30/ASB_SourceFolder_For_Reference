// core
import moment from 'moment';
import React, {useCallback, useState} from 'react';
import {Text, View} from 'react-native';

// styles and themes
import {COLORS} from '../../../../../themes';
import {styles} from './styles';

// types
import {FarmDetailsType, FormType} from '../types';

// utility

// svg icons
import Calendar from '../../../../../assets/svg/event/calendar_1.svg';

// custom components
import {FormikErrors, FormikProps} from 'formik';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {scale} from 'react-native-size-matters';
import ActionField from '../../../../../components/actionField';
import InputField from '../../../../../components/inputField';
import IntimationText from '../../../../../components/intimationText';
import RadioButton from '../../../../../components/radioButton';
import {useAppSelector} from '../../../../../redux/hooks';
import {disableTraceInputFields, isObject} from '../../../../../utility/common';

interface CertificationDetailsProps {
  farmDetailsFarmIndex: number;
  formik: FormikProps<FormType>;
  statusOfField: any;
  isCC?: boolean;
}

const CertificationDetails: React.FC<CertificationDetailsProps> = ({
  farmDetailsFarmIndex,
  formik,
  statusOfField,
  isCC = false,
}) => {
  const role = useAppSelector(state => state?.common?.role);

  const Options = [
    {id: 'yes', label: 'Yes'},
    {id: 'no', label: 'No'},
  ];

  // state
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDateType, setSelectedDateType] = useState<
    'mpobExpiryDate' | 'mspoExpiryDate' | 'rspoExpiryDate' | null
  >(null);

  const onChangeDate = useCallback(
    (selectedDate: Date | undefined) => {
      const formattedDate = moment(selectedDate).format('YYYY-MM-DD');

      if (selectedDate && selectedDateType) {
        formik.setFieldValue(
          `farmDetails[${farmDetailsFarmIndex}].certificationDetails[${selectedDateType}]`,
          formattedDate,
        );
      }
      setShowDatePicker(false);
    },
    [farmDetailsFarmIndex, selectedDateType, showDatePicker],
  );

  const onUpdateInputFields = useCallback(
    (index: number, key: string, value: string | number) => {
      formik.setFieldValue(
        `farmDetails[${farmDetailsFarmIndex}].certificationDetails[${key}]`,
        value,
      );
    },
    [farmDetailsFarmIndex],
  );

  const handleOnFocus = useCallback(
    (key: string) => {
      formik.setFieldTouched(
        `farmDetails[${farmDetailsFarmIndex}].certificationDetails[${key}]`,
        true,
      );
    },
    [farmDetailsFarmIndex],
  );

  const handleBlur = useCallback(
    (key: string) => {
      formik.handleBlur(
        `farmDetails[${farmDetailsFarmIndex}].certificationDetails[${key}]`,
      );
    },
    [farmDetailsFarmIndex],
  );

  // formik Values
  const farmDetailsValues = Array.isArray(formik.values.farmDetails)
    ? formik?.values?.farmDetails[farmDetailsFarmIndex]
    : undefined;

  const certificationValues = farmDetailsValues?.certificationDetails;

  // formik touched
  const farmDetailsTouched = Array.isArray(formik.touched.farmDetails)
    ? formik?.touched?.farmDetails[farmDetailsFarmIndex]
    : undefined;

  const touchedCertification = farmDetailsTouched?.certificationDetails;

  // formikErrors
  const farmDetailsErrors = Array.isArray(formik.errors.farmDetails)
    ? formik?.errors?.farmDetails[farmDetailsFarmIndex]
    : undefined;

  const certificationErrors =
    isObject<FormikErrors<FarmDetailsType>>(farmDetailsErrors) &&
    'certificationDetails' in farmDetailsErrors
      ? farmDetailsErrors?.certificationDetails
      : undefined;

  const findFieldStatusForFarmerDetails = (data: any, farmID: any) => {
    let disabled = false;
    if (isCC) {
      return true;
    }
    if (data?.farmData?.length > 0) {
      const findFarm = data?.farmData?.find(
        (item: any) => item?.farmData?.id == farmID,
      );
      if (
        !disableTraceInputFields(role) &&
        findFarm &&
        findFarm?.farmCertificationCompletionPercentage === 100
      ) {
        disabled = true;
      }
    }

    return disabled;
  };

  return (
    <View style={styles.flex_1}>
      <Text style={styles.formTitle}>Certification Details</Text>
      <View
        style={{
          gap: scale(8),
        }}>
        <Text style={styles.labelStyle}>MPOB License Status</Text>
        <RadioButton
          isDisabled={findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )}
          data={Options}
          value={certificationValues?.mpobLicenseStatus ?? ''}
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
          }}
          containerStyle={styles.space}
          onChangeValue={(item: any) => {
            handleOnFocus('mpobLicenseStatus');
            onUpdateInputFields(
              farmDetailsFarmIndex,
              'mpobLicenseStatus',
              item?.id,
            );
          }}
        />
      </View>
      <IntimationText
        message={
          touchedCertification?.mpobLicenseStatus &&
          certificationErrors?.mpobLicenseStatus
            ? certificationErrors?.mpobLicenseStatus
            : ''
        }
        type={'error'}
      />

      {certificationValues?.mpobLicenseStatus == 'yes' && (
        <>
          <InputField
            editable={
              !findFieldStatusForFarmerDetails(
                statusOfField?.farmDetails,
                formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
              )
            }
            isRequired
            label="MPOB Registered Name"
            placeholder="MPOB Registered Name"
            placeholderTextColor={COLORS.gray_1}
            value={certificationValues?.mpobRegisteredName ?? ''}
            onFocus={() => {
              handleOnFocus('mpobRegisteredName');
            }}
            onBlur={() => {
              handleBlur('mpobRegisteredName');
            }}
            onChange={value => {
              onUpdateInputFields(
                farmDetailsFarmIndex,
                'mpobRegisteredName',
                value,
              );
            }}
          />
          <IntimationText
            message={
              touchedCertification?.mpobRegisteredName &&
              certificationErrors?.mpobRegisteredName
                ? certificationErrors?.mpobRegisteredName
                : ''
            }
            type={'error'}
          />
          <InputField
            keyboardType="number-pad"
            editable={
              !findFieldStatusForFarmerDetails(
                statusOfField?.farmDetails,
                formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
              )
            }
            isRequired
            label="MPOB License Number"
            placeholder="MPOB License Number"
            placeholderTextColor={COLORS.gray_1}
            value={certificationValues?.mpobLicenseNumber?.toString() ?? ''}
            onFocus={() => {
              handleOnFocus('mpobLicenseNumber');
            }}
            onBlur={() => {
              handleBlur('mpobLicenseNumber');
            }}
            onChange={value => {
              onUpdateInputFields(
                farmDetailsFarmIndex,
                'mpobLicenseNumber',
                Number(value),
              );
            }}
          />
          <IntimationText
            message={
              touchedCertification?.mpobLicenseNumber &&
              certificationErrors?.mpobLicenseNumber
                ? certificationErrors?.mpobLicenseNumber
                : ''
            }
            type={'error'}
          />

          <ActionField
            rightTouchDisable={findFieldStatusForFarmerDetails(
              statusOfField?.farmDetails,
              formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
            )}
            isRequired
            label="MPOB License Expiry Date"
            value={
              certificationValues?.mpobExpiryDate ?? ''
                ? new Date(
                    certificationValues?.mpobExpiryDate ?? '',
                  ).toLocaleDateString()
                : ''
            }
            placeholder="Select Date"
            rightIcon={<Calendar />}
            rightIconOnpress={() => {
              setSelectedDateType('mpobExpiryDate');
              setShowDatePicker(true);
            }}
          />
          <IntimationText
            message={
              touchedCertification?.mpobExpiryDate &&
              certificationErrors?.mpobExpiryDate
                ? certificationErrors?.mpobExpiryDate
                : ''
            }
            type={'error'}
          />
        </>
      )}

      <View>
        <Text style={styles.labelStyle}>MSPO Certification Status</Text>
        <RadioButton
          isDisabled={findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )}
          data={Options}
          style={styles.radioBtn}
          value={certificationValues?.mspoCertificationStatus ?? ''}
          containerStyle={styles.space}
          onChangeValue={(item: any) => {
            handleOnFocus('mspoCertificationStatus');
            onUpdateInputFields(
              farmDetailsFarmIndex,
              'mspoCertificationStatus',
              item?.id,
            );
          }}
        />
      </View>
      <IntimationText
        message={
          touchedCertification?.mspoCertificationStatus &&
          certificationErrors?.mspoCertificationStatus
            ? certificationErrors?.mspoCertificationStatus
            : ''
        }
        type={'error'}
      />

      {certificationValues?.mspoCertificationStatus == 'yes' && (
        <>
          <InputField
            editable={
              !findFieldStatusForFarmerDetails(
                statusOfField?.farmDetails,
                formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
              )
            }
            isRequired
            label="MSPO Spoc Area"
            placeholder="MSPO Spoc Area"
            placeholderTextColor={COLORS.gray_1}
            value={certificationValues?.mspoRegisteredName ?? ''}
            onFocus={() => {
              handleOnFocus('mspoRegisteredName');
            }}
            onBlur={() => {
              handleBlur('mspoRegisteredName');
            }}
            onChange={value => {
              onUpdateInputFields(
                farmDetailsFarmIndex,
                'mspoRegisteredName',
                value,
              );
            }}
          />
          <IntimationText
            message={
              touchedCertification?.mspoRegisteredName &&
              certificationErrors?.mspoRegisteredName
                ? certificationErrors?.mspoRegisteredName
                : ''
            }
            type={'error'}
          />

          <InputField
            // keyboardType="number-pad"
            editable={
              !findFieldStatusForFarmerDetails(
                statusOfField?.farmDetails,
                formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
              )
            }
            isRequired
            label="MSPO Certification Number"
            placeholder="MSPO Certification Number"
            placeholderTextColor={COLORS.gray_1}
            value={
              certificationValues?.mspoCertificationNumber?.toString() ?? ''
            }
            onFocus={() => {
              handleOnFocus('mspoCertificationNumber');
            }}
            onBlur={() => {
              handleBlur('mspoCertificationNumber');
            }}
            onChange={value => {
              onUpdateInputFields(
                farmDetailsFarmIndex,
                'mspoCertificationNumber',
                value?.toString(),
              );
            }}
          />
          <IntimationText
            message={
              touchedCertification?.mspoCertificationNumber &&
              certificationErrors?.mspoCertificationNumber
                ? certificationErrors?.mspoCertificationNumber
                : ''
            }
            type={'error'}
          />

          <ActionField
            rightTouchDisable={findFieldStatusForFarmerDetails(
              statusOfField?.farmDetails,
              formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
            )}
            isRequired
            label="MSPO Certification Expiry Date"
            value={
              certificationValues?.mspoExpiryDate ?? ''
                ? new Date(
                    certificationValues?.mspoExpiryDate ?? '',
                  ).toLocaleDateString()
                : ''
            }
            placeholder="Select Date"
            rightIcon={<Calendar />}
            rightIconOnpress={() => {
              setSelectedDateType('mspoExpiryDate');
              setShowDatePicker(true);
            }}
          />
          <IntimationText
            message={
              touchedCertification?.mspoExpiryDate &&
              certificationErrors?.mspoExpiryDate
                ? certificationErrors?.mspoExpiryDate
                : ''
            }
            type={'error'}
          />
        </>
      )}

      <View>
        <Text style={styles.labelStyle}>RSPO Certification Status</Text>
        <RadioButton
          isDisabled={findFieldStatusForFarmerDetails(
            statusOfField?.farmDetails,
            formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
          )}
          data={Options}
          style={styles.radioBtn}
          value={certificationValues?.rspoCertificationStatus ?? ''}
          containerStyle={styles.space}
          onChangeValue={(item: any) => {
            handleOnFocus('rspoCertificationStatus');
            onUpdateInputFields(
              farmDetailsFarmIndex,
              'rspoCertificationStatus',
              item?.id,
            );
          }}
        />
      </View>
      <IntimationText
        message={
          touchedCertification?.rspoCertificationStatus &&
          certificationErrors?.rspoCertificationStatus
            ? certificationErrors?.rspoCertificationStatus
            : ''
        }
        type={'error'}
      />

      {certificationValues?.rspoCertificationStatus == 'yes' && (
        <>
          <InputField
            editable={
              !findFieldStatusForFarmerDetails(
                statusOfField?.farmDetails,
                formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
              )
            }
            isRequired
            label="RSPO Registered Name"
            placeholder="RSPO Registered Name"
            placeholderTextColor={COLORS.gray_1}
            value={certificationValues?.rspoRegisteredName ?? ''}
            onFocus={() => {
              handleOnFocus('rspoRegisteredName');
            }}
            onBlur={() => {
              handleBlur('rspoRegisteredName');
            }}
            onChange={value => {
              onUpdateInputFields(
                farmDetailsFarmIndex,
                'rspoRegisteredName',
                value,
              );
            }}
          />
          <IntimationText
            message={
              touchedCertification?.rspoRegisteredName &&
              certificationErrors?.rspoRegisteredName
                ? certificationErrors?.rspoRegisteredName
                : ''
            }
            type={'error'}
          />

          <InputField
            keyboardType="number-pad"
            editable={
              !findFieldStatusForFarmerDetails(
                statusOfField?.farmDetails,
                formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
              )
            }
            isRequired
            label="RSPO Certification Number"
            placeholder="RSPO Certification Number"
            placeholderTextColor={COLORS.gray_1}
            value={certificationValues?.rspoLicenseNumber?.toString() ?? ''}
            onFocus={() => {
              handleOnFocus('rspoLicenseNumber');
            }}
            onBlur={() => {
              handleBlur('rspoLicenseNumber');
            }}
            onChange={value => {
              onUpdateInputFields(
                farmDetailsFarmIndex,
                'rspoLicenseNumber',
                Number(value),
              );
            }}
          />
          <IntimationText
            message={
              touchedCertification?.rspoLicenseNumber &&
              certificationErrors?.rspoLicenseNumber
                ? certificationErrors?.rspoLicenseNumber
                : ''
            }
            type={'error'}
          />

          <ActionField
            rightTouchDisable={findFieldStatusForFarmerDetails(
              statusOfField?.farmDetails,
              formik?.values?.farmDetails[farmDetailsFarmIndex]?.farmIDFromBE,
            )}
            isRequired
            label="RSPO Certification Expiry Date"
            value={
              certificationValues?.rspoExpiryDate ?? ''
                ? new Date(
                    certificationValues?.rspoExpiryDate ?? '',
                  ).toLocaleDateString()
                : ''
            }
            placeholder="Select Date"
            rightIcon={<Calendar />}
            rightIconOnpress={() => {
              setSelectedDateType('rspoExpiryDate');
              setShowDatePicker(true);
            }}
          />
          <IntimationText
            message={
              touchedCertification?.rspoExpiryDate &&
              certificationErrors?.rspoExpiryDate
                ? certificationErrors?.rspoExpiryDate
                : ''
            }
            type={'error'}
          />
        </>
      )}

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
          selectedDateType !== null && certificationValues?.[selectedDateType]
            ? moment(certificationValues?.[selectedDateType]).toDate()
            : new Date()
        }
        display="inline"
      />
    </View>
  );
};

export default CertificationDetails;
