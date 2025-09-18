import DateTimePicker from '@react-native-community/datetimepicker';
import {useNavigation} from '@react-navigation/native';
import React, {useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch} from 'react-redux';

// custom component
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
import {validateEmptyField} from '../../../../../../utility/inputValidations';

// theme
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// svg image
import CheckBox from '../../../../../../assets/svg/approvals/checkbox.svg';
import UnCheckBox from '../../../../../../assets/svg/approvals/uncheckbox.svg';
import Close from '../../../../../../assets/svg/common/close.svg';
import Calendar from '../../../../../../assets/svg/event/calendar_1.svg';
import Success from '../../../../../../assets/svg/training/dashboard/successLarge.svg';

import {STRINGS} from '../../../../../../constants/strings';
import {useAppSelector} from '../../../../../../redux/hooks';
import {getSurveyQuestion_farmer} from '../../../../../../redux/slices/main/farmer/diffusion/surveyModuleSlice';
import {submitSurveyRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/surveyModuleSlice';
import {NavigationProp} from '../../../../../../routes';

// Helper function to determine keyboard type based on field type
const getKeyboardType = (fieldType: string | undefined) => {
  if (fieldType === 'number_input' || fieldType === 'mobile_input') {
    return 'numeric';
  }
  if (fieldType === 'email_input') {
    return 'email-address';
  }
  if (fieldType === 'url_input') {
    return 'url';
  }
  return 'default';
};

const DayCheckBox = ({
  item,
  onPress,
  selected,
}: {
  item: string;
  selected: boolean;
  onPress: (val: string) => void;
}) => {
  return (
    <TouchableOpacity onPress={() => onPress(item)}>
      <View style={styles.daysContainer}>
        {selected ? <CheckBox /> : <UnCheckBox />}
        <Text style={styles.daysText}>{item}</Text>
      </View>
    </TouchableOpacity>
  );
};

const FarmerPreSurvey = ({route}: any) => {
  const navigation = useNavigation<NavigationProp>();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const flatListRef = useRef<FlatList<any> | null>(null);
  const {farmerDetails} = useAppSelector(state => state?.home);

  const {eventDetails} = route.params;

  const [question, setQuestion] = useState<any>([]);
  const [surveyDetails, setSurveyDetails] = useState<any[]>([]);
  const [error, setError] = useState<{[key: number]: string}>({});
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [activePickerQuestionId, setActivePickerQuestionId] = useState<
    number | null
  >(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [buttonDisable, setButtonDisable] = useState(true);
  const [isTrainingInfo, setIsTrainingInfo] = useState(false);

  const getSurveyQuestion = () => {
    let surveyId = '';
    if (eventDetails.title === 'demographicSurvey') {
      surveyId = eventDetails?.demographicSurvey;
    } else if (eventDetails.title === 'preSurvey') {
      surveyId = eventDetails?.preSurvey;
    } else if (eventDetails.title === 'postSurvey') {
      surveyId = eventDetails?.postSurvey;
    } else if (eventDetails.title === 'post3MonthSurvey') {
      surveyId = eventDetails?.post3MonthSurvey;
    } else if (eventDetails.title === 'consent_of_survey') {
      surveyId = eventDetails?.consentOfSurvey;
    }

    dispatch(
      getSurveyQuestion_farmer({
        data: {id: surveyId},
        async callBack(response: any) {
          // It filters questions that are both active and have a fieldType present in questionType array
          const activeQuestion =
            response?.questions?.filter(
              (item: any) =>
                item?.active === true && questionType.includes(item?.fieldType),
            ) ?? [];

          setQuestion({...response, questions: activeQuestion});
          const updateQuestions = activeQuestion?.map((item: any) => {
            return {
              qst: item?.id,
              ans: '',
            };
          });
          setSurveyDetails(updateQuestions);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  useEffect(() => {
    getSurveyQuestion();
  }, [eventDetails]);

  const selectedString = (selectedStr: string) => {
    return selectedStr
      ? selectedStr.split(',').map((s: string) => s.trim())
      : [];
  };

  const updatedValue = (selected: string[], option: string) => {
    return selected.includes(option)
      ? selected.filter((val: string) => val !== option)
      : [...selected, option];
  };

  const toggleMultiSelect = (questionId: number, option: string) => {
    const questions = question?.questions?.find(
      (q: any) => q.id === questionId,
    );
    const isSingleSelect =
      questions?.fieldType === 'checkbox_single_select_with_text_input' ||
      questions?.fieldType === 'checkbox_single_select';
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
            const selectedStr = entry.ans ?? '';
            const selected = selectedString(selectedStr);

            const updated = updatedValue(selected, option);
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

  const handleOtherInputChange = (questionId: number, value: string) => {
    setSurveyDetails(prev =>
      prev.map(entry => {
        if (entry.qst === questionId) {
          const currentAnswer = entry.ans ?? '';
          const selected = selectedString(currentAnswer);
          if (selected.includes('Others')) {
            return {...entry, inputResponse: value};
          }
        }
        return entry;
      }),
    );
  };

  const updateAnswer = (questionId: number, answer: any) => {
    setSurveyDetails(prev =>
      prev.map(item =>
        item.qst === questionId ? {...item, ans: answer} : item,
      ),
    );
    const errorMessage = validateEmptyField(answer, t);
    setError(prev => ({
      ...prev,
      [questionId]: errorMessage,
    }));
  };

  const handleSubmit = () => {
    const payload: any = {
      eventId: eventDetails?.id,
      participantId: parseInt(farmerDetails.id),
      responses: surveyDetails,
    };

    if (eventDetails.title === 'demographicSurvey') {
      payload.demographicSurveyId = parseInt(eventDetails?.demographicSurvey);
    } else if (eventDetails.title === 'preSurvey') {
      payload.preSurveyId = parseInt(eventDetails?.preSurvey);
    } else if (eventDetails.title === 'postSurvey') {
      payload.postSurveyId = parseInt(eventDetails?.postSurvey);
    } else if (eventDetails.title === 'post3MonthSurvey') {
      payload.post3MonthSurveyId = parseInt(eventDetails?.post3MonthSurvey);
    } else if (eventDetails.title === 'consentOfSurvey') {
      payload.consentOfSurveyId = parseInt(eventDetails?.consentOfSurvey);
    }
    console.log('payload', payload);
    dispatch(
      submitSurveyRequest({
        data: payload,
        async callBack(response: any) {
          setIsModalVisible(true);
        },
        async errCallBack(error: any) {
          console.log('error', error);
          showToast('error', error, '');
        },
      }),
    );
  };

  const onSuccessPress = () => {
    setIsModalVisible(false);
    route.params?.onSuccess?.(true);
    if (eventDetails.title === 'preSurvey') {
      setIsTrainingInfo(true);
    } else {
      navigation.goBack();
    }
  };

  const onChangeDate = (event: any, selectedDate?: Date) => {
    if (selectedDate && activePickerQuestionId !== null) {
      const formatted = selectedDate.toISOString().split('T')[0];
      updateAnswer(activePickerQuestionId, formatted);
    }
    setShowDatePicker(false);
    setActivePickerQuestionId(null);
  };

  const renderItem = ({item, index}: any) => {
    const currentAnswer = surveyDetails.find(q => q.qst === item.id)?.ans ?? '';
    const errorMsg = error[item.id];
    if (item?.active === true) {
      const isMaxLength = item?.fieldName.includes('last 4');
      switch (item?.fieldType) {
        case 'number_input':
        case 'text_input':
        case 'email_input':
        case 'mobile_input':
        case 'url_input':
        case 'text_area':
          return renderInputField(
            item,
            index,
            currentAnswer,
            errorMsg,
            isMaxLength,
          );
        case 'date_input':
          return renderDateInput(item, index, currentAnswer, errorMsg);
        case 'radio_button':
          return renderRadioButton(item, index, currentAnswer);
        case 'checkbox_single_select':
        case 'checkbox_multi_select':
        case 'checkbox_single_select_with_text_input':
          return renderCheckbox(item, index, currentAnswer);
        case 'drop_down':
          return renderDropdown(item, index, currentAnswer, errorMsg);
        default:
          return <View></View>;
        // 'range_slider'
        // 'file_upload'
      }
    }
  };

  const renderInputField = (
    item: any,
    index: number,
    currentAnswer: string,
    errorMsg: string,
    isMaxLength: boolean,
  ) => (
    <View>
      <InputField
        label={`${index + 1}. ${item?.fieldName}`}
        labelStyle={{lineHeight: 20}}
        isRequired={item?.active}
        maxLength={isMaxLength ? 4 : undefined}
        keyboardType={getKeyboardType(item?.fieldType)}
        onFocus={() => {
          flatListRef.current?.scrollToIndex({index, animated: true});
        }}
        placeholder={`Enter ${item?.fieldName}`}
        placeholderTextColor={COLORS.gray_1}
        value={currentAnswer}
        onChange={value => updateAnswer(item.id, value)}
      />
      {!!errorMsg && <IntimationText message={errorMsg} type="error" />}
    </View>
  );

  const renderDateInput = (
    item: any,
    index: number,
    currentAnswer: string,
    errorMsg: string,
  ) => (
    <View>
      <ActionField
        label={`${index + 1}. ${item?.fieldName}`}
        labelStyle={{lineHeight: 20}}
        isRequired={item?.active}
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

  const renderRadioButton = (
    item: any,
    index: number,
    currentAnswer: string,
  ) => {
    const options = item?.inputType?.split(',')?.map((value: any) => {
      const trimmed = value?.trim();
      return {id: trimmed, label: trimmed};
    });
    return (
      <View style={styles.radioView}>
        <Text style={styles.labelStyle}>
          {index + 1}. {item?.fieldName}
          <Text style={styles.required}>*</Text>
        </Text>
        <RadioButton
          data={options}
          value={currentAnswer ?? ''}
          onChangeValue={(data: any) => updateAnswer(item.id, data?.id)}
          style={styles.radioBtnContainer}
        />
      </View>
    );
  };

  const renderCheckbox = (item: any, index: number, currentAnswer: string) => {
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
      <>
        <Text style={[styles.labelStyle, styles.topSpace]}>
          {index + 1}. {item?.fieldName}
        </Text>
        <View>
          {options.map((data: any, idx: number) => {
            const isChecked = selectedOptions.includes(data.label);
            return (
              <DayCheckBox
                key={`${item.id}-${idx}`}
                item={data.label}
                onPress={() => toggleMultiSelect(item.id, data.label)}
                selected={isChecked}
              />
            );
          })}
        </View>
        {item?.fieldType == 'checkbox_single_select_with_text_input' &&
          selectedOptions.includes('Others') && (
            <InputField
              label="Others"
              placeholder=""
              placeholderTextColor={COLORS.gray_1}
              value={
                surveyDetails.find(q => q.qst === item.id)?.inputResponse ?? ''
              }
              onChange={value => {
                handleOtherInputChange(item.id, value);
              }}
            />
          )}
      </>
    );
  };

  const renderDropdown = (
    item: any,
    index: number,
    currentAnswer: string,
    errorMsg: string,
  ) => {
    const options = item?.inputType?.split(',')?.map((value: any) => {
      const trimmed = value?.trim();
      return {label: trimmed, value: trimmed};
    });

    return (
      <View>
        <CustomDropdown
          label={`${index + 1}. ${item?.fieldName}`}
          labelStyle={{lineHeight: 20}}
          isRequired={item?.active}
          placeholder={`Select ${item?.fieldName}`}
          data={options}
          value={currentAnswer ?? ''}
          onChange={data => updateAnswer(item.id, data.value)}
        />
        {!!errorMsg && <IntimationText message={errorMsg} type="error" />}
      </View>
    );
  };

  useEffect(() => {
    const answeredQuestion = surveyDetails.filter(item => item.ans !== '');
    if (
      answeredQuestion.length === surveyDetails.length &&
      surveyDetails.length > 0
    ) {
      setButtonDisable(false);
    } else {
      setButtonDisable(true);
    }
  }, [surveyDetails]);

  const onpressGoTraining = () => {
    setIsTrainingInfo(false);
    navigation.replace('farmerBottomTab_farmer');
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={
            STRINGS.surveyType[
              eventDetails.title as keyof typeof STRINGS.surveyType
            ]
          }
          navigation={navigation}
        />
      }
      bodyChildren={
        // isLoading ? (
        //   <ActivityIndicator size="large" color={COLORS.primary} />
        // ) : (
        <View style={styles.container}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            {question?.questions?.length > 0 && (
              <FlatList
                ref={flatListRef}
                data={question?.questions}
                keyboardShouldPersistTaps="handled"
                renderItem={renderItem}
                keyExtractor={(item, index) => `${index}`}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{paddingBottom: 100}}
                ListEmptyComponent={
                  <Text style={styles.noDataText}>{'No data available'}</Text>
                }
              />
            )}
          </KeyboardAvoidingView>
          {/* <ScrollView
            style={styles.scrollContainer}
            showsVerticalScrollIndicator={false}>
           
          </ScrollView> */}
          <Button
            disabled={buttonDisable}
            label={t('Submit')}
            buttonStyle={styles.btnStyle}
            onPress={handleSubmit}
          />

          <CrazyModal
            isVisible={isModalVisible}
            modalContainerStyle={styles.modalContainer}>
            <Success height={250} width={236} />
            <View style={styles.closeContainer}>
              <TouchableOpacity onPress={() => onSuccessPress()}>
                <Close height={15} width={15} />
              </TouchableOpacity>
            </View>
            <Text style={styles.successContent}>Success!</Text>
            <Text style={styles.successHeader}>
              The survey has been submitted. We appreciate your responses.
            </Text>

            <Button
              buttonStyle={styles.SuccessButton}
              label="Close"
              onPress={onSuccessPress}
            />
          </CrazyModal>

          {showDatePicker && (
            <DateTimePicker
              value={new Date()}
              mode="date"
              display="default"
              minimumDate={
                new Date(new Date().setDate(new Date().getDate() + 1))
              }
              onChange={onChangeDate}
            />
          )}
          {isTrainingInfo && (
            <CrazyModal isVisible={isTrainingInfo}>
              <Text style={styles.trainingPopup}>
                Please complete the training module, then you can proceed to the
                Post Survey.
              </Text>
              <Button
                label={'Go to Training'}
                onPress={onpressGoTraining}
                buttonStyle={styles.trainingButton}
              />
            </CrazyModal>
          )}
        </View>
        // )
      }
    />
  );
};

export default FarmerPreSurvey;

const isGoodPractice = [
  {id: '1', label: 'Yes'},
  {id: '2', label: 'NO'},
];
const moduleDays = ['1', '2', '3', '4', '5'];

const courseFeedBack = [
  'Increase fresh fruit bunch (FFB) yield',
  'Increase in income',
  'Awareness of producing more sustainable oil palm fruit.',
  'MSPO Certification',
  'RSPO Certification.',
  'Sustainability ambassador for the community.',
];

const management = [
  'Managed by self/family',
  'Managed by contractor',
  'Managed by an Oil Palm Collection Cente',
  'Others – Please specify:',
];

const education = [
  'No formal education',
  'Primary School ',
  'Secondary School ',
  'College/University',
];

const questionType = [
  'text_input',
  'number_input',
  'email_input',
  'mobile_input',
  'url_input',
  'date_input',
  'text_area',
  'radio_button',
  'checkbox_single_select',
  'checkbox_multi_select',
  'checkbox_single_select_with_text_input',
  'drop_down',
];

// item?.fieldType == 'number_input' ||
//     item?.fieldType == 'text_input' ||
//     item?.fieldType == 'email_input' ||
//     item?.fieldType == 'mobile_input' ||
//     item?.fieldType == 'url_input' ||
//     item?.fieldType == 'text_area',
//     "date_input","radio_button",
//     item?.fieldType === 'checkbox_single_select' ||
//     item?.fieldType === 'checkbox_multi_select' ||
//     item?.fieldType == 'checkbox_single_select_with_text_input',
//     drop_down
