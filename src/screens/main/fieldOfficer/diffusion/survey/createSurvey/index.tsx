// core
import React, {useCallback, useEffect, useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_CreateSurvey_FieldOfficerRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  createSurveyRequest,
  getSurveyRequest,
  updateSurveyRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/surveyModuleSlice';

// svg icons
import Add from '../../../../../../assets/svg/common/add_1.svg';
import Add1 from '../../../../../../assets/svg/survey/add.svg';
import DownArrow from '../../../../../../assets/svg/survey/down_arrow.svg';
import Close1 from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';

// custom components
import {useTranslation} from 'react-i18next';
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import CustomDropdown from '../../../../../../components/dropdown';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import IntimationText from '../../../../../../components/intimationText';
import {showToast} from '../../../../../../components/toastMessage';
import {validateEmptyField} from '../../../../../../utility/inputValidations';

interface QuestionType {
  question: string;
  inputType: string;
  isActive: string;
  options: string[];
  id: string;
}

const Diffusion_CreateSurvey: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_CreateSurvey_FieldOfficerRouteProp>();
  const preFillData = route?.params?.data;
  const isEdit = route?.params?.isEdit;
  const {t} = useTranslation();

  // state
  const surveyList = [
    {label: 'Demographics Information', value: 'demographic_survey'},
    {label: 'Pre Survey', value: 'pre_survey'},
    {label: 'Post Survey', value: 'post_survey'},
    {label: 'Post 3 Month Survey', value: 'post_3_month_survey'},
    // {label: 'Consent Of Survey', value: 'consent_of_survey'},
  ];
  const inputList = [
    {label: 'Text Input', value: 'text_input'},
    {label: 'Number Input', value: 'number_input'},
    {label: 'Email Input', value: 'email_input'},
    {label: 'Mobile Number Input', value: 'mobile_input'},
    {label: 'URL Input', value: 'url_input'},
    {label: 'Date Input', value: 'date_input'},
    {label: 'Date & Time Input', value: 'date_and_time_input'},
    {label: 'Text Area', value: 'text_area'},
    {label: 'Check Box - Single select', value: 'checkbox_single_select'},
    {label: 'Check Box - Multi select', value: 'checkbox_multi_select'},
    {
      label: 'Check Box - Single select with text input',
      value: 'checkbox_single_select_with_text_input',
    },
    {label: 'Radio Button', value: 'radio_button'},
    {label: 'Drop down', value: 'drop_down'},
    // {label: 'Range slider', value: 'range_slider'},
    // {label: 'File upload', value: 'file_upload'},
  ];
  const isActiveList = [
    {label: 'Active', value: '1'},
    {label: 'In Active', value: '2'},
  ];
  const [surveyName, setSurveyName] = useState('');
  const [surveyType, setSurveyType] = useState('');
  const [errors, setErrors] = useState({
    surveyName: '',
    surveyType: '',
  });
  const [questions, setQuestions] = useState<QuestionType[]>([
    {
      question: '',
      inputType: '',
      isActive: '',
      options: ['', ''],
      id: '',
    },
  ]);
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);

  const getSurvey = async () => {
    dispatch(
      getSurveyRequest({
        data: {id: preFillData?.id},
        async callBack(response: any) {
          setSurveyName(response?.title ?? '');
          setSurveyType(response?.surveyType ?? '');
          const updatedQuestions = response?.questions.map((item: any) => {
            let isActiveValue = '';
            if (item?.active === true) {
              isActiveValue = '1';
            } else if (item?.active === false) {
              isActiveValue = '2';
            }
            return {
              question: item?.fieldName ?? '',
              inputType: item?.fieldType ?? '',
              isActive: isActiveValue,
              options: [
                'checkbox_single_select',
                'checkbox_multi_select',
                'checkbox_single_select_with_text_input',
                'radio_button',
                'drop_down',
                'range_slider',
              ].includes(item?.fieldType)
                ? item?.inputType?.split(',').map((item: any) => item.trim())
                : ['', ''],
              id: item?.id,
            };
          });
          setQuestions(updatedQuestions);
        },
        async errCallBack(error: any) {
          console.error('Error fetching surveys:', error);
          navigation.goBack();
        },
      }),
    );
  };

  const setInputType = (index: number) => {
    setQuestions(prev => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        options: ['', ''],
      };
      return updated;
    });
  };

  const handleInputChange = (index: number, key: string, value: string) => {
    setQuestions(prevQuestions =>
      prevQuestions.map((question, i) =>
        i === index ? {...question, [key]: value} : question,
      ),
    );
  };

  const addOptions = (index: number) => {
    setQuestions(prev => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        options: [...(updated[index].options || []), ''],
      };
      return updated;
    });
  };

  const updateOption = (qIndex: number, optIndex: number, value: string) => {
    setQuestions(prev => {
      const updated = [...prev];
      updated[qIndex].options[optIndex] = value;
      return updated;
    });
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        question: '',
        inputType: '',
        isActive: '',
        options: ['', ''],
        id: '',
      },
    ]);
  };

  const getOptionLabel = (inputType: string) => {
    switch (inputType) {
      case 'checkbox_single_select':
        return 'Checkbox Content';
      case 'checkbox_multi_select':
        return 'Checkbox Content';
      case 'checkbox_single_select_with_text_input':
        return 'Checkbox With Text Input Content';
      case 'radio_button':
        return 'Radio Button Content';
      case 'drop_down':
        return 'Dropdown Content';
      case 'range_slider':
        return 'Range Slider Options';
      default:
        return '';
    }
  };

  const handleSubmit = useCallback(() => {
    const isValid = Object.values(errors).every(value => value === '');
    if (surveyName === '' || surveyType === '') {
      return showToast('error', 'Please fill all mandatory fields', '');
    }

    if (!isValid) {
      showToast('error', 'Please fill all mandatory fields', '');
      return;
    }

    const isValidQuestions =
      questions?.filter(
        item =>
          item.question.trim() !== '' &&
          item.inputType.trim() !== '' &&
          item.isActive.trim() !== '',
      ) || [];

    if (isValidQuestions.length === 0) {
      showToast('error', 'Please add at least one valid question', '');
      return;
    }

    const isNotValidQuestions =
      questions?.filter(
        item =>
          item.question.trim() === '' &&
          item.inputType.trim() === '' &&
          item.isActive.trim() === '',
      ) || [];

    if (isNotValidQuestions.length > 0) {
      showToast('error', 'Please fill all questions', '');
      return;
    }

    const payload = {
      title: surveyName,
      surveyType: surveyType,
      questions: isValidQuestions?.map((item, index) => {
        let isActiveValue;
        if (item.isActive == '1') {
          isActiveValue = true;
        } else if (item.isActive == '2') {
          isActiveValue = false;
        } else {
          isActiveValue = '';
        }
        return {
          questionTitle: `question ${index + 1}`,
          fieldName: item.question,
          fieldType: item.inputType,
          inputType: [
            'checkbox_single_select',
            'checkbox_multi_select',
            'checkbox_single_select_with_text_input',
            'radio_button',
            'drop_down',
            'range_slider',
          ].includes(item.inputType)
            ? item?.options?.map((item: string) => item).join(', ')
            : '',
          active: isActiveValue,
        };
      }),
    };
    dispatch(
      createSurveyRequest({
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
  }, [errors, surveyType, surveyName, questions]);

  const handleEdit = useCallback(() => {
    const isValid = Object.values(errors).every(value => value === '');
    if (!isValid) {
      showToast('error', 'Please fill all mandatory fields', '');
      return;
    }

    if (surveyName === '' || surveyType === '') {
      return showToast('error', 'Please fill all mandatory fields', '');
    }

    const isValidQuestions =
      questions?.filter(
        item =>
          item.question.trim() !== '' &&
          item.inputType.trim() !== '' &&
          item.isActive.trim() !== '',
      ) || [];

    if (isValidQuestions.length === 0) {
      showToast('error', 'Please add at least one valid question', '');
      return;
    }

    const payload = {
      title: surveyName,
      surveyType: surveyType,
      questions: isValidQuestions?.map((item, index) => {
        let isActiveValue;
        if (item.isActive == '1') {
          isActiveValue = true;
        } else if (item.isActive == '2') {
          isActiveValue = false;
        } else {
          isActiveValue = '';
        }
        return {
          questionTitle: `question ${index + 1}`,
          fieldName: item.question,
          fieldType: item.inputType,
          inputType: [
            'checkbox_single_select',
            'checkbox_multi_select',
            'checkbox_single_select_with_text_input',
            'radio_button',
            'drop_down',
            'range_slider',
          ].includes(item.inputType)
            ? item?.options.map((item: string) => item).join(', ')
            : '',
          active: isActiveValue,
          id: parseInt(item?.id) || '',
        };
      }),
    };
    console.log('payload', payload);

    dispatch(
      updateSurveyRequest({
        data: payload,
        id: preFillData?.id,
        async callBack(response: any) {
          setIsUpdateSuccessModalVisible(true);
        },
        async errCallBack(error: any) {
          console.log('error', error);
          showToast('error', error, '');
        },
      }),
    );
  }, [errors, surveyType, surveyName, questions]);

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };

  useEffect(() => {
    if (preFillData) {
      if (isEdit) {
        getSurvey();
      } else {
        try {
          setSurveyName('');
          let surveyTypeValue = '';
          if (preFillData?.surveyType === 'Demographics Information') {
            surveyTypeValue = 'demographic_survey';
          } else if (preFillData?.surveyType === 'Pre Survey') {
            surveyTypeValue = 'pre_survey';
          } else if (preFillData?.surveyType === 'Post Survey') {
            surveyTypeValue = 'post_survey';
          } else if (preFillData?.surveyType === 'Post 3 Month Survey') {
            surveyTypeValue = 'post_3_month_survey';
            // } else if (preFillData?.surveyType === 'Consent Of Survey') {
            //   surveyTypeValue = 'consent_of_survey';
          }
          setSurveyType(surveyTypeValue);
          const updatedQuestions = preFillData?.questions?.map((item: any) => {
            return {
              question: item?.fieldName ?? '',
              inputType: item?.fieldType ?? '',
              isActive: item?.active == 'Active' ? '1' : '2',
              options: [
                'checkbox_single_select',
                'checkbox_multi_select',
                'checkbox_single_select_with_text_input',
                'radio_button',
                'drop_down',
                'range_slider',
              ].includes(item?.fieldType)
                ? item?.inputType?.split(',').map((item: any) => item.trim())
                : ['', ''],
              id: '',
            };
          });
          setQuestions(updatedQuestions);
        } catch (error) {
          console.error('Error fetching surveys:', error);
          navigation.goBack();
        }
      }
    }
  }, [preFillData]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={isEdit ? 'Edit Survey' : 'Create Survey'}
          navigation={navigation}
        />
      }
      bodyChildren={
        <View style={{flex: 1}}>
          <KeyboardAwareScrollView
            style={styles.container}
            contentContainerStyle={styles.bodyContentContainer}
            extraScrollHeight={0}
            keyboardShouldPersistTaps="handled"
            enableOnAndroid={true}>
            <View>
              <InputField
                isRequired
                label="Survey Name"
                editable={!isEdit}
                placeholder="Survey Name"
                placeholderTextColor={COLORS.gray_1}
                value={surveyName}
                error={errors?.surveyName ? errors?.surveyName : ''}
                onChange={value => {
                  setSurveyName(value);
                  setErrors(prev => ({
                    ...prev,
                    surveyName: validateEmptyField(value, t),
                  }));
                }}
              />

              <CustomDropdown
                isRequired
                disable={isEdit}
                label="Survey Type"
                placeholder="Select Survey Type"
                data={surveyList}
                containerStyle={
                  errors.surveyType ? {borderColor: COLORS.primary} : {}
                }
                value={surveyType}
                onChange={item => {
                  setSurveyType(item?.value);
                  setErrors(prev => ({
                    ...prev,
                    surveyType: validateEmptyField(item?.value, t),
                  }));
                }}
                rightIcon={<DownArrow />}
              />
              <IntimationText
                message={errors?.surveyType ? errors?.surveyType : ''}
                type="error"
              />
              {/* questions */}
              {questions.map((q, qIndex) => (
                <View style={styles.questionContainer} key={qIndex?.toString()}>
                  {qIndex > 0 && (
                    <TouchableOpacity
                      onPress={() => {
                        setQuestions(prevQuestions =>
                          prevQuestions.filter((_, index) => index !== qIndex),
                        );
                      }}
                      hitSlop={15}
                      style={{alignSelf: 'flex-end'}}>
                      <Close1 />
                    </TouchableOpacity>
                  )}

                  <InputField
                    label={`Question ${qIndex + 1}`}
                    placeholder="Enter Question"
                    placeholderTextColor={COLORS.gray_1}
                    value={questions[qIndex].question}
                    onChange={value =>
                      handleInputChange(qIndex, 'question', value)
                    }
                  />

                  <CustomDropdown
                    label="Input Type"
                    placeholder="Select Input Type"
                    data={inputList}
                    value={questions[qIndex].inputType}
                    onChange={item => {
                      handleInputChange(qIndex, 'inputType', item?.value);
                      setInputType(qIndex);
                    }}
                    rightIcon={<DownArrow />}
                  />

                  <CustomDropdown
                    label="Active/Inactive"
                    placeholder="Select Active/Inactive"
                    data={isActiveList}
                    value={questions[qIndex].isActive}
                    onChange={item => {
                      handleInputChange(qIndex, 'isActive', item?.value);
                    }}
                    rightIcon={<DownArrow />}
                  />

                  {[
                    'checkbox_single_select',
                    'checkbox_multi_select',
                    'checkbox_single_select_with_text_input',
                    'radio_button',
                    'drop_down',
                    'range_slider',
                  ].includes(q.inputType) && (
                    <View>
                      <View style={styles.optionContainer}>
                        <Text style={styles.labelStyle}>
                          {getOptionLabel(q.inputType)}
                        </Text>
                        <TouchableOpacity
                          style={styles.addDropdownOption}
                          onPress={() => addOptions(qIndex)}>
                          <Add1 width={20} height={20} />
                          <Text style={styles.add}>Add</Text>
                        </TouchableOpacity>
                      </View>

                      {/* Options */}
                      {q.options.map((option, optIndex) => (
                        <InputField
                          key={optIndex?.toString()}
                          placeholder={`Option ${optIndex + 1}`}
                          placeholderTextColor={COLORS.gray_1}
                          value={option}
                          onChange={value =>
                            updateOption(qIndex, optIndex, value)
                          }
                        />
                      ))}
                    </View>
                  )}
                </View>
              ))}

              {/* Add New Question */}
              <View style={styles.addQuestionContainer}>
                <TouchableOpacity
                  activeOpacity={0.5}
                  style={styles.addQuestion}
                  onPress={() => addQuestion()}>
                  <Add />
                  <Text style={styles.addQuestionStyle}>Add Question</Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAwareScrollView>
          <View style={styles.btnContainer}>
            <Button
              label={isEdit ? 'Update Survey' : 'Save Survey'}
              onPress={() => {
                setErrors({
                  surveyName: validateEmptyField(surveyName, t),
                  surveyType: validateEmptyField(surveyType, t),
                });
                if (isEdit) {
                  handleEdit();
                } else {
                  handleSubmit();
                }
              }}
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
                {isEdit
                  ? 'Survey Has Been Updated Successfully'
                  : 'Survey Has Been Created Successfully'}
              </Text>
              <View style={styles.modalFooter}>
                <Button label={'Close'} onPress={() => handleClose()} />
              </View>
            </View>
          </CrazyModal>
        </View>
      }
    />
  );
};

export default Diffusion_CreateSurvey;
