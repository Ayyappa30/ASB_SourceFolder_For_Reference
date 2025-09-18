// core
import React from 'react';
import {View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {styles} from './styles';

// types
import {FormType} from '../types';

// svg icons
import AddressActive from '../../../../../assets/svg/tv/trace/traceToPlantation/personalDetails/address_Active.svg';
import AddressInActive from '../../../../../assets/svg/tv/trace/traceToPlantation/personalDetails/address_Inactive.svg';
import OthersActive from '../../../../../assets/svg/tv/trace/traceToPlantation/personalDetails/others_Active.svg';
import OthersInActive from '../../../../../assets/svg/tv/trace/traceToPlantation/personalDetails/others_Inactive.svg';
import PersonalActive from '../../../../../assets/svg/tv/trace/traceToPlantation/personalDetails/personal_Active.svg';

// custom components
import {FormikProps} from 'formik';
import StepForm from '../../../../../components/stepIndicator';
import AddressDetails from './addressDetails';
import OtherDetails from './otherDetails';
import PersonalDetails from './personalDetails';

interface FarmerDetailsProps {
  currentStep: number;
  formik: FormikProps<FormType>;
  participantDetails: any;
  statusOfField: any;
  isCC?: boolean;
}

const TVFarmerDetails: React.FC<FarmerDetailsProps> = ({
  currentStep,
  formik,
  participantDetails,
  statusOfField,
  isCC = false, // Added isCC prop to determine if it's a CC participant
}) => {
  const steps = [
    {
      label: 'Personal',
      key: 'personal',
      activeIcon: <PersonalActive />,
      inActiveIcon: <PersonalActive />,
      completedIcon: <PersonalActive />,
    },
    {
      label: 'Address',
      key: 'address',
      activeIcon: <AddressActive />,
      inActiveIcon: <AddressInActive />,
      completedIcon: <AddressActive />,
    },
    {
      label: 'Others',
      key: 'others',
      activeIcon: <OthersActive />,
      inActiveIcon: <OthersInActive />,
      completedIcon: <OthersActive />,
    },
  ];

  const renderFarmerDetails = (route: number) => {
    switch (route) {
      case 0:
        return (
          <PersonalDetails
            isCC={isCC}
            formik={formik}
            participantDetails={participantDetails}
            statusOfField={statusOfField}
          />
        );
      case 1:
        return (
          <AddressDetails
            isCC={isCC}
            formik={formik}
            statusOfField={statusOfField}
          />
        );
      case 2:
        return (
          <OtherDetails
            isCC={isCC}
            formik={formik}
            statusOfField={statusOfField}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.flex_1}>
      <View style={styles.container}>
        <StepForm steps={steps} currentStep={currentStep} />
      </View>
      <KeyboardAwareScrollView
        style={styles.container_1}
        contentContainerStyle={styles.bodyContentContainer}
        extraScrollHeight={0}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}>
        {renderFarmerDetails(currentStep)}
      </KeyboardAwareScrollView>
    </View>
  );
};

export default TVFarmerDetails;
