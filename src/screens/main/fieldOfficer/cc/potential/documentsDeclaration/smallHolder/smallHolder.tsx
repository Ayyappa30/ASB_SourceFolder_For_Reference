import React, {useCallback, useRef, useState} from 'react';
import {Image, ScrollView, Text, TouchableOpacity, View} from 'react-native';

import BaseContainer from '../../../../../../../components/baseContainer';
import CrazyModal from '../../../../../../../components/crazyModal';
import {NavigationHeader} from '../../../../../../../components/header';

import {useFocusEffect} from '@react-navigation/native';
import {useFormik} from 'formik';
import moment from 'moment';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {ActivityIndicator} from 'react-native-paper';
import SignatureCanvas from 'react-native-signature-canvas';
import {scale} from 'react-native-size-matters';
import * as Yup from 'yup';
import Calendar from '../../../../../../../assets/svg/event/calendar_1.svg';
import ActionField from '../../../../../../../components/actionField';
import Button from '../../../../../../../components/button';
import InputField from '../../../../../../../components/inputField';
import IntimationText from '../../../../../../../components/intimationText';
import {showToast} from '../../../../../../../components/toastMessage';
import {useAppDispatch} from '../../../../../../../redux/hooks';
import {uploadFarmerAssessmentFormPostApi} from '../../../../../../../redux/slices/main/fieldOfficer/cc/potentialModuleSlice';
import {COLORS} from '../../../../../../../themes';
import {styles} from './styles';

type FormValues = {
  docTypesmallHolderDeclaration: string;
  participantConfirmation: {
    signature: string;
    name: string;
    icNumber: string;
    date: string;
  };
  businessConfirmation: {
    name: string;
    position: string;
    date: string;
  };
};
const validationSchema = Yup.object({
  docTypesmallHolderDeclaration: Yup.string().required('Required'),

  participantConfirmation: Yup.object({
    signature: Yup.string().required('Signature is required'),
    name: Yup.string().required('Participant name is required'),
    icNumber: Yup.string()
      .matches(/^\d+$/, 'IC Number must be numeric')
      .min(6, 'IC Number is too short')
      .required('IC Number is required'),
    date: Yup.string().required('Date is required'),
  }),

  businessConfirmation: Yup.object({
    name: Yup.string().required('Business name is required'),
    position: Yup.string().required('Position is required'),
    date: Yup.string().required('Date is required'),
  }),
});
const CC_SmallHolderForm: React.FC = ({navigation, route}: any) => {
  const dispatch = useAppDispatch();
  const [isSignatureModalVisible, setIsSignatureModalVisible] = useState(false);
  const [hasSigned, setHasSigned] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedKeyForDate, setSelectedKeyForDate] = useState<any>(null);
  const ref = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const id = route.params?.id;
  const documentDetails = route?.params?.documentDetails;
  const initialFormikValues: FormValues = {
    docTypesmallHolderDeclaration: 'esign',
    participantConfirmation: {
      signature: '',
      name: '',
      icNumber: '',
      date: '',
    },
    businessConfirmation: {
      name: '',
      position: '',
      date: '',
    },
  };

  const formik = useFormik<FormValues>({
    initialValues: initialFormikValues,
    validationSchema,
    onSubmit: values => {
      handleSubmit(values);
      console.log('Form submitted:', values);
    },
  });

  const handleSignature = useCallback(
    (sig: string) => {
      setHasSigned(true);
      setIsSignatureModalVisible(false);
      formik?.setFieldValue('shdEsignature', sig);
    },
    [formik],
  );

  useFocusEffect(
    useCallback(() => {
      if (documentDetails?.docType === 'esign') {
        formik?.setValues({
          ...documentDetails,
          docTypesmallHolderDeclaration: 'esign',
        });
      }
    }, [documentDetails]),
  );
  const handleBegin = () => {
    setHasSigned(true);
  };
  const handleClear = () => {
    if (ref.current) {
      ref.current.clearSignature();
      setHasSigned(false);
    }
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

  const handleSubmit = useCallback(
    (values: FormValues) => {
      if (!values?.shdEsignature && !values?.esignature) {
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

            console.log('response', response);
            showToast(
              'success',
              'Small holder declaration updated successfully',
              '',
            );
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

  const isFieldDisabled = route?.params?.isFieldDisabled;
  return (
    <BaseContainer
      headerChild={
        <NavigationHeader
          title={'Small holder declaration'}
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
          <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}>
            <Text style={styles.title}>
              DENGAN MENANDATANGANI PERISYTIHARAN INI, SAYA MENGAKU BAHAWA:
            </Text>

            <Text style={[styles.section, {marginTop: scale(12)}]}>
              A. Saya mengetahui kepentingan hasil pengeluaran mampan.
            </Text>

            <Text style={styles.section}>
              B. Saya akan menyertai kumpulan pekebun kecil ke arah pensijilan
              standard RSPO dan akan mematuhi prinsip, kriteria, dan petunjuk di
              dalam standard RSPO.
            </Text>

            <Text style={styles.section}>
              C. Saya akan memberikan maklumat berikut dan maklumat yang
              berkaitan dengan maklumat berikut kepada pengurus kumpulan saya:
            </Text>
            <View style={styles.bulletList}>
              {[
                'Semua pegangan tanah',
                'Lokasi (koordinat) semua plot yang ditanam dengan kelapa sawit [RISS 2.1]',
                'Status pemilikan dan penggunaan tanah [RISS 2.1]',
                'Mana-mana pertikaian tanah [RISS 2.3]',
                'Mana-mana plot yang terletak di luar kawasan yang diklasifikasikan sebagai taman negara atau kawasan lindungan, seperti yang ditetapkan oleh undang-undang kebangsaan atau negeri, atau seperti yang dinyatakan dalam Pelan Induk Nasional [RISS 2.4]',
                'Butir-butir pelan untuk penanaman semula [RISS 2.5]',
                'Status kawasan bernilai pemeliharaan tinggi (HCV) [RISS 3.1]',
                'Maklumat mengenai mana-mana plot yang ditukarkan dan ditanam dengan kelapa sawit selepas 2005 (melalui pendekatan “High Conservation Value (HCV)” – “High Carbon Stock (HCS)” yang dipermudahkan untuk Pekebun Kecil) [RISS 4.5]',
                'Mana-mana plot yang terletak di lereng curam [RISS 4.6]',
                'Mana-mana plot yang ditanam di tanah gambut [RISS 4.4]',
              ].map((item, index) => (
                <Text key={index} style={styles.bullet}>
                  • {item}
                </Text>
              ))}
            </View>

            <Text style={styles.section}>
              D. Saya berkomitmen kepada yang berikut:
            </Text>
            <View style={styles.bulletList}>
              {[
                'Melaksanakan segala keperluan di dalam standard secara berterusan dan mengikut keperluan kebangsaan [RISS 1.1]',
                'Mengambil bahagian dalam latihan yang disediakan seperti yang diperlukan di dalam standard dan oleh pengurus kumpulan [RISS 1.1]',
                'Melaksanakan amalan pertanian baik di kebun [RISS 1.5]',
                'Tidak membersihkan kawasan kebun menggunakan api orang asli, komuniti tempatan dan/atau pengguna lain tanpa persetujuan “Free, prior and informed consent (FPIC)” mereka, berdasarkan kepada garis panduan kebangsaan [RISS 4.3]',
                'Menyelesaikan sebarang pertikaian tanah yang ada [RISS 2.3]',
                'Tidak membenarkan buruh paksa dalam operasi dan memastikan pekerja mendapat bayaran minimum negara [RISS 3.1]',
                'Tidak membenarkan buruh kanak-kanak bekerja di kebun dan memastikan persekitaran bebas buruh kanak-kanak [RISS 3.2]',
                'Membayar buruh minimum mengikut garis panduan negara [RISS 3.3]',
                'Menghormati hak pekerja untuk memfailkan aduan [RISS 3.4]',
                'Memberi kemudahan tempat kerja yang selamat [RISS 3.5]',
                'Tiada diskriminasi, gangguan atau penyalahgunaan di kebun [RISS 3.6]',
                'Melindungi hutan HCV dan HCS melalui pendekatan amalan pencegahan [RISS 4.1]',
                'Tiada penanaman baru atau penebangan hutan dalam HCV dan HCS, di kawasan zon penampan air, tanah gambut dan tanah curam [RISS 4.2]',
                'Penggunaan amalan pengurusan terbaik untuk kelapa sawit di tanah gambut [RISS 4.4]',
                'Tiada penanaman di tanah yang dibakar atau rawatan racun serangga di dalam gambut hanya di kawasan yang memerlukan risiko banjir air atau risiko percobohan air masin [RISS 4.6]',
                'Tiada pembakaran semasa penyediaan tanah atau untuk kawalan haiwan perosak serta tiada penanaman baharu di zon penampan [RISS 4.7]',
                'Mengurus dan memastikan zon penampan riparian dikekalkan dan/atau diperbaiki serta tiada penanaman baru di zon penampan [RISS 4.7]',
                'Menghentikan secara berperingkat-peringkat penggunaan parakuat dan racun perosak yang dikategorikan sebagai WHO Kelas 1A atau 1B serta yang disenaraikan oleh Konvensyen Stockholm atau Konvensyen Rotterdam [RISS 4.8]',
              ].map((item, index) => (
                <Text key={index} style={styles.bullet}>
                  • {item}
                </Text>
              ))}
            </View>

            <Text style={styles.subheading}>Faedah kepada Pekebun Kecil</Text>
            <View style={styles.bulletList}>
              {[
                'Meningkatkan hasil dan produktiviti dengan amalan mampan',
                'Meningkatkan kemahiran berkebun secara profesional',
                'Memudahkan akses kepada pasaran minyak sawit mampan',
                'Meningkatkan pendapatan dan kualiti hidup keluarga',
              ].map((item, index) => (
                <Text key={index} style={styles.bullet}>
                  • {item}
                </Text>
              ))}
            </View>

            <Text style={styles.paragraph}>
              Saya mengiktiraf bahawa saya akan mempunyai akses kepada sokongan
              teknikal, kewangan dan akses untuk berdagang di pasaran minyak
              sawit mampan yang diiktiraf oleh RSPO dan ahli-ahlinya.
            </Text>
            <>
              <View style={styles.inputFieldContainer1}>
                <Text style={styles.inputFieldHeader1}>Pengesahan Peserta</Text>
                <InputField
                  label="Tandatangan"
                  isRequired
                  editable={!isFieldDisabled}
                  placeholder="Enter Tandatangan"
                  placeholderTextColor={COLORS.gray_1}
                  value={
                    formik?.values?.participantConfirmation?.signature ?? ''
                  }
                  onChange={text => {
                    formik.setFieldValue(
                      'participantConfirmation.signature',
                      text,
                    );
                  }}
                  onFocus={() => {
                    formik.setFieldTouched(
                      'participantConfirmation.signature',
                      true,
                    );
                  }}
                  onBlur={() => {
                    formik.handleBlur('participantConfirmation.signature');
                  }}
                  error={
                    formik?.touched?.participantConfirmation?.signature &&
                    formik?.errors?.participantConfirmation?.signature
                      ? formik?.errors?.participantConfirmation?.signature
                      : undefined
                  }
                />

                <InputField
                  label="Nama"
                  isRequired
                  editable={!isFieldDisabled}
                  placeholder="Enter Nama"
                  placeholderTextColor={COLORS.gray_1}
                  value={formik?.values?.participantConfirmation?.name ?? ''}
                  onChange={text => {
                    formik.setFieldValue('participantConfirmation.name', text);
                  }}
                  onFocus={() => {
                    formik.setFieldTouched(
                      'participantConfirmation.name',
                      true,
                    );
                  }}
                  onBlur={() => {
                    formik.handleBlur('participantConfirmation.name');
                  }}
                  error={
                    formik?.touched?.participantConfirmation?.name &&
                    formik?.errors?.participantConfirmation?.name
                      ? formik?.errors?.participantConfirmation?.name
                      : undefined
                  }
                />
                <InputField
                  label="No. Kad Pengenalan"
                  isRequired
                  editable={!isFieldDisabled}
                  placeholder="Enter No. Kad Pengenalan"
                  placeholderTextColor={COLORS.gray_1}
                  value={
                    formik?.values?.participantConfirmation?.icNumber ?? ''
                  }
                  onChange={text => {
                    formik.setFieldValue(
                      'participantConfirmation.icNumber',
                      text,
                    );
                  }}
                  onFocus={() => {
                    formik.setFieldTouched(
                      'participantConfirmation.icNumber',
                      true,
                    );
                  }}
                  onBlur={() => {
                    formik.handleBlur('participantConfirmation.icNumber');
                  }}
                  error={
                    formik?.touched?.participantConfirmation?.icNumber &&
                    formik?.errors?.participantConfirmation?.icNumber
                      ? formik?.errors?.participantConfirmation?.icNumber
                      : undefined
                  }
                />
                <ActionField
                  label="Tarikh"
                  isRequired
                  disable={isFieldDisabled}
                  rightTouchDisable={isFieldDisabled}
                  value={
                    formik?.values?.participantConfirmation?.date
                      ? new Date(
                          formik?.values?.participantConfirmation?.date ?? '',
                        ).toLocaleDateString()
                      : ''
                  }
                  placeholder="Enter Tarikh"
                  rightIcon={<Calendar />}
                  rightIconOnpress={() => {
                    formik.setFieldTouched(
                      'participantConfirmation.date',
                      true,
                    );
                    setSelectedKeyForDate('participantConfirmation.date');
                    setShowDatePicker(true);
                  }}
                />
                <IntimationText
                  message={
                    formik?.touched?.participantConfirmation?.date &&
                    formik?.errors?.participantConfirmation?.date
                      ? formik?.errors?.participantConfirmation?.date
                      : ''
                  }
                  type={'error'}
                />
              </View>

              <View style={styles.inputFieldContainer1}>
                <Text style={styles.inputFieldHeader1}>
                  Pengesahan PERTANIAGA
                </Text>
                <InputField
                  editable={!isFieldDisabled}
                  label="Nama"
                  isRequired
                  placeholder="Enter Nama"
                  placeholderTextColor={COLORS.gray_1}
                  value={formik?.values?.businessConfirmation?.name ?? ''}
                  onChange={text => {
                    formik.setFieldValue('businessConfirmation.name', text);
                  }}
                  onFocus={() => {
                    formik.setFieldTouched('businessConfirmation.name', true);
                  }}
                  onBlur={() => {
                    formik.handleBlur('businessConfirmation.name');
                  }}
                  error={
                    formik?.touched?.businessConfirmation?.name &&
                    formik?.errors?.businessConfirmation?.name
                      ? formik?.errors?.businessConfirmation?.name
                      : undefined
                  }
                />
                <InputField
                  editable={!isFieldDisabled}
                  label="Jawatan"
                  isRequired
                  placeholder="Enter Jawatan"
                  placeholderTextColor={COLORS.gray_1}
                  value={formik?.values?.businessConfirmation?.position ?? ''}
                  onChange={text => {
                    formik.setFieldValue('businessConfirmation.position', text);
                  }}
                  onFocus={() => {
                    formik.setFieldTouched(
                      'businessConfirmation.position',
                      true,
                    );
                  }}
                  onBlur={() => {
                    formik.handleBlur('businessConfirmation.position');
                  }}
                  error={
                    formik?.touched?.businessConfirmation?.position &&
                    formik?.errors?.businessConfirmation?.position
                      ? formik?.errors?.businessConfirmation?.position
                      : undefined
                  }
                />

                <ActionField
                  disable={isFieldDisabled}
                  rightTouchDisable={isFieldDisabled}
                  label="Tarikh"
                  isRequired
                  value={
                    formik?.values?.businessConfirmation?.date
                      ? new Date(
                          formik?.values?.businessConfirmation?.date ?? '',
                        ).toLocaleDateString()
                      : ''
                  }
                  placeholder="Enter Tarikh"
                  rightIcon={<Calendar />}
                  rightIconOnpress={() => {
                    formik.setFieldTouched('businessConfirmation.date', true);
                    setSelectedKeyForDate('businessConfirmation.date');
                    setShowDatePicker(true);
                  }}
                />
                <IntimationText
                  message={
                    formik?.touched?.businessConfirmation?.date &&
                    formik?.errors?.businessConfirmation?.date
                      ? formik?.errors?.businessConfirmation?.date
                      : ''
                  }
                  type={'error'}
                />
              </View>
              {(formik?.values?.shdEsignature ||
                formik?.values?.esignature) && (
                <Image
                  source={{
                    uri:
                      formik?.values?.shdEsignature ||
                      formik?.values?.esignature,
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
            </>

            <CrazyModal isVisible={isSignatureModalVisible}>
              <View style={{alignItems: 'flex-end'}}>
                <TouchableOpacity
                  onPress={() => setIsSignatureModalVisible(false)}
                  hitSlop={15}>
                  <Text style={{fontSize: 18}}>✕</Text>
                </TouchableOpacity>
              </View>

              <Text
                style={{fontSize: 18, fontWeight: 'bold', marginBottom: 10}}>
                Draw your signature here
              </Text>

              <View style={{height: 300, borderWidth: 1, borderColor: '#ccc'}}>
                <SignatureCanvas
                  ref={ref}
                  onOK={handleSignature}
                  onBegin={handleBegin}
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
            date={new Date()}
            display="inline"
          />
        </View>
      }
    />
  );
};

export default CC_SmallHolderForm;
