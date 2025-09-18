// core
import {types} from '@react-native-documents/picker';
import React, {useEffect, useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  FieldOfficer_EditProfileRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {formatString} from '../../../../../../utility/common';
import {documentPicker} from '../../../../../../utility/documentPicker';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {
  fileUploadRequest,
  getParticipantDropdownListRequest,
} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';
import {
  getCityTownRequest,
  getDistrictStateFromLocation,
  updateProfileRequest,
} from '../../../../../../redux/slices/commonSlice';

// svg icons
import Edit from '../../../../../../assets/svg/training/edit_2.svg';
import PlaceholderProfileImg from '../../../../../../assets/svg/training/placeholderProfileImg.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import CustomDropdown from '../../../../../../components/dropdown';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import {showToast} from '../../../../../../components/toastMessage';

interface ParticipantDetails {
  producerGroup: string;
  auditType: string;
  maturePlants: string;
  HCV: string;
  infrastructureOthers: string;
  totalArea: string;
  percentageOfPlantedArea: string;
  plantingCycleProducerGroup: string;
  noOfPlantsOfAge0to3Years: string;
  noOfPlantsOfAge4to14Years: string;
  noOfPlantsOfAge5to25Years: string;
  noOfPlantsOfAgeupto25Years: string;
  CertifiedTonnageOfFFBProducerGroup: string;
  CertifiedTonnageOfFFBActualTonnage: string;
  CertifiedTonnageOfFFBForecasttonnage: string;
  SurveillanceAuditMillCapacity: string;
  SurveillanceAuditSelectSCCModel: string;
  SurveillanceAuditActual: string;
  SurveillanceAuditForecasttonnage: string;
}


const InternalAuditSupplyBase: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<any>();
  const userDetails = route?.params?.data;

  // State
 const [participantDetails, setParticipantDetails] = useState<ParticipantDetails>({
  producerGroup: userDetails?.producerGroup ?? '',
  auditType: userDetails?.auditType ?? '',
  maturePlants: userDetails?.maturePlants ?? '',
  HCV: userDetails?.HCV ?? '',
  infrastructureOthers: userDetails?.infrastructureOthers ?? '',
  totalArea: userDetails?.totalArea ?? '',
  percentageOfPlantedArea: userDetails?.percentageOfPlantedArea ?? '',
  plantingCycleProducerGroup: userDetails?.plantingCycleProducerGroup ?? '',
  noOfPlantsOfAge0to3Years: userDetails?.noOfPlantsOfAge0to3Years ?? '',
  noOfPlantsOfAge4to14Years: userDetails?.noOfPlantsOfAge4to14Years ?? '',
  noOfPlantsOfAge5to25Years: userDetails?.noOfPlantsOfAge5to25Years ?? '',
  noOfPlantsOfAgeupto25Years: userDetails?.noOfPlantsOfAgeupto25Years ?? '',
  CertifiedTonnageOfFFBProducerGroup: userDetails?.CertifiedTonnageOfFFBProducerGroup ?? '',
  CertifiedTonnageOfFFBActualTonnage: userDetails?.CertifiedTonnageOfFFBActualTonnage ?? '',
  CertifiedTonnageOfFFBForecasttonnage: userDetails?.CertifiedTonnageOfFFBForecasttonnage ?? '',
  SurveillanceAuditMillCapacity: userDetails?.SurveillanceAuditMillCapacity ?? '',
  SurveillanceAuditSelectSCCModel: userDetails?.SurveillanceAuditSelectSCCModel ?? '',
  SurveillanceAuditActual: userDetails?.SurveillanceAuditActual ?? '',
  SurveillanceAuditForecasttonnage: userDetails?.SurveillanceAuditForecasttonnage ?? '',
});
 


  const handleClose = () => {
   
  };



  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Internal Audits" navigation={navigation} />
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
              <View style={styles.imageContainer}>
                <Text style={styles.labelStyle}>Supply Base</Text>
              </View>
              <InputField
                label="Producer Group"
                placeholder="Name"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.producerGroup}
                editable={false}
              />
              <CustomDropdown
                label="Audit Type"
                placeholder="Select Audit"
                data={[]}
                value={participantDetails?.auditType}
                disable={true}
              />

              <InputField
                label="Mature Plants"
                placeholder="Mature Plants"
                placeholderTextColor={COLORS.gray_1}
                value={formatString(participantDetails?.maturePlants)}
                editable={false}
              />

              <InputField
                label="HCV"
                placeholder="HCV"
                placeholderTextColor={COLORS.gray_1}
                value={formatString(participantDetails?.HCV)}
                editable={false}
              />

              <InputField
                label="Infrastructure & Others"
                placeholder="Infrastructure & Others"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.infrastructureOthers}
                editable={false}
              />

              <InputField
                label="Total Area"
                keyboardType="numeric"
                placeholder="Total Area"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.totalArea}
                editable={false}
              />
              <InputField
                label="Percentage of Planted Area"
                placeholder="Enter Blood Group"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.percentageOfPlantedArea}
               editable={false}
              />
              <View style={styles.imageContainer}>
                <Text style={styles.labelStyle}>Planting Cycle</Text>
              </View>

              <InputField
                label="Producer Group"
                placeholder="Enter Producer Group"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.plantingCycleProducerGroup}
               editable={false}
              />

              <InputField
                label="No. Of Plants Of Age 0-3 Years"
                placeholder="No. Of Plants Of Age 0-3 Years"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.noOfPlantsOfAge0to3Years}
               editable={false}
              />
              <InputField
                label="No. Of Plants Of Age 4-14 Years"
                placeholder="No. Of Plants Of Age 4-14 Years"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.noOfPlantsOfAge4to14Years}
               editable={false}
              />
              <InputField
                label="No. Of Plants Of Age 5-25 Years"
                placeholder="No. Of Plants Of Age 5-25 Years"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.noOfPlantsOfAge5to25Years}
               editable={false}
              />
              <InputField
                label="No. Of Plants Of Age > 25 Years"
                placeholder="No. Of Plants Of Age > 25 Years"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.noOfPlantsOfAgeupto25Years}
               editable={false}
              />

              <InputField
                label="Mature Plants"
                placeholder="Mature Plants"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.maturePlants}
               editable={false}
              />

               <View style={styles.imageContainer}>
                <Text style={styles.labelStyle}>Certified Tonnage of FFB [Own Certified Scope]</Text>
              </View>

               <InputField
                label="Producer Group"
                placeholder="Producer Group"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.CertifiedTonnageOfFFBProducerGroup}
               editable={false}
              />
               <InputField
                label="Actual tonnage"
                placeholder="Actual tonnage"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.CertifiedTonnageOfFFBActualTonnage}
               editable={false}
              />
               <InputField
                label="Forecast tonnage"
                placeholder="Forecast tonnage"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.CertifiedTonnageOfFFBForecasttonnage}
               editable={false}
              />

               <View style={styles.imageContainer}>
                <Text style={styles.labelStyle}>Certified Tonnage (Surveillance Audit)</Text>
              </View>

               <InputField
                label="Mill Capacity"
                placeholder="Mill Capacity"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.SurveillanceAuditMillCapacity}
               editable={false}
              />
                 <CustomDropdown
                label="SCC Model"
                placeholder="Select SCC Model"
                data={[]}
                value={participantDetails?.SurveillanceAuditSelectSCCModel}
                disable={true}
              />
              <InputField
                label="Actual"
                placeholder="Actual"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.SurveillanceAuditActual}
               editable={false}
              />
              <InputField
                label="Forecast tonnage"
                placeholder="Forecast tonnage"
                placeholderTextColor={COLORS.gray_1}
                value={participantDetails?.SurveillanceAuditForecasttonnage}
               editable={false}
              />


            </View>
          </KeyboardAwareScrollView>
          <View style={styles.btnContainer}>
            <Button label="Close" onPress={() => handleClose()} />
          </View>
        </View>
      }
    />
  );
};

export default InternalAuditSupplyBase;
