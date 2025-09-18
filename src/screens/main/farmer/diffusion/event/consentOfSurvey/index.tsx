import moment from 'moment';
import React, {useState} from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import DateTimePickerModal from 'react-native-modal-datetime-picker';
import ActionField from '../../../../../../components/actionField';
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import {COLORS} from '../../../../../../themes';

import {styles} from './styles';

import {useDispatch} from 'react-redux';
import CrazyModal from '../../../../../../components/crazyModal';
import {showToast} from '../../../../../../components/toastMessage';
import {submitConsentOfSurveyRequest} from '../../../../../../redux/slices/main/farmer/diffusion/surveyModuleSlice';

import Close from '../../../../../../assets/svg/common/close.svg';
import Calendar from '../../../../../../assets/svg/event/calendar_1.svg';
import Success from '../../../../../../assets/svg/training/dashboard/successLarge.svg';
import {useAppSelector} from '../../../../../../redux/hooks';

const ConsentOfSurvey: React.FC = ({navigation, route}: any) => {
  const dispatch = useDispatch();
  const {eventDetails} = route.params;
  const {farmerDetails} = useAppSelector(state => state?.home);

  const [name, setName] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateSelected, setDateSelected] = useState<Date | undefined>(
    new Date(),
  );
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const onPressSubmit = () => {
    submitConsentOfSurvey();
  };

  const onChangeDate = (selectedDate: Date | undefined) => {
    if (selectedDate) {
      setDateSelected(selectedDate);
    }
    setShowDatePicker(false);
  };
  const hideDatePicker = () => {
    setShowDatePicker(false);
  };
  const submitConsentOfSurvey = () => {
    setIsLoading(true);
    const payLoad = {
      eventId: eventDetails?.id,
      consentOfSurveyId: 74,
      participantId: parseInt(farmerDetails.id),
      name: name,
      date: moment(dateSelected).format('YYYY-MM-DD'),
    };

    dispatch(
      submitConsentOfSurveyRequest({
        data: payLoad,
        async callBack(response: any) {
          console.log('response', response);
          setIsModalVisible(true);
          setIsLoading(false);
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
          setIsLoading(false);
        },
      }),
    );
  };

  const onSuccessPress = () => {
    setIsModalVisible(false);
    route.params?.onSuccess?.(true);
    navigation.goBack();
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={'Fill Consent of survey'}
          navigation={navigation}
        />
      }
      bodyChildren={
        <>
          <ScrollView style={styles.container}>
            <View style={{paddingBottom: 100}}>
              <Text style={styles.header}>PARTICIPANT INFORMATION SHEET</Text>
              <Text style={styles.subHeader}>Study Title</Text>
              <Text style={styles.text}>
                The Effectiveness of Good Agricultural Practices (GAP) Awareness
                Training among Independent Oil Palm Smallholders
              </Text>
              <Text style={styles.subHeader}>Purpose of the Study</Text>
              <Text style={styles.text}>
                This study aims to evaluate the effectiveness of the GAP
                awareness training program among independent oil palm
                smallholders. It seeks to understand how the program influences
                participants’ knowledge, attitudes, and practices related to
                sustainable agriculture.
              </Text>
              <Text style={styles.subHeader}>
                How the Study Will Be Conducted
              </Text>
              <Text style={styles.text}>
                Participants will attend a training session on Good Agricultural
                Practices (GAP) and complete sets of questionnaires before and
                after the training. After three months, participants will be
                contacted again to complete a follow-up questionnaire to assess
                long-term impacts. Each questionnaire will take approximately
                10–15 minutes to complete.
              </Text>
              <Text style={styles.subHeader}>Benefits and Risks</Text>
              <Text style={styles.text}>
                Participants will gain a better understanding of GAP, which may
                help improve the management of their oil palm farms. This study
                will also support the improvement of future training programs
                for other smallholders. There are no significant risks
                associated with participating, and all information provided will
                remain confidential.
              </Text>
              <Text style={styles.subHeader}>Voluntary Participation</Text>
              <Text style={styles.text}>
                Participation in this study is completely voluntary.
                Participants may withdraw at any time without any consequences.
                If a participant withdraws, the information they provided will
                be excluded from the study.
              </Text>
              <Text style={styles.subHeader}>
                Confidentiality and Data Retention
              </Text>
              <Text style={styles.text}>
                All information provided by participants will be handled
                confidentially and used only for research and analysis by the
                research team. Participant identities will not be disclosed in
                any reports or publications. Each participant will be assigned a
                unique ID number to record responses without using their real
                name. Personal information will only be accessed by the research
                team and used for follow-up purposes. Data may be shared with
                third parties for research or reporting, but only ID numbers
                will be shared. No names or identifying information will be
                disclosed. All data will be stored securely in a protected
                system.
              </Text>

              <Text style={styles.subHeader}>Further Inquiries</Text>
              <Text style={styles.text}>
                If you have any questions about this study, please contact the
                Research Officer or the ASB Institutional Evaluation Committee.
              </Text>

              <Text style={styles.subHeader}>Dr Nursyakirah Abd Manap</Text>
              <Text style={styles.text}>
                Research Officer Centre for Smallholder Sustainability (CSS)
                Asia School of Business 11, Jalan Dato' Onn, 50480 Kuala Lumpur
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
                To participate in this study, you are advised to sign this
                consent form.
              </Text>
              <Text style={styles.text}>
                By signing below, I confirm the following:
              </Text>

              <Text style={[styles.text, styles.points]}>
                {`1. I understand the scope of the study being conducted.\n 2. I am satisfied with all questions asked and my involvement in the study.\n 3. I voluntarily agree to participate in this study, follow all procedures, and provide information as requested by the researchers.\n 4. I understand that I may withdraw from the study at any time without providing a reason.\n 5. I have received a copy ofthe Participant Information Sheet and the Participant Consent Form.\n 6. Except in cases of negligence or intentional misconduct by the researchers, I release the researchers and Asia School of Business from any liability related to my participation in the study. I also agree not to hold the researchers responsible for any harm or loss that may occur during my participation.\n 7. I have read and understood all terms and conditions regarding my participation in this study.`}
              </Text>
              <Text style={styles.subHeader}>
                I have read the above statement, understood, and voluntarily
                signed this form.
              </Text>

              <InputField
                label="Name"
                placeholder="Enter Name"
                placeholderTextColor={COLORS.gray_1}
                value={name}
                onChange={value => {
                  const trimmedValue = value
                    ?.replace(/^\s+/, '')
                    .replace(/\s{2,}/g, ' ');
                  const nameString = trimmedValue.replace(/[^A-Za-z\s]/g, '');
                  setName(nameString);
                }}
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
            <DateTimePickerModal
              pickerStyleIOS={{
                alignSelf: 'center',
              }}
              isVisible={showDatePicker}
              mode="date"
              onConfirm={onChangeDate}
              onCancel={hideDatePicker}
              date={dateSelected || new Date()}
              display="inline"
            />
          </ScrollView>
          <Button
            disabled={name === '' || isLoading}
            label="Submit"
            onPress={onPressSubmit}
            buttonStyle={styles.button}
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
          {isLoading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color={COLORS.primary} />
            </View>
          )}
        </>
      }
    />
  );
};

export default ConsentOfSurvey;
