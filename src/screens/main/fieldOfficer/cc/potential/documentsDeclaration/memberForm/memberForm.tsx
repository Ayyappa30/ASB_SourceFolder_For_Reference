import React, {useCallback, useRef, useState} from 'react';
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import BaseContainer from '../../../../../../../components/baseContainer';
import CrazyModal from '../../../../../../../components/crazyModal';
import {NavigationHeader} from '../../../../../../../components/header';

import Button from '../../../../../../../components/button';

import {useFocusEffect} from '@react-navigation/native';
import {useFormik} from 'formik';
import moment from 'moment';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {ActivityIndicator} from 'react-native-paper';
import SignatureCanvas from 'react-native-signature-canvas';
import * as Yup from 'yup';
import CheckBox from '../../../../../../../assets/svg/approvals/checkbox.svg';
import UnCheckBox from '../../../../../../../assets/svg/approvals/uncheckbox.svg';
import Calendar from '../../../../../../../assets/svg/event/calendar_1.svg';
import ActionField from '../../../../../../../components/actionField';
import InputField from '../../../../../../../components/inputField';
import IntimationText from '../../../../../../../components/intimationText';
import {showToast} from '../../../../../../../components/toastMessage';
import {useAppDispatch} from '../../../../../../../redux/hooks';
import {uploadFarmerAssessmentFormPostApi} from '../../../../../../../redux/slices/main/fieldOfficer/cc/potentialModuleSlice';
import {COLORS} from '../../../../../../../themes';
import {styles} from './styles';

const checklist = [
  'Saya bersetuju untuk menjadi ahli PERTANAGA dan sanggup mematuhi semua terma dan syarat-syarat serta perlembagaan pertubuhan ini dari semasa ke semasa seperti yang ditetapkan oleh Jawatankuasa Pengurusan.',
  'Saya merupakan warganegara Malaysia berumur 18 tahun ke atas dan menjalankan aktiviti pertanian yang sah.',
  'Saya bukan seorang yang muflis dan tidak pernah disabitkan dengan sebarang kesalahan jenayah.',
  'Saya sanggup menjelaskan yuran pendaftaran dan yuran tahunan seperti dinyatakan mengikut kategori keahlian.',
  'Saya faham bahawa permohonan ini tertakluk kepada kelulusan Jawatankuasa Pengurusan.',
  'Saya akan menyertai dan mengambil bahagian dalam aktiviti atau program yang dianjurkan oleh PERTANAGA.',
  'Keahlian saya akan terbatal sekiranya saya gagal mematuhi peraturan atau gagal menjelaskan yuran tahunan.',
  'Saya akan hadir dalam Mesyuarat Agung Tahunan (AGM) dan menyuarakan pandangan/idea yang membina.',
  'Saya akan mengemaskini maklumat sekiranya berlaku sebarang perubahan pada butiran peribadi kepada setiausaha pertubuhan.',
];

const validationSchema = Yup.object({
  fullName: Yup.string().required('Nama penuh diperlukan'),
  identificationNumber: Yup.string()
    .matches(/^\d+$/, 'No. K/P mestilah nombor sahaja')
    .min(6, 'No. K/P terlalu pendek')
    .required('No. K/P diperlukan'),
  address: Yup.string().required('Alamat diperlukan'),
  phoneNumber: Yup.string()
    .required('No. telefon diperlukan')
    .matches(
      /^01\d{8,9}$/,
      'Invalid Malaysian mobile number (must be 10 or 11 digits, e.g., 0123456789)',
    ),
  weighingCenterName: Yup.string().required('Nama pusat timbang diperlukan'),
  applyingAs: Yup.string().required('Sila pilih jenis permohonan'),
  categorySelections: Yup.array()
    .of(
      Yup.object({
        category: Yup.string().required('Kategori diperlukan'),
        isApplied: Yup.string().nullable().notRequired(),
        agreedToRegistrationFee: Yup.string().nullable().notRequired(),
        agreedToAnnualFee: Yup.string().nullable().notRequired(),
        registrationFee: Yup.string().required('Yuran daftar diperlukan'),
        annualFee: Yup.string().required('Yuran tahunan diperlukan'),
      }),
    )
    .min(1, 'Sekurang-kurangnya satu kategori diperlukan'),
  agreedRules: Yup.array()
    .of(Yup.number())
    .min(1, 'Sila baca dan bersetuju dengan peraturan permohonan'),
  applicantSignature: Yup.string().required('Tandatangan pemohon diperlukan'),
  applicantSignatureDate: Yup.date().required('Tarikh tandatangan diperlukan'),
  totalFeeReceived: Yup.string().required('Jumlah yuran diperlukan'),
  verifiedBy: Yup.string().required('Nama pengesah diperlukan'),
  verificationDate: Yup.date().required('Tarikh pengesahan diperlukan'),
  memberId: Yup.string().required('No ahli diperlukan'),
});

type CategorySelection = {
  category: string;
  isApplied: string;
  agreedToRegistrationFee: string;
  agreedToAnnualFee: string;
  registrationFee: string;
  annualFee: string;
};

type MembershipApplicationFormValues = {
  docTypesmallmembershipForm: string;
  fullName: string;
  identificationNumber: string;
  address: string;
  phoneNumber: string;
  weighingCenterName: string;
  applyingAs: string;
  categorySelections: CategorySelection[];
  agreedRules: number[];
  applicantSignature: string;
  applicantSignatureDate: string;
  totalFeeReceived: string;
  verifiedBy: string;
  verificationDate: string;
  memberId: string;
};
const CC_MemberForm: React.FC = ({navigation, route}: any) => {
  const dispatch = useAppDispatch();
  const id = route?.params?.id;
  const [isSignatureModalVisible, setIsSignatureModalVisible] = useState(false);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedKeyForDate, setSelectedKeyForDate] = useState<any>(null);
  const [hasSigned, setHasSigned] = useState(false);
  const documentDetails = route?.params?.documentDetails;
  const [isLoading, setIsLoading] = useState(false);

  const ref = useRef<any>(null);
  const formRef = useRef<any>(null);

  const handleClear = () => {
    ref.current?.clearSignature();
    setHasSigned(false);
    formRef.current?.setFieldValue('eSigned', '');
  };
  const formikInitialValues: MembershipApplicationFormValues = {
    docTypesmallmembershipForm: 'esign',
    fullName: '',
    identificationNumber: '',
    address: '',
    phoneNumber: '',
    weighingCenterName: '',
    applyingAs: '',
    categorySelections: [
      {
        category: 'Ahli Biasa Penternak Ikan Air Tawar',
        isApplied: '',
        registrationFee: 'RM10',
        agreedToRegistrationFee: '',
        annualFee: 'RM10',
        agreedToAnnualFee: '',
      },
      {
        category: 'Ahli Biasa Penanam Buah-buahan',
        isApplied: '',
        registrationFee: 'RM10',
        agreedToRegistrationFee: '',
        annualFee: 'RM10',
        agreedToAnnualFee: '',
      },
      {
        category: 'Ahli Biasa Penanam Sayur',
        isApplied: '',
        registrationFee: 'RM10',
        agreedToRegistrationFee: '',
        annualFee: 'RM10',
        agreedToAnnualFee: '',
      },
      {
        category: ' Ahli Biasa Penanam Tanaman',
        isApplied: '',
        registrationFee: 'RM10',
        agreedToRegistrationFee: '',
        annualFee: 'RM10',
        agreedToAnnualFee: '',
      },
      {
        category: 'Ahli Bersekutu',
        isApplied: '',
        registrationFee: 'RM10',
        agreedToRegistrationFee: '',
        annualFee: 'RM10',
        agreedToAnnualFee: '',
      },
    ],
    agreedRules: [],
    applicantSignature: '',
    applicantSignatureDate: '',
    totalFeeReceived: '',
    verifiedBy: '',
    verificationDate: '',
    memberId: '',
  };

  const formik = useFormik<MembershipApplicationFormValues>({
    initialValues: formikInitialValues,
    validationSchema,
    onSubmit: values => {
      handleSubmit(values);
      console.log('Submitted:', values);
    },
  });

  const updateCategorySelectionField = (
    index: number,
    key: keyof CategorySelection,
    value: string,
  ) => {
    const updated = [...formik.values.categorySelections];
    updated[index] = {
      ...updated[index],
      [key]: value,
    };
    formik.setFieldValue('categorySelections', updated);
  };

  const onChangeDate = useCallback(
    (selectedDate: Date | undefined) => {
      const formattedDate = moment(selectedDate).format('YYYY-MM-DD');

      if (selectedDate) {
        formik.setFieldValue(selectedKeyForDate, formattedDate);
      }
      setShowDatePicker(false);
    },
    [formik, showDatePicker, selectedKeyForDate],
  );
  const handleSignature = useCallback(
    (sig: string) => {
      setHasSigned(true);
      setIsSignatureModalVisible(false);
      formik?.setFieldValue('mfEsignature', sig);
    },
    [formik],
  );
  const handleSubmit = useCallback(
    (values: MembershipApplicationFormValues) => {
      if (!values?.mfEsignature && !values?.esignature) {
        showToast('error', 'Please add E-Sign', '');
        return;
      }
      setIsLoading(true);
      dispatch(
        uploadFarmerAssessmentFormPostApi({
          data: values,
          id: id,
          async callBack(response: any) {
            console.log('response', response);
            setIsLoading(false);

            showToast('success', 'Membership Form updated successfully', '');
            navigation.goBack();
          },
          async errCallBack(response: any) {
            setIsLoading(false);

            showToast('error', response, '');
          },
        }),
      );
    },
    [id],
  );
  useFocusEffect(
    useCallback(() => {
      if (documentDetails?.docType === 'esign') {
        formik?.setValues({
          ...documentDetails,
          docTypesmallmembershipForm: 'esign',
        });
      }
    }, [documentDetails]),
  );

  const isFieldDisabled = route?.params?.isFieldDisabled;

  return (
    <BaseContainer
      headerChild={
        <NavigationHeader title={'Membership Form'} navigation={navigation} />
      }
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      bodyChildren={
        <View
          style={{
            flex: 1,
          }}>
          {isLoading && (
            <View style={styles.loader}>
              <ActivityIndicator size={'large'} color={COLORS.primary} />
            </View>
          )}
          <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.heading}>BUDIRAN BERIBADI</Text>
            <InputField
              editable={!isFieldDisabled}
              isRequired
              label="NAMA PENUH"
              placeholder="Enter"
              value={formik?.values.fullName ?? ''}
              placeholderTextColor={COLORS.gray_1}
              onChange={text => {
                formik.setFieldValue('fullName', text);
              }}
              onFocus={() => {
                formik.setFieldTouched('fullName', true);
              }}
              onBlur={() => {
                formik.handleBlur('fullName');
              }}
              error={
                formik?.touched?.fullName && formik?.errors?.fullName
                  ? formik?.errors?.fullName
                  : undefined
              }
            />
            <InputField
              editable={!isFieldDisabled}
              isRequired
              label="NO. K/P"
              placeholder="Enter IC Number"
              value={formik?.values?.identificationNumber ?? ''}
              placeholderTextColor={COLORS.gray_1}
              onChange={text => {
                formik.setFieldValue('identificationNumber', text);
              }}
              onFocus={() => {
                formik.setFieldTouched('identificationNumber', true);
              }}
              onBlur={() => {
                formik.handleBlur('identificationNumber');
              }}
              error={
                formik?.touched?.identificationNumber &&
                formik?.errors?.identificationNumber
                  ? formik?.errors?.identificationNumber
                  : undefined
              }
            />
            <InputField
              editable={!isFieldDisabled}
              isRequired
              label="ALAMAT"
              placeholder="Enter address"
              value={formik?.values?.address ?? ''}
              placeholderTextColor={COLORS.gray_1}
              onChange={text => {
                formik.setFieldValue('address', text);
              }}
              onFocus={() => {
                formik.setFieldTouched('address', true);
              }}
              onBlur={() => {
                formik.handleBlur('address');
              }}
              error={
                formik?.touched?.address && formik?.errors?.address
                  ? formik?.errors?.address
                  : undefined
              }
            />
            <InputField
              editable={!isFieldDisabled}
              isRequired
              label="NO. TELEFON"
              placeholder="Enter"
              maxLength={11}
              value={formik?.values?.phoneNumber ?? ''}
              placeholderTextColor={COLORS.gray_1}
              onChange={text => {
                formik.setFieldValue('phoneNumber', text);
              }}
              onFocus={() => {
                formik.setFieldTouched('phoneNumber', true);
              }}
              onBlur={() => {
                formik.handleBlur('phoneNumber');
              }}
              error={
                formik?.touched?.phoneNumber && formik?.errors?.phoneNumber
                  ? formik?.errors?.phoneNumber
                  : undefined
              }
            />
            <InputField
              editable={!isFieldDisabled}
              isRequired
              label="NAMA PUSAT TIMBANG 1)"
              placeholder="Enter"
              value={formik?.values?.weighingCenterName ?? ''}
              placeholderTextColor={COLORS.gray_1}
              onChange={text => {
                formik.setFieldValue('weighingCenterName', text);
              }}
              onFocus={() => {
                formik.setFieldTouched('weighingCenterName', true);
              }}
              onBlur={() => {
                formik.handleBlur('weighingCenterName');
              }}
              error={
                formik?.touched?.weighingCenterName &&
                formik?.errors?.weighingCenterName
                  ? formik?.errors?.weighingCenterName
                  : undefined
              }
            />
            <InputField
              editable={!isFieldDisabled}
              isRequired
              label="Saya memohon menjadi"
              placeholder="Enter"
              value={formik?.values?.applyingAs ?? ''}
              placeholderTextColor={COLORS.gray_1}
              onChange={text => {
                formik.setFieldValue('applyingAs', text);
              }}
              onFocus={() => {
                formik.setFieldTouched('applyingAs', true);
              }}
              onBlur={() => {
                formik.handleBlur('applyingAs');
              }}
              error={
                formik?.touched?.applyingAs && formik?.errors?.applyingAs
                  ? formik?.errors?.applyingAs
                  : undefined
              }
            />
            <ScrollView horizontal>
              <View style={styles.table}>
                {/* table header */}
                <View
                  style={{
                    backgroundColor: '#4D858D33',
                    height: 40,
                    alignItems: 'center',
                    flexDirection: 'row',
                  }}>
                  <Text style={styles.tableHeaderText}>S.No</Text>
                  <Text style={[styles.tableHeaderText, {width: 200}]}>
                    Kategori Ali
                  </Text>
                  <Text style={[styles.tableHeaderText, {width: 120}]}>
                    Sila tanda
                  </Text>
                  <Text style={[styles.tableHeaderText, {width: 100}]}>
                    Yuran Daftar
                  </Text>
                  <Text style={[styles.tableHeaderText, {width: 120}]}>
                    Sila tanda
                  </Text>
                  <Text style={[styles.tableHeaderText, {width: 100}]}>
                    Yuran Tahun
                  </Text>
                  <Text style={[styles.tableHeaderText, {width: 120}]}>
                    Sila tanda
                  </Text>
                </View>
                {/* table body */}
                {formik?.values?.categorySelections?.map((item, index) => {
                  return (
                    <View
                      key={index?.toString()}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        minHeight: 40,
                      }}>
                      <View
                        style={{
                          width: 50,
                          alignItems: 'center',
                        }}>
                        <Text style={[styles.tableBodyText]}>{`${
                          index + 1
                        }`}</Text>
                      </View>
                      <View
                        style={{
                          width: 200,
                          alignItems: 'flex-start',
                        }}>
                        <Text style={[styles.tableBodyText]}>
                          {item.category}
                        </Text>
                      </View>
                      <View style={styles.tableInputField}>
                        <TextInput
                          editable={!isFieldDisabled}
                          style={styles.tableInputFieldstyle}
                          placeholder="Enter Values"
                          placeholderTextColor="#666"
                          value={item?.isApplied ?? ''}
                          onChangeText={text => {
                            updateCategorySelectionField(
                              index,
                              'isApplied',
                              text,
                            );
                          }}
                        />
                      </View>
                      <View
                        style={{
                          width: 100,
                          alignItems: 'center',
                        }}>
                        <Text style={[styles.tableBodyText]}>{'RM10'}</Text>
                      </View>
                      <View style={styles.tableInputField}>
                        <TextInput
                          editable={!isFieldDisabled}
                          style={styles.tableInputFieldstyle}
                          placeholder="Enter Values"
                          placeholderTextColor="#666"
                          value={item?.agreedToRegistrationFee ?? ''}
                          onChangeText={text => {
                            updateCategorySelectionField(
                              index,
                              'agreedToRegistrationFee',
                              text,
                            );
                          }}
                        />
                      </View>
                      <View
                        style={{
                          width: 100,
                          alignItems: 'center',
                        }}>
                        <Text style={[styles.tableBodyText]}>{'RM10'}</Text>
                      </View>
                      <View style={styles.tableInputField}>
                        <TextInput
                          editable={!isFieldDisabled}
                          style={styles.tableInputFieldstyle}
                          placeholder="Enter Values"
                          placeholderTextColor="#666"
                          value={item?.agreedToAnnualFee ?? ''}
                          onChangeText={text => {
                            updateCategorySelectionField(
                              index,
                              'agreedToAnnualFee',
                              text,
                            );
                          }}
                        />
                      </View>
                    </View>
                  );
                })}
              </View>
            </ScrollView>
            <View style={styles.BSECcontainer}>
              <Text style={styles.heading}>B) PERATUAN PERMOHONAN</Text>
              {checklist?.map((item, index) => {
                const isChecked = formik.values.agreedRules.includes(index);
                const toggleCheck = (id: number) => {
                  const currentRules = formik.values.agreedRules;
                  const updatedRules = isChecked
                    ? currentRules.filter(i => i !== id)
                    : [...currentRules, id];
                  formik.setFieldValue('agreedRules', updatedRules);
                };
                return (
                  <TouchableOpacity
                    disabled={isFieldDisabled}
                    key={index?.toString()}
                    style={styles.row}
                    onPress={() => {
                      toggleCheck(index);
                    }}>
                    <View style={styles.itemContainerRow}>
                      <View style={{marginRight: 10}}>
                        {isChecked ? (
                          <CheckBox width={24} height={20} />
                        ) : (
                          <UnCheckBox width={24} height={20} />
                        )}
                      </View>
                      <Text style={styles.text}>{`${index + 1}. ${item}`}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
            <Text style={styles.heading}>B) PENGESAHAN DIRI</Text>
            <InputField
              editable={!isFieldDisabled}
              isRequired
              label="TANDATANGAN PEMOHON"
              placeholder="Enter Signature"
              value={formik?.values?.applicantSignature ?? ''}
              placeholderTextColor={COLORS.gray_1}
              onChange={text => {
                formik.setFieldValue('applicantSignature', text);
              }}
              onFocus={() => {
                formik.setFieldTouched('applicantSignature', true);
              }}
              onBlur={() => {
                formik.handleBlur('applicantSignature');
              }}
              error={
                formik?.touched?.applicantSignature &&
                formik?.errors?.applicantSignature
                  ? formik?.errors?.applicantSignature
                  : undefined
              }
            />
            <ActionField
              disable={isFieldDisabled}
              rightTouchDisable={isFieldDisabled}
              label="Tarikh"
              isRequired
              value={
                formik?.values?.applicantSignatureDate
                  ? new Date(
                      formik?.values?.applicantSignatureDate ?? '',
                    ).toLocaleDateString()
                  : ''
              }
              placeholder="Enter Tarikh"
              rightIcon={<Calendar />}
              rightIconOnpress={() => {
                formik.setFieldTouched('applicantSignatureDate', true);
                setSelectedKeyForDate('applicantSignatureDate');
                setShowDatePicker(true);
              }}
            />
            <IntimationText
              message={
                formik?.touched?.applicantSignatureDate &&
                formik?.errors?.applicantSignatureDate
                  ? formik?.errors?.applicantSignatureDate
                  : ''
              }
              type={'error'}
            />

            <Text style={styles.heading}>KEGUNAAN PEJABAT</Text>
            <InputField
              editable={!isFieldDisabled}
              label="JUMLAH YURAN BAYARAN DITERIMA"
              placeholder="Enter"
              value={formik?.values?.totalFeeReceived ?? ''}
              placeholderTextColor={COLORS.gray_1}
              onChange={text => {
                formik.setFieldValue('totalFeeReceived', text);
              }}
              onFocus={() => {
                formik.setFieldTouched('totalFeeReceived', true);
              }}
              onBlur={() => {
                formik.handleBlur('totalFeeReceived');
              }}
              error={
                formik?.touched?.totalFeeReceived &&
                formik?.errors?.totalFeeReceived
                  ? formik?.errors?.totalFeeReceived
                  : undefined
              }
            />
            <ActionField
              disable={isFieldDisabled}
              rightTouchDisable={isFieldDisabled}
              label="TARIKH PEMOHON DISAHKAN"
              value={
                formik?.values?.verificationDate
                  ? new Date(
                      formik?.values?.verificationDate ?? '',
                    ).toLocaleDateString()
                  : ''
              }
              placeholder="Select Approval Date"
              rightIcon={<Calendar />}
              rightIconOnpress={() => {
                formik.setFieldTouched('verificationDate', true);
                setSelectedKeyForDate('verificationDate');
                setShowDatePicker(true);
              }}
            />
            <IntimationText
              message={
                formik?.touched?.verificationDate &&
                formik?.errors?.verificationDate
                  ? formik?.errors?.verificationDate
                  : ''
              }
              type={'error'}
            />
            <InputField
              editable={!isFieldDisabled}
              label="DISAHKAN OLEH"
              placeholder="Enter Approved By"
              value={formik?.values?.verifiedBy ?? ''}
              placeholderTextColor={COLORS.gray_1}
              onChange={text => {
                formik.setFieldValue('verifiedBy', text);
              }}
              onFocus={() => {
                formik.setFieldTouched('verifiedBy', true);
              }}
              onBlur={() => {
                formik.handleBlur('verifiedBy');
              }}
              error={
                formik?.touched?.verifiedBy && formik?.errors?.verifiedBy
                  ? formik?.errors?.verifiedBy
                  : undefined
              }
            />
            <InputField
              editable={!isFieldDisabled}
              label="NO AHLI"
              placeholder="Enter Member Number"
              value={formik?.values?.memberId ?? ''}
              placeholderTextColor={COLORS.gray_1}
              onChange={text => {
                formik.setFieldValue('memberId', text);
              }}
              onFocus={() => {
                formik.setFieldTouched('memberId', true);
              }}
              onBlur={() => {
                formik.handleBlur('memberId');
              }}
              error={
                formik?.touched?.memberId && formik?.errors?.memberId
                  ? formik?.errors?.memberId
                  : undefined
              }
            />
            {(formik?.values?.mfEsignature || formik?.values?.esignature) && (
              <Image
                source={{
                  uri:
                    formik?.values?.mfEsignature || formik?.values?.esignature,
                }}
                style={{
                  height: 200,
                  width: '100%',
                }}
              />
            )}
            {!isFieldDisabled && (
              <View style={styles.buttonContainer}>
                <Button
                  label="Submit"
                  type="outlined"
                  buttonStyle={styles.buttonContainer_1}
                  onPress={() => {
                    console.log('Submit pressed');

                    formik.handleSubmit();
                  }}
                />

                <Button
                  label="Sign"
                  buttonStyle={styles.buttonContainer_1}
                  onPress={() => setIsSignatureModalVisible(true)}
                />
              </View>
            )}
          </ScrollView>
          <CrazyModal isVisible={isSignatureModalVisible}>
            <View style={{alignItems: 'flex-end'}}>
              <TouchableOpacity
                onPress={() => setIsSignatureModalVisible(false)}
                hitSlop={15}>
                <Text style={{fontSize: 18}}>✕</Text>
              </TouchableOpacity>
            </View>
            <Text style={{fontSize: 18, fontWeight: 'bold', marginBottom: 10}}>
              Draw your signature here
            </Text>
            <View style={{height: 300, borderWidth: 1, borderColor: '#ccc'}}>
              <SignatureCanvas
                ref={ref}
                onOK={handleSignature}
                webStyle={`
                        .m-signature-pad { border-radius: 10px; background-color: #fff; }
                        .m-signature-pad--body { background-color: white; }
                        .m-signature-pad--footer { display: none; }
                      `}
              />
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 20,
              }}>
              <Button
                label="Clear"
                type="outlined"
                buttonStyle={{flex: 1, marginRight: 10}}
                onPress={handleClear}
              />
              <Button
                label="Verify"
                buttonStyle={{flex: 1}}
                onPress={() => ref.current?.readSignature()}
              />
            </View>
          </CrazyModal>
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
              selectedKeyForDate !== null && formik.values?.[selectedKeyForDate]
                ? moment(formik.values?.[selectedKeyForDate]).toDate()
                : new Date()
            }
            display="inline"
          />
        </View>
      }
    />
  );
};

export default CC_MemberForm;
