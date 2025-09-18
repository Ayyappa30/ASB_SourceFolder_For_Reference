// core
import {t} from 'i18next';
import React, {useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_ManualInviteParticipantRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {
  validateEmail,
  validateEmptyField,
  validateMobileNumber,
} from '../../../../../../utility/inputValidations';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {inviteParticipantRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';

// svg icons
import Add from '../../../../../../assets/svg/common/add_1.svg';
import Close from '../../../../../../assets/svg/common/close.svg';
import Close1 from '../../../../../../assets/svg/training/dashboard/closeIcon.svg';
import SuccessLarge from '../../../../../../assets/svg/training/dashboard/successLarge.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CrazyModal from '../../../../../../components/crazyModal';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import IntimationText from '../../../../../../components/intimationText';
import {showToast} from '../../../../../../components/toastMessage';

const Diffusion_ManualInviteParticipant: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_ManualInviteParticipantRouteProp>();
  const id = route?.params?.id;

  // state
  const [participantDetails, setParticipantDetails] = useState([
    {
      name: '',
      phoneNumber: '',
      emailId: '',
    },
  ]);
  const [error, setError] = useState([
    {
      name: '',
      phoneNumber: '',
      emailId: '',
    },
  ]);
  const [isUpdateSuccessModalVisible, setIsUpdateSuccessModalVisible] =
    useState(false);

  const handleInputChange = (index: number, field: string, value: string) => {
    const updatedFarms: any = [...participantDetails];
    updatedFarms[index][field] = value;
    setParticipantDetails(updatedFarms);

    const updatedError: any = [...error];
    let validationResult;
    if (field === 'phoneNumber') {
      validationResult = validateMobileNumber(value, t);
    } else if (field === 'emailId') {
      validationResult = validateEmail(value, t);
    } else {
      validationResult = validateEmptyField(value, t);
    }
    updatedError[index][field] = validationResult;
    setError(updatedError);
  };

  const removeParticipant = (index: number) => {
    setParticipantDetails(prevFarms => prevFarms.filter((_, i) => i !== index));
  };

  const addParticipant = () => {
    setParticipantDetails([
      ...participantDetails,
      {
        name: '',
        phoneNumber: '',
        emailId: '',
      },
    ]);
    setError([
      ...error,
      {
        name: '',
        phoneNumber: '',
        emailId: '',
      },
    ]);
  };

  const isValid = (): boolean => {
    let isValid = true;
    const newErrors = participantDetails.map(() => ({
      name: '',
      phoneNumber: '',
      emailId: '',
    }));

    participantDetails.forEach((participant, index) => {
      if (!participant.name.trim()) {
        newErrors[index].name = t('name_required');
        isValid = false;
      }
      const mobileError = validateMobileNumber(participant.phoneNumber, t);
      if (mobileError) {
        newErrors[index].phoneNumber = mobileError;
        isValid = false;
      }
      const emailError = validateEmail(participant?.emailId, t);
      if (emailError) {
        newErrors[index].emailId = emailError;
        isValid = false;
      }
    });

    setError(newErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (!isValid()) return;

    const payload = {
      eventId: id,
      participantData: participantDetails.map(item => ({
        participantName: item.name,
        participantMobileNumber: item.phoneNumber,
        participantEmail: item.emailId,
      })),
    };
    dispatch(
      inviteParticipantRequest({
        data: payload,
        async callBack(response: any) {
          setIsUpdateSuccessModalVisible(true);
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  };

  const handleClose = () => {
    setIsUpdateSuccessModalVisible(false);
    navigation.goBack();
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={'Invite Participant'}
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
              {participantDetails.map((Participant, index) => (
                <View key={index?.toString()}>
                  <View style={styles.farmerHeaderContainer}>
                    <Text style={styles.farmerTitle}>{`Participant No:${
                      index + 1
                    }`}</Text>
                    {participantDetails?.length > 1 && (
                      <TouchableOpacity
                        hitSlop={15}
                        activeOpacity={0.5}
                        onPress={() => removeParticipant(index)}>
                        <Close height={20} width={20} />
                      </TouchableOpacity>
                    )}
                  </View>

                  <InputField
                    maxLength={50}
                    label="Name"
                    isRequired
                    placeholder="Name"
                    placeholderTextColor={COLORS.gray_1}
                    value={Participant.name}
                    onChange={value => handleInputChange(index, 'name', value)}
                  />
                  <IntimationText message={error[index]?.name} type={'error'} />

                  <InputField
                    maxLength={11}
                    label="Contact Number"
                    isRequired
                    placeholder="Contact Number"
                    keyboardType="numeric"
                    placeholderTextColor={COLORS.gray_1}
                    value={Participant.phoneNumber}
                    onChange={value => {
                      let cleaned = value.replace(/\D/g, '');

                      const maxLength = 11;

                      if (cleaned.length > maxLength) return;

                      handleInputChange(index, 'phoneNumber', cleaned);
                    }}
                  />
                  <IntimationText
                    message={error[index]?.phoneNumber}
                    type={'error'}
                  />

                  <InputField
                    maxLength={50}
                    label="Email ID"
                    isRequired
                    keyboardType="email-address"
                    placeholder="Email ID"
                    placeholderTextColor={COLORS.gray_1}
                    value={Participant.emailId}
                    onChange={value =>
                      handleInputChange(index, 'emailId', value?.toLowerCase())
                    }
                  />
                  <IntimationText
                    message={error[index]?.emailId}
                    type={'error'}
                  />
                </View>
              ))}

              <View style={styles.addBtnContainer}>
                <TouchableOpacity
                  activeOpacity={0.5}
                  style={styles.addBtn}
                  onPress={() => addParticipant()}>
                  <Add />
                  <Text style={FONTS.txtStyleFuturaMedium(16, COLORS.primary)}>
                    Add Participant
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAwareScrollView>
          <View style={styles.buttonContainer}>
            <Button label="Send Invite" onPress={() => handleSubmit()} />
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
                Invitation Has Been Sent Successfully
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

export default Diffusion_ManualInviteParticipant;
