import React, {useCallback, useRef, useState} from 'react';
import {Image, ScrollView, Text, TouchableOpacity, View} from 'react-native';

import BaseContainer from '../../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../../components/header';
import {COLORS} from '../../../../../../../themes';

import Button from '../../../../../../../components/button';

import {useFocusEffect} from '@react-navigation/native';
import {useFormik} from 'formik';
import moment from 'moment';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {ActivityIndicator} from 'react-native-paper';
import SignatureCanvas from 'react-native-signature-canvas';
import * as Yup from 'yup';
import Calendar from '../../../../../../../assets/svg/event/calendar_1.svg';
import ActionField from '../../../../../../../components/actionField';
import CrazyModal from '../../../../../../../components/crazyModal';
import InputField from '../../../../../../../components/inputField';
import IntimationText from '../../../../../../../components/intimationText';
import {showToast} from '../../../../../../../components/toastMessage';
import {useAppDispatch} from '../../../../../../../redux/hooks';
import {uploadFarmerAssessmentFormPostApi} from '../../../../../../../redux/slices/main/fieldOfficer/cc/potentialModuleSlice';
import {styles} from './styles';

type ParticipatoryAgreementFormValues = {
  docTypesmallparticipatoryAgreement: string;
  companyName: string;
  ownerRepresentativeName: string;
  icNumber: string;
  address: string;
  phoneNumber: string;
  signature: string;
  date: string;
  name: string;
};

const validationSchema = Yup.object({
  docTypesmallparticipatoryAgreement: Yup.string().required('Required'),
  companyName: Yup.string().required('Company name is required'),
  ownerRepresentativeName: Yup.string().required(
    'Owner/Representative name is required',
  ),
  icNumber: Yup.string()
    .matches(/^\d+$/, 'IC Number must be numeric')
    .min(6, 'IC Number too short')
    .required('IC Number is required'),
  address: Yup.string().required('Address is required'),
  phoneNumber: Yup.string()
    .required('Phone number is required')
    .matches(
      /^01\d{8,9}$/,
      'Invalid Malaysian mobile number (must be 10 or 11 digits, e.g., 0123456789)',
    ),
  signature: Yup.string().required('Signature is required'),
  date: Yup.date().required('Date is required'),
  name: Yup.string().required('Name is required'),
});

const CC_ParticipatoryForm: React.FC = ({navigation, route}: any) => {
  const id = route.params?.id;
  const dispatch = useAppDispatch();
  const [isSignatureModalVisible, setIsSignatureModalVisible] = useState(false);
  const [hasSigned, setHasSigned] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedKeyForDate, setSelectedKeyForDate] = useState<any>(null);
  const ref = useRef<any>(null);
  const formRef = useRef<any>(null);
  const documentDetails = route?.params?.documentDetails;
  const [isLoading, setIsLoading] = useState(false);
  const formikInitialValues: ParticipatoryAgreementFormValues = {
    docTypesmallparticipatoryAgreement: 'esign',
    companyName: '',
    ownerRepresentativeName: '',
    icNumber: '',
    address: '',
    phoneNumber: '',
    signature: '',
    date: '',
    name: '',
  };

  const handleSubmit = useCallback(
    (values: ParticipatoryAgreementFormValues) => {
      if (!values?.paEsignature && !values?.esignature) {
        showToast('error', 'Please add E-Sign', '');
        return;
      }
      setIsLoading(true);
      dispatch(
        uploadFarmerAssessmentFormPostApi({
          data: values,
          id: id,
          async callBack(response: any) {
            setIsLoading(false);
            showToast('success', 'Participatory Agreement', '');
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
  console.log('formik,formik', formik?.values);

  const formik = useFormik<ParticipatoryAgreementFormValues>({
    initialValues: formikInitialValues,
    validationSchema,
    onSubmit: values => {
      handleSubmit(values);
      console.log('Submitted values:', values);
    },
  });

  const handleSignature = useCallback(
    (sig: string) => {
      setHasSigned(true);
      setIsSignatureModalVisible(false);
      formik?.setFieldValue('paEsignature', sig);
    },
    [formik],
  );

  const handleClear = () => {
    ref.current?.clearSignature();
    setHasSigned(false);
    formRef.current?.setFieldValue('signature', '');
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

  useFocusEffect(
    useCallback(() => {
      if (documentDetails?.docType === 'esign') {
        formik?.setValues({
          ...documentDetails,
          docTypesmallparticipatoryAgreement: 'esign',
        });
      }
    }, [documentDetails]),
  );

  const isFieldDisabled = route?.params?.isFieldDisabled;

  return (
    <BaseContainer
      headerChild={
        <NavigationHeader
          title={'Participatory Agreement'}
          navigation={navigation}
        />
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
            <Text style={styles.heading}>
              PARTICIPATION AGREEMENT IN P&G SMALLHOLDERS PROGRAM
            </Text>
            <Text style={styles.subheading}>
              PERSETUJUAN PENYERTAAN PROGRAM PEKEBUN KECIL P&G
            </Text>

            {/* Intro Paragraphs */}
            <Text style={styles.paragraph}>
              P&G Smallholders Program: P&G is committed to the responsible
              sourcing of oil palm and has declared livelihood improvement for
              smallholders as one of its Ambition 2030 environmental
              sustainability goals. Center for Sustainable Small-owners (CSS) is
              established to safeguard the interest of the small farmers and
              improve their livelihood while ensuring ethical and responsible
              sourcing for oil palm with commitments to no deforestation, no new
              plantation on peatlands and no exploitation in the supply chain.
            </Text>
            <Text style={styles.paragraph}>
              Program Pekebun Kecil P&G: P&G berkomitmen terhadap penyumberan
              minyak kelapa sawit secara bertanggungjawab dan telah
              mengisytiharkan peningkatan kehidupan bagi pekebun kecil sebagai
              salah satu Cita-Cita Halatuju 2030 untuk kelestarian persekitaran.
              CSS ditubuhkan untuk menjaga kepentingan petani kecil dan
              meningkatkan kehidupan mereka sambil memastikan penyumberan minyak
              kelapa sawit yang beretika dan bertanggungjawab dengan komitmen
              pada tiada penebangan hutan, tiada peladangan baru di tanah gambut
              dan tiada eksploitasi dalam rantaian bekalan.
            </Text>

            {/* Input Fields */}
            <InputField
              editable={!isFieldDisabled}
              label="Company Name"
              isRequired
              placeholder="Enter Company Name"
              placeholderTextColor={COLORS.gray_1}
              value={formik?.values?.companyName ?? ''}
              onChange={text => {
                formik.setFieldValue('companyName', text);
              }}
              onFocus={() => {
                formik.setFieldTouched('companyName', true);
              }}
              onBlur={() => {
                formik.handleBlur('companyName');
              }}
              error={
                formik?.touched?.companyName && formik?.errors?.companyName
                  ? formik?.errors?.companyName
                  : undefined
              }
            />

            <InputField
              editable={!isFieldDisabled}
              label="Owner’s/Representative’s Name"
              isRequired
              placeholder="Enter Representative’s Name"
              placeholderTextColor={COLORS.gray_1}
              value={formik?.values?.ownerRepresentativeName ?? ''}
              onChange={text => {
                formik.setFieldValue('ownerRepresentativeName', text);
              }}
              onFocus={() => {
                formik.setFieldTouched('ownerRepresentativeName', true);
              }}
              onBlur={() => {
                formik.handleBlur('ownerRepresentativeName');
              }}
              error={
                formik?.touched?.ownerRepresentativeName &&
                formik?.errors?.ownerRepresentativeName
                  ? formik?.errors?.ownerRepresentativeName
                  : undefined
              }
            />

            <InputField
              editable={!isFieldDisabled}
              label="IC Number"
              isRequired
              placeholder="Enter IC Number"
              placeholderTextColor={COLORS.gray_1}
              value={formik?.values?.icNumber ?? ''}
              onChange={text => {
                formik.setFieldValue('icNumber', text);
              }}
              onFocus={() => {
                formik.setFieldTouched('icNumber', true);
              }}
              onBlur={() => {
                formik.handleBlur('icNumber');
              }}
              error={
                formik?.touched?.icNumber && formik?.errors?.icNumber
                  ? formik?.errors?.icNumber
                  : undefined
              }
            />

            <InputField
              editable={!isFieldDisabled}
              label="Address"
              isRequired
              placeholder="Enter Address"
              placeholderTextColor={COLORS.gray_1}
              value={formik?.values?.address ?? ''}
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
              label="Phone Number"
              isRequired
              placeholder="Enter Phone Number"
              placeholderTextColor={COLORS.gray_1}
              maxLength={11}
              value={formik?.values?.phoneNumber ?? ''}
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

            {/* Agreement Paragraphs */}
            <Text style={styles.paragraph}>
              I, hereby confirm that I agree to participate willingly in Procter
              & Gamble (P&G) Smallholder Program, as described. I agree to
              support all activities and provide necessary cooperation to CSS to
              support the program including the adoption of Good Agricultural
              Practices (GAP) through this program.
            </Text>

            <Text style={styles.paragraph}>
              Saya seperti penama di atas dengan ini mengesahkan bahawa saya
              secara sukarela bersetuju menyertai Program Pekebun Kecil Procter
              & Gamble (P&G) ini. Saya bersetuju untuk mengikuti segala
              aktiviti-aktiviti yang dijalankan dan bersedia untuk memberikan
              kerjasama kepada Pihak CSS sebagai satu sokongan terhadap program
              ini termasuk penggunaan Amalan Pertanian Mampan dan Baik (GAP)
              melalui program ini.
            </Text>

            <Text style={styles.paragraph}>
              I hereby agree for information related to me (including personal
              data) and/or my collection centre and business to be collected,
              processed, and/or used by CSS for reporting, analysis, and
              promotion of the program. I have also read and understand the
              Personal Data Protection Notice as set out in
              https://asb.edu.my/policy/. Any costs including expenses, loss of
              property or accidents while participating in the program is my
              sole responsibility.
            </Text>
            <Text style={styles.paragraph}>
              Saya juga bersetuju untuk pengumpulan, pemprosesan dan/atau
              penggunaan maklumat berkaitan peribadi saya (termasuk data
              peribadi) dan/atau maklumat berkaitan pusat pengumpulan dan
              perniagaan saya oleh Pihak CSS bagi tujuan laporan, penyelidikan
              dan promosi program ini. Saya juga telah membaca dan memahami
              Notis Perlindungan Data Peribadi di https://asb.edu.my/policy/.
              Sebarang kos termasuk perbelanjaan, kehilangan harta benda atau
              kemalangan yang berlaku sepanjang penyertaan saya dalam program
              ini adalah tanggungjawab saya sepenuhnya.
            </Text>

            <Text style={styles.paragraph}>
              I hereby unconditionally agree that I shall not hold CSS liable
              for any breach relating to this agreement, which will be valid for
              5 years from the date of signing.
            </Text>
            <Text style={styles.paragraph}>
              Saya dengan ini bersetuju bahawa saya tidak akan meletakkan
              tanggungjawab kepada CSS keatas sebarang pelanggaran yang
              berkaitan dengan perjanjian ini, di mana ianya sah selama 5 tahun
              dari tarikh penandatanganan perjanjian.
            </Text>

            <Text style={styles.paragraph}>
              I acknowledge that I may withdraw from the abovementioned Program
              anytime by giving a 30 days prior written notice to CSS and no
              penalty shall be imposed.
            </Text>
            <Text style={styles.paragraph}>
              Saya mengaku bahawa saya boleh menarik diri dari program disebut
              di atas pada bila-bila masa dengan memberi notis awal bertulis 30
              hari kepada Pihak CSS dan tiada sebarang penalti akan dikenakan.
            </Text>

            {/* Signature & Final Fields */}
            <View style={styles.inputFieldContainer1}>
              <InputField
                editable={!isFieldDisabled}
                label="Signature"
                isRequired
                placeholder="Signature"
                placeholderTextColor={COLORS.gray_1}
                value={formik?.values?.signature ?? ''}
                onChange={text => {
                  formik.setFieldValue('signature', text);
                }}
                onFocus={() => {
                  formik.setFieldTouched('signature', true);
                }}
                onBlur={() => {
                  formik.handleBlur('signature');
                }}
                error={
                  formik?.touched?.signature && formik?.errors?.signature
                    ? formik?.errors?.signature
                    : undefined
                }
              />

              <InputField
                editable={!isFieldDisabled}
                label="Name"
                isRequired
                placeholder="Enter Name"
                placeholderTextColor={COLORS.gray_1}
                value={formik?.values?.name ?? ''}
                onChange={text => {
                  formik.setFieldValue('name', text);
                }}
                onFocus={() => {
                  formik.setFieldTouched('name', true);
                }}
                onBlur={() => {
                  formik.handleBlur('name');
                }}
                error={
                  formik?.touched?.name && formik?.errors?.name
                    ? formik?.errors?.name
                    : undefined
                }
              />
              <ActionField
                disable={isFieldDisabled}
                rightTouchDisable={isFieldDisabled}
                label="Date"
                isRequired
                value={
                  formik?.values?.date
                    ? new Date(formik?.values?.date ?? '').toLocaleDateString()
                    : ''
                }
                placeholder="Select Date"
                rightIcon={<Calendar />}
                rightIconOnpress={() => {
                  formik.setFieldTouched('date', true);
                  setSelectedKeyForDate('date');
                  setShowDatePicker(true);
                }}
              />
              <IntimationText
                message={
                  formik?.touched?.date && formik?.errors?.date
                    ? formik?.errors?.date
                    : ''
                }
                type={'error'}
              />
            </View>
            {(formik?.values?.paEsignature || formik?.values?.esignature) && (
              <Image
                source={{
                  uri:
                    formik?.values?.paEsignature || formik?.values?.esignature,
                }}
                style={{
                  height: 200,
                  width: '100%',
                }}
              />
            )}
            {/* Buttons */}
            {!isFieldDisabled && (
              <View style={styles.buttonContainer}>
                <Button
                  label="Submit"
                  type="outlined"
                  buttonStyle={styles.buttonContainer_1}
                  onPress={() => {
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

            {/* Signature Modal */}
            <CrazyModal isVisible={isSignatureModalVisible}>
              <View style={{alignItems: 'flex-end'}}>
                <TouchableOpacity
                  onPress={() => setIsSignatureModalVisible(false)}
                  hitSlop={15}>
                  <Text style={{fontSize: 18}}>✕</Text>
                </TouchableOpacity>
              </View>

              <Text
                style={{
                  fontSize: 18,
                  fontWeight: 'bold',
                  marginBottom: 10,
                }}>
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
          </ScrollView>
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

export default CC_ParticipatoryForm;
