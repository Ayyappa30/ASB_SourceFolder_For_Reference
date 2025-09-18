// core
import DateTimePicker from '@react-native-community/datetimepicker';
import {t} from 'i18next';
import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_AddSurveyResponseRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {validateEmptyField} from '../../../../../../utility/inputValidations';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  getParticipantbyEventIDRequest,
  getSurveyRequest,
  submitConsentSurveyRequest,
  submitSurveyRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/surveyModuleSlice';

// svg icons
import CheckBox from '../../../../../../assets/svg/approvals/checkbox.svg';
import UnCheckBox from '../../../../../../assets/svg/approvals/uncheckbox.svg';
import Calendar from '../../../../../../assets/svg/event/calendar_1.svg';
import Clock from '../../../../../../assets/svg/event/clock_1.svg';
import Close1 from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';

// custom components
import ActionField from '../../../../../../components/actionField';
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import CustomDropdown from '../../../../../../components/dropdown';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import IntimationText from '../../../../../../components/intimationText';
import RadioButton from '../../../../../../components/radioButton';
import {showToast} from '../../../../../../components/toastMessage';

const Diffusion_AddSurveyResponse: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_AddSurveyResponseRouteProp>();
  const surveyId = route?.params?.surveyId;
  const eventId = route?.params?.eventId;
  const surveyData = route?.params?.surveyData;

  //state
  const [surveyQuestions, setSurveyQuestions] = useState<any[]>([]);
  const [error, setError] = useState<{[key: number]: string}>({});

  const [surveyDetails, setSurveyDetails] = useState<any[]>([]);
  const [activePickerQuestionId, setActivePickerQuestionId] = useState<
    number | null
  >(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);
  const [surveyType, setSurveyType] = useState('');
  const [participantId, setParticipantId] = useState('');
  const [participantIdError, setParticipantIdError] = useState('');
  const [selectedParticipant, setSelectedParticipant] = useState('');
  const [participantNameError, setParticipantNameError] = useState('');
  const [participantList, setParticipantList] = useState([]);
  const [participantName, setParticipantName] = useState('');
  const [dateSelected, setDateSelected] = useState(new Date());

  // Submit Survery Button
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

  useEffect(() => {
    const checkValidity = () => {
      if (!participantId.trim() || !selectedParticipant?.toString()?.trim()) {
        return false;
      }

      for (let question of surveyQuestions) {
        if (question?.active) {
          const answerObj = surveyDetails.find(
            item => item.qst === question.id,
          );
          const answer = answerObj?.ans?.toString().trim();
          if (!answer) return false;
        }
      }

      return true;
    };

    setIsButtonDisabled(!checkValidity());
  }, [participantId, selectedParticipant, surveyQuestions, surveyDetails]);

  const getSurvey = async () => {
    dispatch(
      getSurveyRequest({
        data: {id: surveyId},
        async callBack(response: any) {
          const filteredData =
            response?.questions?.filter((item: any) => item?.active === true) ??
            [];
          setSurveyQuestions(filteredData);
          setSurveyType(response?.surveyType);
          const updateQuestions = filteredData.map((item: any) => ({
            qst: item?.id,
            ans: '',
            inputResponse: '',
          }));
          setSurveyDetails(updateQuestions);
        },
        async errCallBack(error: any) {
          console.error('Error fetching surveys:', error);
          navigation.goBack();
        },
      }),
    );
  };

  const getSurveyParticipantsList = () => {
    dispatch(
      getParticipantbyEventIDRequest({
        data: {eventId: eventId},
        async callBack(response: any) {
          let list = Array.isArray(response?.data) ? response?.data : [];

          const filteredList = list.filter((item: any) => {
            const status = item?.surveyStatus;
  
            if (surveyData?.title === 'Demographics Information') {
              return status?.demographic_survey === false;
            } else if (surveyData?.title === 'Pre Survey') {
              return status?.pre_survey === false;
            } else if (surveyData?.title === 'Post Survey') {
              return status?.post_survey === false;
            } else if (surveyData?.title === 'Post 3 Month Survey') {
              return status?.post_3_month_survey === false;
            } else if (surveyData?.title === 'Consent Of Survey') {
              return status?.consent_of_survey === false;
            }
  
            // Default case: include all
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

  const updateAnswer = (questionId: number, answer: any) => {
    setSurveyDetails(prev =>
      prev.map(item =>
        item.qst === questionId
          ? {
              ...item,
              ans: answer,
              inputResponse: answer === 'Others' ? item.inputResponse : '',
            }
          : item,
      ),
    );
    const errorMessage = validateEmptyField(answer, t);
    setError(prev => ({
      ...prev,
      [questionId]: errorMessage,
    }));
  };

  const onChangeDate = (event: any, selectedDate?: Date) => {
    if (event.type === 'dismissed') {
      setShowDatePicker(false);
      setActivePickerQuestionId(null);
      return;
    }

    if (surveyData?.title === 'Consent Of Survey' && selectedDate) {
      setDateSelected(selectedDate);
      setShowDatePicker(false);
      return;
    }

    if (selectedDate && activePickerQuestionId !== null) {
      const formatted = selectedDate.toISOString().split('T')[0];
      updateAnswer(activePickerQuestionId, formatted);
    }
    setShowDatePicker(false);
    setActivePickerQuestionId(null);
  };

  const onChangeTime = (event: any, selectedTime?: Date) => {
    if (selectedTime && activePickerQuestionId !== null) {
      const formatted = selectedTime.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
      updateAnswer(activePickerQuestionId, formatted);
    }
    setShowTimePicker(false);
    setActivePickerQuestionId(null);
  };

  const toggleMultiSelect = (questionId: number, option: string) => {
    const question = surveyQuestions.find(q => q.id === questionId);
    const isSingleSelect = question?.fieldType === 'checkbox_single_select';

    setSurveyDetails(prev =>
      prev.map(entry => {
        if (entry.qst === questionId) {
          const currentAnswer = entry.ans;

          if (isSingleSelect) {
            if (currentAnswer === option) {
              return {...entry, ans: ''};
            } else {
              return {...entry, ans: option};
            }
          } else {
            const selectedStr = entry?.ans ?? '';
            const selected = selectedStr
              ? selectedStr.split(',').map((s: string) => s?.trim())
              : [];
            const updated = selected.includes(option)
              ? selected.filter((val: string) => val !== option)
              : [...selected, option];
            return {...entry, ans: updated.join(',')};
          }
        }
        return entry;
      }),
    );

    const errorMessage = validateEmptyField(option, t);
    setError(prev => ({
      ...prev,
      [questionId]: errorMessage,
    }));
  };

  const renderItem = ({item, index}: any) => {
    if (!item?.active) {
      return null;
    }
    const currentAnswer = surveyDetails.find(q => q.qst === item.id)?.ans ?? '';
    const errorMsg = error[item.id];

    if (
      item?.fieldType == 'number_input' ||
      item?.fieldType == 'text_input' ||
      item?.fieldType == 'email_input' ||
      item?.fieldType == 'mobile_input' ||
      item?.fieldType == 'url_input' ||
      item?.fieldType == 'text_area'
    ) {
      // Extract keyboardType logic to a variable for clarity
      let keyboardType: 'default' | 'numeric' | 'email-address' | 'url' =
        'default';
      if (
        item?.fieldType === 'number_input' ||
        item?.fieldType === 'mobile_input'
      ) {
        keyboardType = 'numeric';
      } else if (item?.fieldType === 'email_input') {
        keyboardType = 'email-address';
      } else if (item?.fieldType === 'url_input') {
        keyboardType = 'url';
      }

      return (
        <View>
          <InputField
            label={`${index + 1}. ${item?.fieldName}`}
            keyboardType={keyboardType}
            placeholder={`Enter ${item?.fieldName}`}
            placeholderTextColor={COLORS.gray_1}
            value={currentAnswer}
            onChange={value => updateAnswer(item.id, value)}
          />
        </View>
      );
    } else if (item?.fieldType == 'date_input') {
      return (
        <View>
          <ActionField
            label={`${index + 1}. ${item?.fieldName}`}
            value={currentAnswer ?? ''}
            placeholder={`Select ${item?.fieldName}`}
            rightIcon={<Calendar />}
            rightIconOnpress={() => {
              setActivePickerQuestionId(item.id);
              setShowDatePicker(true);
            }}
          />
          {!!errorMsg && <IntimationText message={errorMsg} type="error" />}
        </View>
      );
    } else if (item?.fieldType == 'date_and_time_input') {
      return (
        <View>
          <ActionField
            label={`${index + 1}. ${item?.fieldName}`}
            value={currentAnswer ?? ''}
            placeholder={`Select ${item?.fieldName}`}
            rightIcon={<Clock />}
            rightIconOnpress={() => {
              setActivePickerQuestionId(item.id);
              setShowTimePicker(true);
            }}
          />
          {!!errorMsg && <IntimationText message={errorMsg} type="error" />}
        </View>
      );
    } else if (
      item?.fieldType === 'checkbox_single_select' ||
      item?.fieldType === 'checkbox_multi_select'
    ) {
      const options = item?.inputType?.split(',')?.map((value: any) => {
        const trimmed = value?.trim();
        return {id: trimmed, label: trimmed};
      });

      const currentAnswerRaw =
        surveyDetails.find(q => q.qst === item.id)?.ans ?? '';
      const selectedOptions =
        typeof currentAnswerRaw === 'string'
          ? currentAnswerRaw.split(',').map((s: string) => s.trim())
          : [];

      return (
        <View>
          <Text style={styles.title}>
            {' '}
            {index + 1}. {item?.fieldName}
          </Text>
          <View style={styles.checkboxContainer}>
            {options?.map((data: any) => {
              const isChecked = selectedOptions.includes(data.label);

              return (
                <TouchableOpacity
                  key={data.id}
                  style={styles.checkboxcontainer_1}
                  onPress={() => toggleMultiSelect(item.id, data.label)}>
                  {isChecked ? <CheckBox /> : <UnCheckBox />}
                  <Text style={styles.labelStyle}>{data.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
          {!!errorMsg && <IntimationText message={errorMsg} type="error" />}
        </View>
      );
    } else if (item?.fieldType == 'radio_button') {
      const options = item?.inputType?.split(',')?.map((value: any) => {
        const trimmed = value?.trim();
        return {id: trimmed, label: trimmed};
      });
      return (
        <View>
          <Text style={styles.title}>
            {index + 1}. {item?.fieldName}
          </Text>
          <RadioButton
            data={options}
            value={currentAnswer ?? ''}
            onChangeValue={(data: any) => updateAnswer(item.id, data?.id)}
            style={styles.radioBtnContainer}
          />
        </View>
      );
    } else if (item?.fieldType == 'drop_down') {
      const options = item?.inputType?.split(',')?.map((value: any) => {
        const trimmed = value?.trim();
        return {label: trimmed, value: trimmed};
      });
      return (
        <View>
          <CustomDropdown
            label={`${index + 1}. ${item?.fieldName}`}
            placeholder={`Select ${item?.fieldName}`}
            data={options}
            value={currentAnswer ?? ''}
            onChange={data => updateAnswer(item.id, data.value)}
          />
        </View>
      );
    } else if (item?.fieldType === 'checkbox_single_select_with_text_input') {
      const options = [
        ...(item?.inputType?.split(',') ?? []).map((value: any) => {
          const trimmed = value?.trim();
          return {id: trimmed, label: trimmed};
        }),
        {id: 'Others', label: 'Others'},
      ];

      const current = surveyDetails.find(q => q.qst === item.id);
      const currentAnswer = current?.ans ?? '';
      const otherText = current?.inputResponse ?? '';
      const errorMsg = error[item.id];

      return (
        <View>
          <Text style={styles.title}>
            {index + 1}. {item?.fieldName}
          </Text>
          <View style={styles.checkboxContainer}>
            {options?.map((data: any) => {
              const isChecked = currentAnswer === data.label;

              return (
                <TouchableOpacity
                  key={data.id}
                  style={styles.checkboxcontainer_1}
                  onPress={() => updateAnswer(item.id, data.label)}>
                  {isChecked ? <CheckBox /> : <UnCheckBox />}
                  <Text style={styles.labelStyle}>{data.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {currentAnswer === 'Others' && (
            <InputField
              label={'Please specify'}
              placeholder={'Enter your response'}
              placeholderTextColor={COLORS.gray_1}
              value={otherText}
              onChange={value =>
                setSurveyDetails(prev =>
                  prev.map(entry =>
                    entry.qst === item.id
                      ? {...entry, inputResponse: value}
                      : entry,
                  ),
                )
              }
            />
          )}

          {!!errorMsg && <IntimationText message={errorMsg} type="error" />}
        </View>
      );
    } else if (item?.fieldType == 'range_slider') {
      return <View></View>;
    } else if (item?.fieldType == 'file_upload') {
      return <View></View>;
    } else {
      return null;
    }
  };

  const isValid = (): boolean => {
    let valid = true;
    const message = t('field_cannot_be_empty');
    const newErrors: {[key: number]: string} = {};

    if (!participantId.trim() || !selectedParticipant?.toString()?.trim()) {
      setParticipantIdError(t('Participant_ID'));
      setParticipantNameError(t('Participant_name'));
      valid = false;
    } else {
      setParticipantIdError('');
      setParticipantNameError('');
    }

    surveyQuestions?.forEach((question: any) => {
      if (question?.active) {
        const answerObj = surveyDetails.find(item => item.qst === question.id);
        const answer = answerObj?.ans?.toString().trim();

        if (!answer) {
          newErrors[question.id] = message;
          valid = false;
        }
      }
    });

    setError(newErrors);
    return valid;
  };

  const handleSubmit = () => {
    if (!isValid()) return;

    const payload: any = {
      eventId: eventId,
      participantId: parseInt(participantId),
      responses: surveyDetails,
    };

    if (surveyType === 'demographic_survey') {
      payload.demographicSurveyId = surveyData?.surveyId;
    } else if (surveyType === 'pre_survey') {
      payload.preSurveyId = surveyData?.surveyId;
    } else if (surveyType === 'post_survey') {
      payload.postSurveyId = surveyData?.surveyId;
    } else if (surveyType === 'post_3_month_survey') {
      payload.post3MonthSurveyId = surveyData?.surveyId;
    }
    //  else if (surveyType === 'consent_of_survey') {
    //   payload.consentOfSurveyId = surveyData?.surveyId;
    // }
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
  };

  const handleSubmitConsent = () => {
    const payload = {
      eventId: eventId,
      participantId: parseInt(participantId),
      consentOfSurveyId: 74,
      name: participantName,
      date: moment(dateSelected, 'DD-MM-YYYY').format('YYYY-MM-DD'),
    };
    console.log('payload', payload);

    dispatch(
      submitConsentSurveyRequest({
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
  };

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };

  const renderConsentSurvey = () => {
    return (
      <View style={{flex: 1}}>
        <Text style={styles.header_1}>PARTICIPANT INFORMATION SHEET</Text>
        <Text style={styles.subHeader}>Study Title</Text>
        <Text style={styles.text}>
          The Effectiveness of Good Agricultural Practices (GAP) Awareness
          Training among Independent Oil Palm Smallholders
        </Text>
        <Text style={styles.subHeader}>Purpose of the Study</Text>
        <Text style={styles.text}>
          This study aims to evaluate the effectiveness of the GAP awareness
          training program among independent oil palm smallholders. It seeks to
          understand how the program influences participants’ knowledge,
          attitudes, and practices related to sustainable agriculture.
        </Text>
        <Text style={styles.subHeader}>How the Study Will Be Conducted</Text>
        <Text style={styles.text}>
          Participants will attend a training session on Good Agricultural
          Practices (GAP) and complete sets of questionnaires before and after
          the training. After three months, participants will be contacted again
          to complete a follow-up questionnaire to assess long-term impacts.
          Each questionnaire will take approximately 10–15 minutes to complete.
        </Text>
        <Text style={styles.subHeader}>Benefits and Risks</Text>
        <Text style={styles.text}>
          Participants will gain a better understanding of GAP, which may help
          improve the management of their oil palm farms. This study will also
          support the improvement of future training programs for other
          smallholders. There are no significant risks associated with
          participating, and all information provided will remain confidential.
        </Text>
        <Text style={styles.subHeader}>Voluntary Participation</Text>
        <Text style={styles.text}>
          Participation in this study is completely voluntary. Participants may
          withdraw at any time without any consequences. If a participant
          withdraws, the information they provided will be excluded from the
          study.
        </Text>
        <Text style={styles.subHeader}>Confidentiality and Data Retention</Text>
        <Text style={styles.text}>
          All information provided by participants will be handled
          confidentially and used only for research and analysis by the research
          team. Participant identities will not be disclosed in any reports or
          publications. Each participant will be assigned a unique ID number to
          record responses without using their real name. Personal information
          will only be accessed by the research team and used for follow-up
          purposes. Data may be shared with third parties for research or
          reporting, but only ID numbers will be shared. No names or identifying
          information will be disclosed. All data will be stored securely in a
          protected system.
        </Text>

        <Text style={styles.subHeader}>Further Inquiries</Text>
        <Text style={styles.text}>
          If you have any questions about this study, please contact the
          Research Officer or the ASB Institutional Evaluation Committee.
        </Text>
        <Text style={styles.subHeader}>Dr Nursyakirah Abd Manap</Text>
        <Text style={styles.text}>
          Research Officer Centre for Smallholder Sustainability (CSS) Asia
          School of Business 11, Jalan Dato' Onn, 50480 Kuala Lumpur
          nursyakirah.manap@asb.edu.my
        </Text>
        <Text style={styles.header}>PARTICIPANT INFORMATION SHEET</Text>
        <Text style={styles.text}>
          Study Title:{' '}
          <Text style={styles.subHeader}>
            Effectiveness of Good Agricultural Practices (GAP) Awareness
            Training Among Independent Oil Palm Smallholders
          </Text>
        </Text>
        <Text style={styles.inFo}>
          To participate in this study, you are advised to sign this consent
          form.
        </Text>
        <Text style={styles.text}>
          By signing below, I confirm the following:
        </Text>

        <Text style={[styles.text, styles.points]}>
          {`1. I understand the scope of the study being conducted.\n 2. I am satisfied with all questions asked and my involvement in the study.\n 3. I voluntarily agree to participate in this study, follow all procedures, and provide information as requested by the researchers.\n 4. I understand that I may withdraw from the study at any time without providing a reason.\n 5. I have received a copy ofthe Participant Information Sheet and the Participant Consent Form.\n 6. Except in cases of negligence or intentional misconduct by the researchers, I release the researchers and Asia School of Business from any liability related to my participation in the study. I also agree not to hold the researchers responsible for any harm or loss that may occur during my participation.\n 7. I have read and understood all terms and conditions regarding my participation in this study.`}
        </Text>
        <Text style={styles.subHeader}>
          I have read the above statement, understood, and voluntarily signed
          this form.
        </Text>

        <InputField
          label="Name"
          placeholder="Enter Name"
          placeholderTextColor={COLORS.gray_1}
          value={participantName}
          editable={false}
        />

        <ActionField
          label="Date"
          triggerRootPress={true}
          value={moment(dateSelected).format('DD-MM-YYYY')}
          placeholder="Select Date"
          rightIcon={<Calendar width={20} height={20} />}
          rightIconOnpress={() => {
            setShowDatePicker(true);
          }}
        />
      </View>
    );
  };

  const disable = () => {
    if (surveyData?.title === 'Consent Of Survey') {
      const isEmpty = [
        participantId,
        selectedParticipant?.toString(),
        participantName,
        dateSelected,
      ].some(field => !field?.toString()?.trim());

      return isEmpty;
    }

    return isButtonDisabled;
  };

  useEffect(() => {
    getSurveyParticipantsList();
    surveyData?.title !== 'Consent Of Survey' && getSurvey();
  }, []);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={`Fill ${surveyData?.title}`}
          navigation={navigation}
        />
      }
      bodyChildren={
        <>
          <KeyboardAwareScrollView
            style={styles.container}
            contentContainerStyle={styles.bodyContentContainer}
            extraScrollHeight={0}
            keyboardShouldPersistTaps="handled"
            enableOnAndroid={true}>
            <CustomDropdown
              label="Participant Name"
              isRequired
              placeholder="Select Participant Name"
              data={participantList}
              search
              value={selectedParticipant}
              onChange={item => {
                setSelectedParticipant(item?.value);
                setParticipantName(item?.label);
                setParticipantId(item?.value?.toString());
                setParticipantNameError('');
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
              value={participantId}
              onChange={value => {
                setParticipantId(value);
                setParticipantIdError(validateEmptyField(value, t));
              }}
            />
            {participantId ? null : (
              <IntimationText message={participantIdError} type={'error'} />
            )}

            {surveyData?.title === 'Consent Of Survey' ? (
              renderConsentSurvey()
            ) : (
              <FlatList
                data={surveyQuestions}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ListEmptyComponent={<View></View>}
              />
            )}
          </KeyboardAwareScrollView>

          <View style={styles.buttonContainer}>
            <Button
              label="Submit Survey Response"
              onPress={() =>
                surveyData?.title === 'Consent Of Survey'
                  ? handleSubmitConsent()
                  : handleSubmit()
              }
              disabled={disable()}
            />
          </View>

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
                Survey has been submitted successfully
              </Text>
              <View style={styles.modalFooter}>
                <Button label={'Close'} onPress={() => handleClose()} />
              </View>
            </View>
          </CrazyModal>

          {showDatePicker && (
            <DateTimePicker
              value={
                surveyData?.title === 'Consent Of Survey'
                  ? dateSelected
                  : new Date()
              }
              mode="date"
              display="default"
              {...(surveyData?.title !== 'Consent Of Survey' && {
                minimumDate: new Date(),
              })}
              onChange={onChangeDate}
            />
          )}
          {showTimePicker && (
            <DateTimePicker
              value={new Date()}
              mode="time"
              display="default"
              onChange={(event, time) => {
                onChangeTime(event, time);
              }}
            />
          )}
        </>
      }
    />
  );
};

export default Diffusion_AddSurveyResponse;
