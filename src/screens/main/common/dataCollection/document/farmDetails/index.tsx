import React, {useCallback, useState} from 'react';
import {View} from 'react-native';

import {styles} from './styles';
// svg Icons
import ManagementActive from '../../../../../../assets/svg/dataCollection/managementActive.svg';
import ManagementInActive from '../../../../../../assets/svg/dataCollection/managementInActive.svg';

import FarmActive from '../../../../../../assets/svg/dataCollection/basicData.svg';
import CertificationActive from '../../../../../../assets/svg/dataCollection/certificationActive.svg';
import CertificationInActive from '../../../../../../assets/svg/dataCollection/certificationInActive.svg';

import {FormikHelpers, useFormik} from 'formik';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

import {useFocusEffect} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {NavigationHeader} from '../../../../../../components/header';
import StepForm from '../../../../../../components/stepIndicator';
import {showToast} from '../../../../../../components/toastMessage';
import {
  getDataCollectionFarmsByID,
  updateDataCollectionFarmsByID,
} from '../../../../../../redux/slices/main/fieldOfficer/cc/dataCollectionModuleSlice';
import {replaceEmptyStringsWithNull} from '../../../../../../utility/common';
import {initialFarmValues} from '../../intialValues';
import {FarmFormValues} from '../../types';
import BasicDataDetails from './basicDataDetails';
import CertificationDetails from './certificationDetails';
import ManagementDetails from './managementDetails';

type Props = {};
const steps = [
  {
    label: 'Basic Data',
    key: 'basicData',
    activeIcon: <FarmActive />,
    inActiveIcon: <FarmActive />,
    completedIcon: <FarmActive />,
  },
  {
    label: 'Management',
    key: 'management',
    activeIcon: <ManagementActive />,
    inActiveIcon: <ManagementInActive />,
    completedIcon: <ManagementActive />,
  },
  {
    label: 'Certification',
    key: 'certification',
    activeIcon: <CertificationActive />,
    inActiveIcon: <CertificationInActive />,
    completedIcon: <CertificationActive />,
  },
];
const CCDocumentCollectionFarmDetails: React.FC = ({navigation}: any) => {
  const [currentStep, setCurrentStep] = useState(0);
  const dispatch = useDispatch();
  // Types

  // useFormik hook
  const formik = useFormik<FarmFormValues>({
    initialValues: initialFarmValues,
    onSubmit: (
      values: FarmFormValues,
      helpers: FormikHelpers<FarmFormValues>,
    ) => {
      // handle submit
      console.log('Form submitted:', values);
    },
  });
  const getFarmDetails = () => {
    dispatch(
      getDataCollectionFarmsByID({
        id: 1,
        async callBack(response: any) {
          console.log('getCCDataCollectionFarmerListRequest', response);
        },
        async errCallBack(response: any) {
          console.log('errr', response);
        },
      }),
    );
  };
  useFocusEffect(
    useCallback(() => {
      getFarmDetails();
    }, []),
  );
  const callUpdateFarmDetailsAPI = useCallback(
    (payload: any): Promise<boolean> => {
      return new Promise(resolve => {
        const body = replaceEmptyStringsWithNull(payload);
        dispatch(
          updateDataCollectionFarmsByID({
            body: {
              payload: body,
              farmID: 1,
            },
            async callBack(response: any) {
              console.log('callUpdateFarmDetailsAPI response');

              showToast('success', response?.message, '');
              resolve(true); // ✅ Resolves the outer Promise
            },
            async errCallBack(response: any) {
              showToast('error', response, '');
              resolve(false); // ✅ Resolves the outer Promise
            },
          }),
        );
      });
    },
    [currentStep, formik],
  );

  // Function to update form values

  const renderFarmDetails = (route: number) => {
    switch (route) {
      case 0:
        return <BasicDataDetails formik={formik} />;
      case 1:
        return <ManagementDetails formik={formik} />;
      case 2:
        return <CertificationDetails formik={formik} />;
      default:
        return null;
    }
  };

  const handleNextButton = useCallback(() => {
    setCurrentStep(prev => prev + 1);
  }, [currentStep]);

  const handleSaveAsDraftButton = useCallback(async () => {
    if (currentStep == 0) {
      const payload = {
        farms: [
          {
            basicData: formik?.values?.basicData,
          },
        ],
      };
      const apiSuccess = await callUpdateFarmDetailsAPI(payload);
      if (!apiSuccess) return;
    }

    if (currentStep == 1) {
      const payload = {
        farms: [
          {
            basicData: formik?.values?.management,
          },
        ],
      };

      const apiSuccess = await callUpdateFarmDetailsAPI(payload);
      if (!apiSuccess) return;
    }
    if (currentStep == 2) {
      const payload = {
        farms: [
          {
            basicData: formik?.values?.certification,
          },
        ],
      };

      const apiSuccess = await callUpdateFarmDetailsAPI(payload);
      if (!apiSuccess) return;
    }

    if (currentStep !== 2) {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep, formik]);

  const handleSubmitButton = () => {
    console.log('submitted');
  };

  const handlePreviousButton = useCallback(() => {
    setCurrentStep(prev => prev - 1);
  }, [currentStep]);

  const renderButton = (route: number) => {
    switch (route) {
      case 0:
        return (
          <>
            <Button
              label="Next"
              onPress={() => {
                handleNextButton();
              }}
              type="outlined"
              buttonStyle={{
                width: '48%',
              }}
            />

            <Button
              label="Save as Draft"
              buttonStyle={{width: '48%'}}
              onPress={() => {
                handleSaveAsDraftButton();
              }}
            />
          </>
        );
      case 1:
        return (
          <>
            <Button
              label="Previous"
              type="outlined"
              buttonStyle={{
                width: '32%',
              }}
              onPress={() => {
                handlePreviousButton();
              }}
            />
            <Button
              label="Next"
              onPress={() => {
                handleNextButton();
              }}
              type="outlined"
              buttonStyle={{
                width: '32%',
              }}
            />
            <Button
              label="Save as draft"
              buttonStyle={{width: '32%'}}
              onPress={() => {
                handleSaveAsDraftButton();
              }}
            />
          </>
        );
      case 2:
        return (
          <>
            <Button
              label="Previous"
              type="outlined"
              buttonStyle={{
                width: '32%',
              }}
              onPress={() => {
                handlePreviousButton();
              }}
            />
            <Button
              label="Save as Draft"
              onPress={() => {
                handleSaveAsDraftButton();
              }}
              type="outlined"
              buttonStyle={{
                width: '32%',
              }}
            />
            <Button
              label="Submit"
              buttonStyle={{width: '32%'}}
              onPress={() => {
                handleSubmitButton();
              }}
            />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title={'Farm Details'} navigation={navigation} />
      }
      bodyChildren={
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
            {renderFarmDetails(currentStep)}
          </KeyboardAwareScrollView>

          <View style={styles.buttonContainer}>
            {renderButton(currentStep)}
          </View>
        </View>
      }
    />
  );
};

export default CCDocumentCollectionFarmDetails;
