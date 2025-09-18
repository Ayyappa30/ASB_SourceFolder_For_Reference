// core
import {RouteProp, useNavigation} from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import * as React from 'react';

// services

// Constants
import {addEventListener} from '@react-native-community/netinfo';
import {Linking} from 'react-native';
import 'react-native-url-polyfill/auto';
import {useDispatch} from 'react-redux';
import {STRINGS} from '../constants/strings';
import {useAppSelector} from '../redux/hooks';
import {getAuthStates} from '../redux/selectors';
import {
  updateDeepLink,
  updateInitialRouteName,
} from '../redux/slices/authSlice';
import TVBottomTab from './bottomTab';
import {HomeDrawer} from './drawer/home';
import {default as ScreenPath, default as screenPath} from './screenPath';

// Define the navigation stack types
export type RootStackParamList = {
  // common
  onboarding: undefined;
  role_selection: undefined;
  tv_trace_traceToPlantation: {data?: any; type?: string};
  No_InternetScreen: undefined;

  //auth
  // field officer
  login_fieldOfficer: undefined;
  forgotPassword_fieldOfficer: undefined;
  resetPassword_fieldOfficer: undefined;
  biometrics: {screenType: string};

  // farmer
  signup_farmer: undefined;
  createPassword_farmer: undefined;
  login_farmer: undefined;
  forgotPassword_farmer: undefined;
  resetPassword_farmer: undefined;
  profileSubmission_farmer: undefined;
  farmerBottomTab_farmer: undefined;
  diffusionFarmer_Event: undefined;
  farmerEventDetails: {eventData?: any; id?: string};
  farmerEventPoster: undefined;
  farmerSurveyResponse: undefined;
  farmerTrainingList: undefined;
  farmerLseeonView: undefined;
  farmer_Event_AddParticipant: undefined;
  farmerPreSurvey: undefined;
  consentOfSurvey: undefined;

  // cc
  cc_trainingList_farmer: undefined;
  cc_viewLesson_farmer: undefined;
  cc_event_farmer: undefined;
  cc_eventDetails_farmer: {eventData?: any};

  // Main
  home: undefined;
  // changePassword: undefined;
  // settings
  // farmer
  farmer_settings: undefined;
  farmer_changePassword: undefined;

  //field Officer
  fieldOfficer_settings: undefined;
  fieldOfficer_changePassword: undefined;

  //farmer suppport
  farmer_support: undefined;

  // feild Officer Support
  fieldOfficer_support: undefined;

  supportRequestDetails: undefined;
  farmerJourneyList: undefined;

  // profile
  // farmer
  farmer_profile: undefined;
  farmer_editProfile: {data: any};

  // field officer
  fieldOfficer_profile: undefined;
  fieldOfficer_editProfile: {data: any};

  // auth
  // field officer
  codeVerification_fieldOfficer: {data: any};
  //farmer
  fpCodeVerification_farmer: {data: any};
  otpVerification_farmer: {data: any};

  // diffusion
  // field officer
  diffusion_farmerJourneyDetails_fieldOfficer: {data: any};
  diffusion_approvals_fieldOfficer: undefined;
  diffusion_registrationFarmerDetails_fieldOfficer: {data: any};
  diffusion_trainingFarmerDetails_fieldOfficer: {data: any};
  diffusion_addEvent_fieldOfficer: {
    locationValue: any;
    eventDetails: any;
    error: any;
    isEdit?: any;
  };
  diffusion_locationPick_fieldOfficer: {
    getLocation: any;
  };
  diffusion_eventDetails_fieldOfficer: undefined;
  diffusion_event_searchParticipant_fieldOfficer: {
    id: any;
    selectedItems?: any[];
    setSelectedItems?: (val: any[]) => void;
  };
  diffusion_event_uploadFarmer_fieldOfficer: {id: any; inviteParticipant: any};
  diffusion_QRCode_fieldOfficer: undefined;
  diffusion_event_addParticipant_fieldOfficer: {id: any};
  diffusion_manualInviteParticipant_fieldOfficer: {id: any};
  diffusion_trainingParticipantsList_fieldOfficer: undefined;
  diffusion_trainingParticipantsDetails_fieldOfficer: {
    data?: any;
  };
  diffusion_survey_participantDetails_fieldOfficer: {
    data?: any;
    surveyId?: any;
    eventId?: any;
  };
  diffusion_viewSurvey_fieldOfficer: undefined;
  diffusion_createSurvey_fieldOfficer: {
    data?: any;
    isEdit: any;
  };
  diffusion_trainingModuleList_fieldOfficer: undefined;
  diffusion_trainingLessonList_fieldOfficer: {moduleDetails?: any};
  diffusion_viewLesson_fieldOfficer: {id: any; moduleDetails?: any};
  diffusion_attendance_fieldOfficer: undefined;
  diffusion_attendanceParticipantDetails_fieldOfficer: {
    data?: any;
    eventId?: any;
    participandDetails?: any;
  };
  diffusion_training_uploadParticipants_fieldOfficer: {id: any};
  diffusion_training_addParticipant_fieldOfficer: {id: any};
  diffusion_training_searchParticipant_fieldOfficer: {
    id: any;
    selectedItems?: any[];
    setSelectedItems?: (val: any[]) => void;
  };
  diffusion_event_participantDetails_fieldOfficer: {
    data: any;
  };

  diffusion_event_participantDetails_surveyDocument: {
    title?: string;
    eventId?: any;
    id?: any;
    surveyId?: any;
  };
  diffusion_survey_searchParticipant_fieldOfficer: {
    id: any;
    surveyId: any;
    selectedItems?: any[];
    setSelectedItems?: (val: any[]) => void;
  };
  diffusion_training_surveyResponse_fieldOfficer: {
    data?: any;
    activeTabIndex?: number;
  };
  diffusion_training_editLesson_fieldOfficer: {data: any; moduleDetails: any};
  diffusion_eventReportDetails_fieldOfficer: {data: any};
  diffusion_participantDataDetails_fieldOfficer: {data: any};
  diffusion_trainingReportDetails_fieldOfficer: {data: any};
  diffusion_surveyReportDetails_fieldOfficer: {data: any};
  diffusion_viewSurveyReport_fieldOfficer: {
    data: any;
    surveyId: any;
    title: any;
  };
  diffusion_allSurvey_fieldOfficer: undefined;
  diffusion_surveyDetails_fieldOfficer: {data?: any};
  diffusion_survey_qrCode_fieldOfficer: undefined;
  diffusion_shareSurvey_fieldOfficer: {id: any; surveyId: any; share?: boolean};
  diffusion_addSurveyResponse_fieldOfficer: {
    surveyId: any;
    eventId: any;
    surveyData: any;
  };
  diffusion_survey_surveyResponse_fieldOfficer: {data: any};
  diffusion_survey_searchParticipants_fieldOfficer: {id: any};

  // tv
  // field officer
  tv_home: undefined;
  tv_trace_fieldOfficer: undefined;
  tv_participantDetails_fieldOfficer: {
    data?: any;
    type?: string;
  };
  tv_trace_traceToPlantation_fieldOfficer: undefined;
  internetChecker: undefined;
  tv_participantReportDetails_fieldOfficer: {data?: any};
  tv_scoreCardReportDetails_fieldOfficer: {data?: any};
  tv_approvals_participantDetails_fieldOfficer: {data: any};
  tv_participantJourneyDetails_fieldOfficer: {data: any};
  traceToPlantationDocumentDetails: {data: any; type?: string};
  tv_ttpDataReportsDetails_fieldOfficer: {data: undefined};
  tv_documentReportsDetails_fieldOfficer: {data: undefined};
  tv_approvedReportsDetails_fieldOfficer: {data: undefined};

  // cc field officer
  cc_PotentialFieldOfficer: undefined;
  cc_ParticipantDetails: {data?: any};
  cc_DocumentsDeclaration: {data?: any};
  cc_addEvent_fieldOfficer: {
    eventDetails: any;
    isEdit?: any;
  };
  cc_eventDetails_fieldOfficer: {eventData: any};
  cc_qrCode_fieldOfficer: undefined;
  cc_inviteParticipant_fieldOfficer: {data: any};
  cc_eventParticipantsDetails_fieldOfficer: {data: any};
  cc_eventESign_fieldOfficer: {data: any; ccEventId: any};
  CC_Participants_Verification_Participant_Detail: undefined;
  CC_FarmerJourneyDetails: {data: any};
  CC_ApprovalDetail: {data: any; fromDataCollection?: boolean};
  cc_DataCollectionDocument: {data?: any};
  cc_DataCollectionFarmerDetails: {data?: any};
  cc_PotentialDocumentEsign: {data?: any};
  cc_DataCollectionChemicalDetails: {data?: any};
  cc_DocumentExpenseDetails: {data?: any};
  cc_DocumentFFB_Details: {data?: any};
  cc_assessmentDetails_fieldOfficer: {data: any};
  cc_participantDocument_fieldOfficer: {data: any};
  cc_soilVerification_fieldOfficer: {
    participantDetails: any;
    groupDetails: any;
  };
  cc_gqa_fieldOfficer: {participantDetails: any; groupDetails: any};
  cc_ganodermaCensus_fieldOfficer: {participantDetails: any; groupDetails: any};
  CC_DocumentCollection_FarmDetails: undefined;
  CC_DocumentFertilizerDetails: undefined;
  CC_DocumentWorker_Details: undefined;
  cc_farmerAssessment_fieldOfficer: {
    participantDetails: any;
    groupDetails: any;
  };
  cc_farmImprovementPlan_fieldOfficer: {
    participantDetails: any;
    groupDetails: any;
  };
  cc_farmerReportDetails_fieldOfficer: {data: any};
  cc_farmReportDetails_fieldOfficer: {data: any};
  cc_ffbReportDetails_fieldOfficer: {data: any};
  cc_fertilizerReportDetails_fieldOfficer: {data: any};
  cc_chemicalReportDetails_fieldOfficer: {data: any};
  cc_expenseReportDetails_fieldOfficer: {data: any};
  cc_workerReportDetails_fieldOfficer: {data: any};
  cc_trainingReportDetails_fieldOfficer: {data: any};
  cc_premiumCalculationReportDetails_fieldOfficer: {data: any};
  cc_Iplan: undefined;
  cc_trainingLessonList_fieldOfficer: {moduleDetails: any};
  cc_viewLesson_fieldOfficer: {id: any; moduleDetails?: any};
  cc_editLesson_fieldOfficer: {data: any; moduleDetails: any};
  cc_audit_fieldOfficer: undefined;
  cc_internalAudit_report: undefined;
  cc_externalAudit_report: undefined;
  cc_internalAuditSupplyBase: {data: any};

  cc_smallHolderForm: undefined;
  cc_participatoryForm: undefined;
  cc_memberForm: undefined;
};

// =============== Props setup start ===============
// Common
export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// props
export type CodeVerificationFieldOfficerRouteProp = RouteProp<
  RootStackParamList,
  'codeVerification_fieldOfficer'
>;

export type FpCodeVerificationFarmerRouteProp = RouteProp<
  RootStackParamList,
  'fpCodeVerification_farmer'
>;

export type OtpVerificationFarmerRouteProp = RouteProp<
  RootStackParamList,
  'otpVerification_farmer'
>;

// profile
export type FieldOfficer_EditProfileRouteProp = RouteProp<
  RootStackParamList,
  'fieldOfficer_editProfile'
>;

export type Farmer_EditProfileRouteProp = RouteProp<
  RootStackParamList,
  'farmer_editProfile'
>;

export type Diffusion_LocationPickRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_locationPick_fieldOfficer'
>;

export type Diffusion_AddEventRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_addEvent_fieldOfficer'
>;

export type Diffusion_Event_ParticipantDetailsRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_event_participantDetails_fieldOfficer'
>;

export type Diffusion_Event_SurveyDocument = RouteProp<
  RootStackParamList,
  'diffusion_event_participantDetails_surveyDocument'
>;

export type Diffusion_Survey_ParticipantDetailsRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_survey_participantDetails_fieldOfficer'
>;

export type Diffusion_CreateSurvey_FieldOfficerRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_createSurvey_fieldOfficer'
>;

export type Diffusion_TrainingParticipantsDetailsRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_trainingParticipantsDetails_fieldOfficer'
>;

export type Diffusion_TrainingLessonListRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_trainingLessonList_fieldOfficer'
>;

export type Diffusion_AttendanceParticipantDetailsRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_attendanceParticipantDetails_fieldOfficer'
>;

export type Diffusion_EventReportDetailsRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_eventReportDetails_fieldOfficer'
>;

export type Diffusion_ParticipantDataDetailsRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_participantDataDetails_fieldOfficer'
>;

export type Diffusion_TrainingReportDetailsRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_trainingReportDetails_fieldOfficer'
>;

export type Diffusion_SurveyReportsDetailsRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_surveyReportDetails_fieldOfficer'
>;

export type Diffusion_Event_AddParticipantRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_event_addParticipant_fieldOfficer'
>;

export type Diffusion_ManualInviteParticipantRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_manualInviteParticipant_fieldOfficer'
>;
export type BiometricsScreenRouteProp = RouteProp<
  RootStackParamList,
  'biometrics'
>;

export type Diffusion_Event_SearchParticipantRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_event_searchParticipant_fieldOfficer'
>;

export type Diffusion_Training_searchParticipantRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_training_searchParticipant_fieldOfficer'
>;

export type Diffusion_Training_AddParticipantRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_training_addParticipant_fieldOfficer'
>;

export type Diffusion_RegistrationFarmerDetailsRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_registrationFarmerDetails_fieldOfficer'
>;

export type Diffusion_TrainingFarmerDetailsRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_trainingFarmerDetails_fieldOfficer'
>;

export type Diffusion_FarmerJourneyDetailsRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_farmerJourneyDetails_fieldOfficer'
>;

export type Diffusion_ViewLessonRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_viewLesson_fieldOfficer'
>;

export type Diffusion_Event_UploadFarmerRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_event_uploadFarmer_fieldOfficer'
>;

export type Diffusion_Training_UploadParticipantsRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_training_uploadParticipants_fieldOfficer'
>;

export type Diffusion_ShareSurveyRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_shareSurvey_fieldOfficer'
>;

export type Diffusion_SurveyDetailsRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_surveyDetails_fieldOfficer'
>;

export type Diffusion_Training_EditLessonRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_training_editLesson_fieldOfficer'
>;

export type Diffusion_Survey_SearchParticipantRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_survey_searchParticipant_fieldOfficer'
>;

export type Diffusion_AddSurveyResponseRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_addSurveyResponse_fieldOfficer'
>;

export type Diffusion_Survey_SearchParticipantsRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_survey_searchParticipants_fieldOfficer'
>;

export type Diffusion_ViewSurveyReportRouteProp = RouteProp<
  RootStackParamList,
  'diffusion_viewSurveyReport_fieldOfficer'
>;

export type TV_ParticipantDetailsRouteProp = RouteProp<
  RootStackParamList,
  'tv_participantDetails_fieldOfficer'
>;
export type TV_ParticipantDocumentDetailsRouteProp = RouteProp<
  RootStackParamList,
  'traceToPlantationDocumentDetails'
>;

export type TV_ParticipantReportDetailsRouteProp = RouteProp<
  RootStackParamList,
  'tv_participantReportDetails_fieldOfficer'
>;

export type TV_ScoreCardReportDetailsRouteProp = RouteProp<
  RootStackParamList,
  'tv_scoreCardReportDetails_fieldOfficer'
>;

export type TV_Approvals_ParticipantDetailsRouteProp = RouteProp<
  RootStackParamList,
  'tv_approvals_participantDetails_fieldOfficer'
>;

export type TV_ParticipantJourneyDetailsRouteProp = RouteProp<
  RootStackParamList,
  'tv_participantJourneyDetails_fieldOfficer'
>;

export type TV_Trace_TraceToPlantationRouteProp = RouteProp<
  RootStackParamList,
  'tv_trace_traceToPlantation'
>;

export type TV_TTPDataReportsDetailsRouteProp = RouteProp<
  RootStackParamList,
  'tv_ttpDataReportsDetails_fieldOfficer'
>;

export type TV_DocumentReportsDetailsRouteProp = RouteProp<
  RootStackParamList,
  'tv_documentReportsDetails_fieldOfficer'
>;

export type TV_ApprovedReportsDetailsRouteProp = RouteProp<
  RootStackParamList,
  'tv_approvedReportsDetails_fieldOfficer'
>;

// CC Field Officer
export type CC_ParticipantDetailsRouteProps = RouteProp<
  RootStackParamList,
  'cc_ParticipantDetails'
>;

export type CC_DocumentsDeclaration = RouteProp<
  RootStackParamList,
  'cc_DocumentsDeclaration'
>;
export type CC_AddEventRouteProp = RouteProp<
  RootStackParamList,
  'cc_addEvent_fieldOfficer'
>;

export type CC_EventDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_eventDetails_fieldOfficer'
>;

export type CC_InviteParticipantRouteProp = RouteProp<
  RootStackParamList,
  'cc_inviteParticipant_fieldOfficer'
>;

export type CC_EventParticipantsDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_eventParticipantsDetails_fieldOfficer'
>;

export type CC_EventESignRouteProp = RouteProp<
  RootStackParamList,
  'cc_eventESign_fieldOfficer'
>;

export type CC_ApprovalDetailRouteProp = RouteProp<
  RootStackParamList,
  'CC_ApprovalDetail'
>;

export type cc_DataCollectionDocumentRouteProp = RouteProp<
  RootStackParamList,
  'cc_inviteParticipant_fieldOfficer'
>;

export type cc_DataCollectionFarmerDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_DataCollectionFarmerDetails'
>;

export type cc_PotentialDocumentEsignRouteProp = RouteProp<
  RootStackParamList,
  'cc_PotentialDocumentEsign'
>;

export type cc_DataCollectionChemicalDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_DataCollectionChemicalDetails'
>;

export type cc_DocumentExpenseDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_DocumentExpenseDetails'
>;

export type cc_DocumentFFB_DetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_DocumentFFB_Details'
>;

export type CC_AssessmentDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_assessmentDetails_fieldOfficer'
>;

export type CC_ParticipantDocumentRouteProp = RouteProp<
  RootStackParamList,
  'cc_participantDocument_fieldOfficer'
>;

export type CC_SoilVerificationRouteProp = RouteProp<
  RootStackParamList,
  'cc_soilVerification_fieldOfficer'
>;

export type CC_GQARouteProp = RouteProp<
  RootStackParamList,
  'cc_gqa_fieldOfficer'
>;

export type CC_GanodermaCensusRouteProp = RouteProp<
  RootStackParamList,
  'cc_ganodermaCensus_fieldOfficer'
>;

export type CC_FarmerAssessmentRouteProp = RouteProp<
  RootStackParamList,
  'cc_farmerAssessment_fieldOfficer'
>;

export type CC_FarmImprovementPlanRouteProp = RouteProp<
  RootStackParamList,
  'cc_farmImprovementPlan_fieldOfficer'
>;

export type CC_FarmerReportDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_farmerReportDetails_fieldOfficer'
>;

export type CC_FarmReportDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_farmReportDetails_fieldOfficer'
>;

export type CC_FFBReportDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_ffbReportDetails_fieldOfficer'
>;

export type CC_FertilizerReportDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_fertilizerReportDetails_fieldOfficer'
>;

export type CC_ChemicalReportDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_chemicalReportDetails_fieldOfficer'
>;

export type CC_ExpenseReportDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_expenseReportDetails_fieldOfficer'
>;

export type CC_WorkerReportsDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_workerReportDetails_fieldOfficer'
>;

export type CC_TrainingReportDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_trainingReportDetails_fieldOfficer'
>;

export type CC_PremiumCalculationReportDetailsRouteProp = RouteProp<
  RootStackParamList,
  'cc_premiumCalculationReportDetails_fieldOfficer'
>;

export type CC_FarmerJourneyDetailsRouteProp = RouteProp<
  RootStackParamList,
  'CC_FarmerJourneyDetails'
>;
export type CC_AuditRouteProp = RouteProp<
  RootStackParamList,
  'cc_audit_fieldOfficer'
>;

export type CC_TrainingLessonListRouteProp = RouteProp<
  RootStackParamList,
  'cc_trainingLessonList_fieldOfficer'
>;

export type CC_ViewLessonRouteProp = RouteProp<
  RootStackParamList,
  'cc_viewLesson_fieldOfficer'
>;

export type CC_EditLessonRouteProp = RouteProp<
  RootStackParamList,
  'cc_editLesson_fieldOfficer'
>;

// =============== Props setup end ===============

// Define the RouteStack component
export const RouteStack = ({initialRouteName}: {initialRouteName: any}) => {
  const Stack = createNativeStackNavigator<RootStackParamList>();
  const isOfflineRef = React.useRef(false);
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useDispatch();
  const {role} = useAppSelector(state => state.common);

  React.useEffect(() => {
    const unsubscribe = addEventListener(state => {
      const isOffline = !state.isConnected;
      if (isOffline && !isOfflineRef.current) {
        // Navigate to NoInternet screen
        navigation?.navigate('No_InternetScreen');
        isOfflineRef.current = true;
      } else if (!isOffline && isOfflineRef.current) {
        // Go back when internet is restored
        navigation?.goBack();
        isOfflineRef.current = false;
      }
    });

    return () => unsubscribe();
  }, []);

  React.useEffect(() => {
    const handleURL = async (url: string | null) => {
      if (role !== STRINGS.farmer) return;
      if (!url) return;
      // Parse URL manually since Linking.parse doesn't exist
      const parseURL = (urlString: string) => {
        try {
          const urlObj = new URL(urlString);
          const path = urlObj.pathname.startsWith('/')
            ? urlObj.pathname.slice(1)
            : urlObj.pathname;
          console.log('queryParams', path);

          return {path};
        } catch (error) {
          console.error('Error parsing URL:', error);
          return {path: '', queryParams: {}};
        }
      };

      const parsed = parseURL(url);
      const path = parsed.path ?? '';

      // EXAMPLE LOGIC: detect URL pattern manually
      if (path.startsWith('event/')) {
        const eventId = path.split('/')[2];

        let {accessToken}: any = getAuthStates();
        console.log(
          "userType === 'farmer' && accessToken",
          // userType === 'farmer',
          accessToken,
          eventId,
        );
        dispatch(updateDeepLink(eventId));
        if (accessToken) {
          dispatch(updateInitialRouteName('farmerBottomTab_farmer'));
          navigation.reset({
            index: 0,
            routes: [{name: 'farmerBottomTab_farmer'}],
          });
        } else {
          navigation.navigate('login_farmer');
        }
      }

      // You can also handle other routes like:
      else if (path.startsWith('survey/')) {
        const surveyId = path.split('/')[1];
        navigation.navigate('diffusion_surveyDetails_fieldOfficer', {
          data: {id: surveyId},
        });
      }

      // Add more path checks here as needed
      else {
        console.warn('Unknown path:', path);
        // optionally navigate to a fallback screen
      }
    };

    const onReceiveURL = ({url}: {url: string}) => handleURL(url);

    // Initial app open
    const init = async () => {
      const initialUrl = await Linking.getInitialURL();
      if (initialUrl) await handleURL(initialUrl);
    };

    init();
    const sub = Linking.addEventListener('url', onReceiveURL);

    return () => sub.remove();
  }, []);

  return (
    <Stack.Navigator
      initialRouteName={initialRouteName}
      screenOptions={{gestureEnabled: true, headerShown: false}}>
      {/* Common Screens */}
      <Stack.Screen name="onboarding" component={ScreenPath?.Onboarding} />
      <Stack.Screen
        name="role_selection"
        component={ScreenPath?.RoleSelection}
      />
      <Stack.Screen
        name="tv_trace_traceToPlantation"
        component={ScreenPath?.TV_Trace_TraceToPlantation}
      />
      <Stack.Screen
        name="No_InternetScreen"
        component={ScreenPath?.No_InternetScreen}
      />

      {/* Auth Screens */}
      {/* Field Officer */}
      <Stack.Screen
        name="login_fieldOfficer"
        component={ScreenPath?.Login_FieldOfficer}
      />
      <Stack.Screen name="biometrics" component={ScreenPath?.Biometrics} />
      <Stack.Screen
        name="forgotPassword_fieldOfficer"
        component={ScreenPath?.ForgotPassword_FieldOfficer}
      />
      <Stack.Screen
        name="codeVerification_fieldOfficer"
        component={ScreenPath?.CodeVerification_FieldOfficer}
      />
      <Stack.Screen
        name="resetPassword_fieldOfficer"
        component={ScreenPath?.ResetPassword__FieldOfficer}
      />
      {/* Farmer */}
      <Stack.Screen
        name="signup_farmer"
        component={ScreenPath?.Signup_Farmer}
      />
      <Stack.Screen
        name="otpVerification_farmer"
        component={ScreenPath?.OtpVerification_Farmer}
      />
      <Stack.Screen
        name="createPassword_farmer"
        component={ScreenPath?.CreatePassword_Farmer}
      />
      <Stack.Screen name="login_farmer" component={ScreenPath?.Login_Farmer} />
      <Stack.Screen
        name="forgotPassword_farmer"
        component={ScreenPath?.ForgotPassword_Farmer}
      />
      <Stack.Screen
        name="fpCodeVerification_farmer"
        component={ScreenPath?.FPCodeVerification_Farmer}
      />
      <Stack.Screen
        name="resetPassword_farmer"
        component={ScreenPath?.ResetPassword_Farmer}
      />
      <Stack.Screen
        name="profileSubmission_farmer"
        component={ScreenPath?.ProfileSubmission_Farmer}
      />

      <Stack.Screen
        name="farmerBottomTab_farmer"
        component={ScreenPath?.FarmerBottomTab}
      />

      <Stack.Screen
        name="diffusionFarmer_Event"
        component={ScreenPath?.DiffusionFarmer_Event}
      />

      <Stack.Screen
        name="farmerEventDetails"
        component={ScreenPath?.FarmerEventDetails}
      />
      <Stack.Screen
        name="farmerEventPoster"
        component={ScreenPath?.EventPoster}
      />
      <Stack.Screen
        name="farmerSurveyResponse"
        component={ScreenPath?.SurveyResponse}
      />
      <Stack.Screen
        name="farmerTrainingList"
        component={ScreenPath?.TrainingList}
      />
      <Stack.Screen
        name="farmerLseeonView"
        component={ScreenPath?.FarmerLseeonView}
      />
      <Stack.Screen
        name="farmer_Event_AddParticipant"
        component={ScreenPath?.Farmer_Event_AddParticipant}
      />

      <Stack.Screen
        name="farmerPreSurvey"
        component={ScreenPath?.FarmerPreSurvey}
      />

      <Stack.Screen
        name="consentOfSurvey"
        component={ScreenPath?.ConsentOfSurvey}
      />
      <Stack.Screen
        name="cc_trainingList_farmer"
        component={ScreenPath?.CC_TrainingList_Farmer}
      />
      <Stack.Screen
        name="cc_viewLesson_farmer"
        component={ScreenPath?.CC_ViewLesson_Farmer}
      />
      <Stack.Screen
        name="cc_event_farmer"
        component={ScreenPath?.CC_Event_Farmer}
      />
      <Stack.Screen
        name="cc_eventDetails_farmer"
        component={ScreenPath?.CC_EventDetails_Farmer}
      />

      {/* Main Screens */}
      <Stack.Screen name="home" component={HomeDrawer} />
      <Stack.Screen
        name="supportRequestDetails"
        component={ScreenPath?.SupportRequestDetails}
      />
      {/* Settings Screens */}
      {/* Farmer */}
      <Stack.Screen
        name="farmer_settings"
        component={ScreenPath?.FarmerSettings}
      />
      {/* ChangePassword Screens */}
      {/* Farmer */}
      <Stack.Screen
        name="farmer_changePassword"
        component={ScreenPath?.FarmerChangePassword}
      />

      {/* Settings Screens */}
      {/* Field Officer */}
      <Stack.Screen
        name="fieldOfficer_settings"
        component={ScreenPath?.FieldOfficerSettings}
      />
      {/* ChangePassword Screens */}
      {/* Field Officer */}
      <Stack.Screen
        name="fieldOfficer_changePassword"
        component={ScreenPath?.FieldOfficerChangePassword}
      />
      {/* Support Screens */}
      {/* Farmer */}
      <Stack.Screen
        name="farmer_support"
        component={ScreenPath?.FarmerSupport}
      />
      {/* Support Screens */}
      {/* Field Officer */}
      <Stack.Screen
        name="fieldOfficer_support"
        component={ScreenPath?.FieldOfficerSupport}
      />

      {/* Profile Screens */}
      {/* Farmer */}
      <Stack.Screen
        name="farmer_profile"
        component={ScreenPath?.Farmer_Profile}
      />
      <Stack.Screen
        name="farmer_editProfile"
        component={ScreenPath?.Farmer_EditProfile}
      />

      {/* field officer */}
      <Stack.Screen
        name="fieldOfficer_profile"
        component={ScreenPath?.FieldOfficer_Profile}
      />
      <Stack.Screen
        name="fieldOfficer_editProfile"
        component={ScreenPath?.FieldOfficer_EditProfile}
      />

      {/* diffusion */}
      {/* field officer */}
      <Stack.Screen
        name="diffusion_farmerJourneyDetails_fieldOfficer"
        component={screenPath?.Diffusion_FarmerJourneyDetails_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_registrationFarmerDetails_fieldOfficer"
        component={ScreenPath?.Diffusion_RegistrationFarmerDetails_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_trainingFarmerDetails_fieldOfficer"
        component={ScreenPath?.Diffusion_TrainingFarmerDetails_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_addEvent_fieldOfficer"
        component={ScreenPath?.Diffusion_AddEvent_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_locationPick_fieldOfficer"
        component={ScreenPath?.Diffusion_LocationPick_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_eventDetails_fieldOfficer"
        component={ScreenPath?.Diffusion_EventDetails_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_event_searchParticipant_fieldOfficer"
        component={ScreenPath?.Diffusion_Event_SearchParticipant_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_event_uploadFarmer_fieldOfficer"
        component={ScreenPath?.Diffusion_Event_UploadFarmer_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_QRCode_fieldOfficer"
        component={ScreenPath?.Diffusion_QRCode_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_event_addParticipant_fieldOfficer"
        component={ScreenPath?.Diffusion_Event_AddParticipant_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_manualInviteParticipant_fieldOfficer"
        component={ScreenPath?.Diffusion_ManualInviteParticipant_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_trainingParticipantsList_fieldOfficer"
        component={ScreenPath?.Diffusion_TrainingParticipantsList_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_trainingParticipantsDetails_fieldOfficer"
        component={
          ScreenPath?.Diffusion_TrainingParticipantsDetails_FieldOfficer
        }
      />
      <Stack.Screen
        name="diffusion_survey_participantDetails_fieldOfficer"
        component={ScreenPath?.Diffusion_Survey_ParticipantDetails_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_viewSurvey_fieldOfficer"
        component={ScreenPath?.Diffusion_ViewSurvey_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_createSurvey_fieldOfficer"
        component={ScreenPath?.Diffusion_CreateSurvey_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_trainingModuleList_fieldOfficer"
        component={ScreenPath?.Diffusion_TrainingModuleList_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_trainingLessonList_fieldOfficer"
        component={ScreenPath?.Diffusion_TrainingLessonList_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_viewLesson_fieldOfficer"
        component={ScreenPath?.Diffusion_ViewLesson_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_attendance_fieldOfficer"
        component={ScreenPath?.Diffusion_Attendance_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_attendanceParticipantDetails_fieldOfficer"
        component={
          ScreenPath?.Diffusion_AttendanceParticipantDetails_FieldOfficer
        }
      />
      <Stack.Screen
        name="diffusion_training_uploadParticipants_fieldOfficer"
        component={
          ScreenPath?.Diffusion_Training_UploadParticipants_FieldOfficer
        }
      />
      <Stack.Screen
        name="diffusion_training_addParticipant_fieldOfficer"
        component={ScreenPath?.Diffusion_Training_AddParticipant_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_training_searchParticipant_fieldOfficer"
        component={
          ScreenPath?.Diffusion_Training_searchParticipant_FieldOfficer
        }
      />
      <Stack.Screen
        name="diffusion_event_participantDetails_fieldOfficer"
        component={ScreenPath?.Diffusion_Event_ParticipantDetails_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_event_participantDetails_surveyDocument"
        component={
          ScreenPath?.Diffusion_Event_ParticipantDetails_SurveyDocument
        }
      />
      <Stack.Screen
        name="diffusion_survey_searchParticipant_fieldOfficer"
        component={ScreenPath?.Diffusion_Survey_SearchParticipant_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_training_surveyResponse_fieldOfficer"
        component={ScreenPath?.Diffusion_Training_SurveyResponse_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_training_editLesson_fieldOfficer"
        component={ScreenPath?.Diffusion_Training_EditLesson_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_eventReportDetails_fieldOfficer"
        component={ScreenPath?.Diffusion_EventReportDetails_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_participantDataDetails_fieldOfficer"
        component={ScreenPath?.Diffusion_ParticipantDataDetails_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_trainingReportDetails_fieldOfficer"
        component={ScreenPath?.Diffusion_TrainingReportDetails_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_surveyReportDetails_fieldOfficer"
        component={ScreenPath?.Diffusion_SurveyReportsDetails_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_viewSurveyReport_fieldOfficer"
        component={ScreenPath?.Diffusion_ViewSurveyReport_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_allSurvey_fieldOfficer"
        component={ScreenPath?.Diffusion_AllSurvey_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_surveyDetails_fieldOfficer"
        component={ScreenPath?.Diffusion_SurveyDetails_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_survey_qrCode_fieldOfficer"
        component={ScreenPath?.Diffusion_Survey_QRCode_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_shareSurvey_fieldOfficer"
        component={ScreenPath?.Diffusion_ShareSurvey_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_addSurveyResponse_fieldOfficer"
        component={ScreenPath?.Diffusion_AddSurveyResponse_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_survey_surveyResponse_fieldOfficer"
        component={ScreenPath?.Diffusion_Survey_SurveyResponse_FieldOfficer}
      />
      <Stack.Screen
        name="diffusion_survey_searchParticipants_fieldOfficer"
        component={ScreenPath?.Diffusion_Survey_SearchParticipants_FieldOfficer}
      />

      {/* tv */}
      {/* field officer */}
      <Stack.Screen name="tv_home" component={TVBottomTab} />
      <Stack.Screen
        name="tv_trace_fieldOfficer"
        component={ScreenPath?.TV_Trace_FieldOfficer}
      />
      <Stack.Screen
        name="tv_participantDetails_fieldOfficer"
        component={ScreenPath?.TV_ParticipantDetails_FieldOfficer}
      />

      <Stack.Screen
        name="tv_participantReportDetails_fieldOfficer"
        component={ScreenPath?.TV_ParticipantReportDetails_FieldOfficer}
      />
      <Stack.Screen
        name="tv_scoreCardReportDetails_fieldOfficer"
        component={ScreenPath?.TV_ScoreCardReportDetails_FieldOfficer}
      />
      <Stack.Screen
        name="tv_approvals_participantDetails_fieldOfficer"
        component={ScreenPath?.TV_Approvals_ParticipantDetails_FieldOfficer}
      />
      <Stack.Screen
        name="tv_participantJourneyDetails_fieldOfficer"
        component={ScreenPath?.TV_ParticipantJourneyDetails_FieldOfficer}
      />
      <Stack.Screen
        name="traceToPlantationDocumentDetails"
        component={ScreenPath?.TraceToPlantationDocumentDetails}
      />
      <Stack.Screen
        name="tv_ttpDataReportsDetails_fieldOfficer"
        component={ScreenPath?.TV_TTPDataReportsDetails_FieldOfficer}
      />
      <Stack.Screen
        name="tv_documentReportsDetails_fieldOfficer"
        component={ScreenPath?.TV_DocumentReportsDetails_FieldOfficer}
      />
      <Stack.Screen
        name="tv_approvedReportsDetails_fieldOfficer"
        component={ScreenPath?.TV_ApprovedReportsDetails_FieldOfficer}
      />

      {/* cc field officer */}
      {/* <Stack.Screen
          name="cc_PotentialFieldOfficer"
          component={ScreenPath?.CC_PotentialFieldOfficer}
        /> */}
      <Stack.Screen
        name="cc_ParticipantDetails"
        component={ScreenPath?.CC_ParticipantDetails}
      />
      <Stack.Screen
        name="cc_DocumentsDeclaration"
        component={ScreenPath?.CC_DocumentsDeclaration}
      />

      <Stack.Screen
        name="cc_addEvent_fieldOfficer"
        component={ScreenPath?.CC_AddEvent_FieldOfficer}
      />
      <Stack.Screen
        name="cc_eventDetails_fieldOfficer"
        component={ScreenPath?.CC_EventDetails_FieldOfficer}
      />
      <Stack.Screen
        name="cc_qrCode_fieldOfficer"
        component={ScreenPath?.CC_QRCode_FieldOfficer}
      />
      <Stack.Screen
        name="cc_inviteParticipant_fieldOfficer"
        component={ScreenPath?.CC_InviteParticipant_FieldOfficer}
      />
      <Stack.Screen
        name="cc_eventParticipantsDetails_fieldOfficer"
        component={ScreenPath?.CC_EventParticipantsDetails_FieldOfficer}
      />
      <Stack.Screen
        name="cc_eventESign_fieldOfficer"
        component={ScreenPath?.CC_EventESign_FieldOfficer}
      />
      <Stack.Screen
        name="CC_Participants_Verification_Participant_Detail"
        component={ScreenPath?.CC_Participants_Verification_Participant_Detail}
      />
      <Stack.Screen
        name="CC_FarmerJourneyDetails"
        component={ScreenPath?.CC_FarmerJourneyDetails}
      />
      <Stack.Screen
        name="CC_ApprovalDetail"
        component={ScreenPath?.CC_ApprovalDetail}
      />
      <Stack.Screen
        name="cc_DataCollectionDocument"
        component={ScreenPath?.CC_DataCollectionDocument}
      />
      <Stack.Screen
        name="cc_DataCollectionFarmerDetails"
        component={ScreenPath?.CC_DataCollectionFarmerDetails}
      />
      <Stack.Screen
        name="cc_PotentialDocumentEsign"
        component={ScreenPath?.CC_PotentialDocumentEsign}
      />
      <Stack.Screen
        name="cc_DataCollectionChemicalDetails"
        component={ScreenPath?.CC_DataCollectionChemicalDetails}
      />
      <Stack.Screen
        name="cc_DocumentExpenseDetails"
        component={ScreenPath?.CC_DocumentExpenseDetails}
      />
      <Stack.Screen
        name="cc_DocumentFFB_Details"
        component={ScreenPath?.CC_DocumentFFB_Details}
      />
      <Stack.Screen
        name="cc_assessmentDetails_fieldOfficer"
        component={ScreenPath?.CC_AssessmentDetails_FieldOfficer}
      />
      <Stack.Screen
        name="cc_participantDocument_fieldOfficer"
        component={ScreenPath?.CC_ParticipantDocument_FieldOfficer}
      />
      <Stack.Screen
        name="cc_soilVerification_fieldOfficer"
        component={ScreenPath?.CC_SoilVerification_FieldOfficer}
      />
      <Stack.Screen
        name="cc_gqa_fieldOfficer"
        component={ScreenPath?.CC_GQA_FieldOfficer}
      />
      <Stack.Screen
        name="cc_ganodermaCensus_fieldOfficer"
        component={ScreenPath?.CC_GanodermaCensus_FieldOfficer}
      />
      <Stack.Screen
        name="cc_farmerAssessment_fieldOfficer"
        component={ScreenPath?.CC_FarmerAssessment_FieldOfficer}
      />
      <Stack.Screen
        name="cc_farmImprovementPlan_fieldOfficer"
        component={ScreenPath?.CC_FarmImprovementPlan_FieldOfficer}
      />
      <Stack.Screen
        name="CC_DocumentCollection_FarmDetails"
        component={ScreenPath?.CC_DocumentCollection_FarmDetails}
      />
      <Stack.Screen
        name="CC_DocumentFertilizerDetails"
        component={ScreenPath?.CC_DocumentFertilizerDetails}
      />
      <Stack.Screen
        name="CC_DocumentWorker_Details"
        component={ScreenPath?.CC_DocumentWorker_Details}
      />
      <Stack.Screen
        name="cc_farmerReportDetails_fieldOfficer"
        component={ScreenPath?.CC_FarmerReportDetails_FieldOfficer}
      />
      <Stack.Screen
        name="cc_farmReportDetails_fieldOfficer"
        component={ScreenPath?.CC_FarmReportDetails_FieldOfficer}
      />
      <Stack.Screen
        name="cc_ffbReportDetails_fieldOfficer"
        component={ScreenPath?.CC_FFBReportsDetails_FieldOfficer}
      />
      <Stack.Screen
        name="cc_fertilizerReportDetails_fieldOfficer"
        component={ScreenPath?.CC_FertilizerReportDetails_FieldOfficer}
      />
      <Stack.Screen
        name="cc_chemicalReportDetails_fieldOfficer"
        component={ScreenPath?.CC_ChemicalReportDetails_FieldOfficer}
      />
      <Stack.Screen
        name="cc_expenseReportDetails_fieldOfficer"
        component={ScreenPath?.CC_ExpenseReportDetails_FieldOfficer}
      />
      <Stack.Screen
        name="cc_workerReportDetails_fieldOfficer"
        component={ScreenPath?.CC_WorkerReportsDetails_FieldOfficer}
      />
      <Stack.Screen
        name="cc_trainingReportDetails_fieldOfficer"
        component={ScreenPath?.CC_TrainingReportDetails_FieldOfficer}
      />
      <Stack.Screen
        name="cc_premiumCalculationReportDetails_fieldOfficer"
        component={ScreenPath?.CC_PremiumCalculationReportDetails_FieldOfficer}
      />
      <Stack.Screen name="cc_Iplan" component={ScreenPath?.CC_Iplan} />
      <Stack.Screen
        name="cc_trainingLessonList_fieldOfficer"
        component={ScreenPath?.CC_TrainingLessonList_FieldOfficer}
      />
      <Stack.Screen
        name="cc_viewLesson_fieldOfficer"
        component={ScreenPath?.CC_ViewLesson_FieldOfficer}
      />
      <Stack.Screen
        name="cc_editLesson_fieldOfficer"
        component={ScreenPath?.CC_EditLesson_FieldOfficer}
      />
      <Stack.Screen
        name="cc_internalAudit_report"
        component={ScreenPath?.CC_InternalAudit_Report}
      />
      <Stack.Screen
        name="cc_externalAudit_report"
        component={ScreenPath?.CC_ExternalAudit_report}
      />
      <Stack.Screen
        name="cc_internalAuditSupplyBase"
        component={ScreenPath?.CC_InternalAuditSupplyBase}
      />

      <Stack.Screen
        name="cc_smallHolderForm"
        component={ScreenPath?.CC_SmallHolderForm}
      />
      <Stack.Screen
        name="cc_participatoryForm"
        component={ScreenPath?.CC_ParticipatoryForm}
      />
      <Stack.Screen
        name="cc_memberForm"
        component={ScreenPath?.CC_MemberForm}
      />
    </Stack.Navigator>
  );
};
