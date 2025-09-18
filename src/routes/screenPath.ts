//common
import Onboarding from '../screens/auth/common/onboarding';
import RoleSelection from '../screens/auth/common/roleSelection';
import No_InternetScreen from '../screens/main/common/noInternet';
import TV_Trace_TraceToPlantation from '../screens/main/common/traceToPlantation';

//auth
// field officer
import Biometrics from '../screens/auth/common/biometrics';
import CodeVerification_FieldOfficer from '../screens/auth/fieldOfficer/codeVerification';
import ForgotPassword_FieldOfficer from '../screens/auth/fieldOfficer/forgotPassword';
import Login_FieldOfficer from '../screens/auth/fieldOfficer/login';
import ResetPassword__FieldOfficer from '../screens/auth/fieldOfficer/resetPassword';

// farmer
import CreatePassword_Farmer from '../screens/auth/farmer/createPassword';
import ForgotPassword_Farmer from '../screens/auth/farmer/forgotPassword';
import FPCodeVerification_Farmer from '../screens/auth/farmer/fpCodeVerification';
import Login_Farmer from '../screens/auth/farmer/login';
import OtpVerification_Farmer from '../screens/auth/farmer/otpVerification';
import ProfileSubmission_Farmer from '../screens/auth/farmer/profileSubmission';
import ResetPassword_Farmer from '../screens/auth/farmer/resetPassword';
import Signup_Farmer from '../screens/auth/farmer/signup';
import Compliance from '../screens/main/farmer/diffusion/bottomTabScreens/compliance';
import Documents from '../screens/main/farmer/diffusion/bottomTabScreens/document';
import FarmerHome from '../screens/main/farmer/diffusion/bottomTabScreens/home';
import More from '../screens/main/farmer/diffusion/bottomTabScreens/more';
import Training from '../screens/main/farmer/diffusion/bottomTabScreens/training';
import DiffusionFarmer_Event from '../screens/main/farmer/diffusion/event';
import Farmer_Event_AddParticipant from '../screens/main/farmer/diffusion/event/addParticipant';
import ConsentOfSurvey from '../screens/main/farmer/diffusion/event/consentOfSurvey';
import FarmerEventDetails from '../screens/main/farmer/diffusion/event/eventDetails';
import EventPoster from '../screens/main/farmer/diffusion/event/eventPoster';
import FarmerPreSurvey from '../screens/main/farmer/diffusion/event/preSurvey';
import SurveyResponse from '../screens/main/farmer/diffusion/event/surveyResponse';
import TrainingList from '../screens/main/farmer/diffusion/training';
import FarmerLseeonView from '../screens/main/farmer/diffusion/training/viewLesson';
import FarmerBottomTab from './farmerBottomTab';

//root
import Home from '../screens/home';
import Notification from '../screens/notification';

// Settings
// Farmer
import FarmerSettings from '../screens/settings/farmer/index';

// Settings
// Field Officer
import FieldOfficerSettings from '../screens/settings/fieldOfficer/index';

// Change Password
// Farmer
import FarmerChangePassword from '../screens/settings/farmer/changePassword';

// Change Password
// Field Officer
import FieldOfficerChangePassword from '../screens/settings/fieldOfficer/changePassword';

// Support
// Farmer
import FarmerSupport from '../screens/support/farmer';

// Support
// Field Officer
import FieldOfficerSupport from '../screens/support/feildOfficer';

import SupportRequest from '../screens/supportRequest';
import SupportRequestDetails from '../screens/supportRequest/supportRequestDetails';

// profile
// farmer
import Farmer_Profile from '../screens/profile/farmer';
import Farmer_EditProfile from '../screens/profile/farmer/editProfile';

// field officer
import FieldOfficer_Profile from '../screens/profile/fieldOfficer';
import FieldOfficer_EditProfile from '../screens/profile/fieldOfficer/editProfile';

// diffusion
// field officer
import Diffusion_Approvals_FieldOfficer from '../screens/main/fieldOfficer/diffusion/approvals';
import Diffusion_RegistrationFarmerDetails_FieldOfficer from '../screens/main/fieldOfficer/diffusion/approvals/registrationFarmerDetails';
import Diffusion_TrainingFarmerDetails_FieldOfficer from '../screens/main/fieldOfficer/diffusion/approvals/trainingFarmerDetails';
import Diffusion_Event_FieldOfficer from '../screens/main/fieldOfficer/diffusion/event';
import Diffusion_AddEvent_FieldOfficer from '../screens/main/fieldOfficer/diffusion/event/addEvent';
import Diffusion_LocationPick_FieldOfficer from '../screens/main/fieldOfficer/diffusion/event/addEvent/locationPick';
import Diffusion_Event_AddParticipant_FieldOfficer from '../screens/main/fieldOfficer/diffusion/event/addParticipant';
import Diffusion_EventDetails_FieldOfficer from '../screens/main/fieldOfficer/diffusion/event/eventsDetails';
import Diffusion_ManualInviteParticipant_FieldOfficer from '../screens/main/fieldOfficer/diffusion/event/manualInviteParticipant';
import Diffusion_Event_ParticipantDetails_FieldOfficer from '../screens/main/fieldOfficer/diffusion/event/participantDetails';
import Diffusion_QRCode_FieldOfficer from '../screens/main/fieldOfficer/diffusion/event/qrCode';
import Diffusion_Event_SearchParticipant_FieldOfficer from '../screens/main/fieldOfficer/diffusion/event/searchParticipant';
import Diffusion_Event_ParticipantDetails_SurveyDocument from '../screens/main/fieldOfficer/diffusion/event/surveyDocument';
import Diffusion_Event_UploadFarmer_FieldOfficer from '../screens/main/fieldOfficer/diffusion/event/uploadFarmer';
import Diffusion_ParticipantsJourneyList_FieldOfficer from '../screens/main/fieldOfficer/diffusion/farmerJourney';
import Diffusion_FarmerJourneyDetails_FieldOfficer from '../screens/main/fieldOfficer/diffusion/farmerJourney/farmerJourneyDetails';
import Diffusion_Reports_FieldOfficer from '../screens/main/fieldOfficer/diffusion/reports';
import Diffusion_EventReportDetails_FieldOfficer from '../screens/main/fieldOfficer/diffusion/reports/eventReports/eventReportDetails';
import Diffusion_ParticipantDataDetails_FieldOfficer from '../screens/main/fieldOfficer/diffusion/reports/participantData/participantDataDetails';
import Diffusion_SurveyReportsDetails_FieldOfficer from '../screens/main/fieldOfficer/diffusion/reports/surveyReports/surveyReportDetails';
import Diffusion_ViewSurveyReport_FieldOfficer from '../screens/main/fieldOfficer/diffusion/reports/surveyReports/viewSurveyReport';
import Diffusion_TrainingReportDetails_FieldOfficer from '../screens/main/fieldOfficer/diffusion/reports/trainingReports/trainingReportDetails';
import Diffusion_Survey_FieldOfficer from '../screens/main/fieldOfficer/diffusion/survey';
import Diffusion_AddSurveyResponse_FieldOfficer from '../screens/main/fieldOfficer/diffusion/survey/addSurveyResponse';
import Diffusion_AllSurvey_FieldOfficer from '../screens/main/fieldOfficer/diffusion/survey/allSurvey';
import Diffusion_CreateSurvey_FieldOfficer from '../screens/main/fieldOfficer/diffusion/survey/createSurvey';
import Diffusion_Survey_ParticipantDetails_FieldOfficer from '../screens/main/fieldOfficer/diffusion/survey/participantDetails';
import Diffusion_Survey_QRCode_FieldOfficer from '../screens/main/fieldOfficer/diffusion/survey/qrCode';
import Diffusion_Survey_SearchParticipants_FieldOfficer from '../screens/main/fieldOfficer/diffusion/survey/searchParticipant';
import Diffusion_ShareSurvey_FieldOfficer from '../screens/main/fieldOfficer/diffusion/survey/shareSurvey';
import Diffusion_Survey_SearchParticipant_FieldOfficer from '../screens/main/fieldOfficer/diffusion/survey/shareSurvey/searchParticipant';
import Diffusion_SurveyDetails_FieldOfficer from '../screens/main/fieldOfficer/diffusion/survey/surveyDetails';
import Diffusion_Survey_SurveyResponse_FieldOfficer from '../screens/main/fieldOfficer/diffusion/survey/surveyResponse';
import Diffusion_ViewSurvey_FieldOfficer from '../screens/main/fieldOfficer/diffusion/survey/viewSurvey';
import Diffusion_Attendance_FieldOfficer from '../screens/main/fieldOfficer/diffusion/training/attendance';
import Diffusion_Training_AddParticipant_FieldOfficer from '../screens/main/fieldOfficer/diffusion/training/attendance/addParticipant';
import Diffusion_AttendanceParticipantDetails_FieldOfficer from '../screens/main/fieldOfficer/diffusion/training/attendance/attendanceParticipantDetails';
import Diffusion_Training_UploadParticipants_FieldOfficer from '../screens/main/fieldOfficer/diffusion/training/attendance/participantsUpload';
import Diffusion_Training_searchParticipant_FieldOfficer from '../screens/main/fieldOfficer/diffusion/training/attendance/searchParticipant';
import Diffusion_TrainingDashboard_FieldOfficer from '../screens/main/fieldOfficer/diffusion/training/dashboard';
import Diffusion_TrainingParticipantsDetails_FieldOfficer from '../screens/main/fieldOfficer/diffusion/training/participants/participantsDetails';
import Diffusion_TrainingParticipantsList_FieldOfficer from '../screens/main/fieldOfficer/diffusion/training/participants/participantsList';
import Diffusion_Training_SurveyResponse_FieldOfficer from '../screens/main/fieldOfficer/diffusion/training/participants/surveyResponse';
import Diffusion_TrainingModuleList_FieldOfficer from '../screens/main/fieldOfficer/diffusion/training/resources';
import Diffusion_Training_EditLesson_FieldOfficer from '../screens/main/fieldOfficer/diffusion/training/resources/editLesson';
import Diffusion_TrainingLessonList_FieldOfficer from '../screens/main/fieldOfficer/diffusion/training/resources/trainingLessonList';
import Diffusion_ViewLesson_FieldOfficer from '../screens/main/fieldOfficer/diffusion/training/resources/viewLesson';

// tv
// field officer
import CC_PotentialFieldOfficer from '../screens/main/fieldOfficer/cc/potential';
import CC_DocumentsDeclaration from '../screens/main/fieldOfficer/cc/potential/documentsDeclaration';
import CC_ParticipantDetails from '../screens/main/fieldOfficer/cc/potential/participantDetails';
import TV_Approvals_FieldOfficer from '../screens/main/fieldOfficer/tv/approvals';
import TV_Approvals_ParticipantDetails_FieldOfficer from '../screens/main/fieldOfficer/tv/approvals/participantDetails';
import TV_ParticipantJourney_FieldOfficer from '../screens/main/fieldOfficer/tv/participantJourney';
import TV_ParticipantJourneyDetails_FieldOfficer from '../screens/main/fieldOfficer/tv/participantJourney/participantJourneyDetails';
import TV_Reports_FieldOfficer from '../screens/main/fieldOfficer/tv/reports';
import TV_ApprovedReportsDetails_FieldOfficer from '../screens/main/fieldOfficer/tv/reports/approvedReports/approvedReportsDetails';
import TV_DocumentReportsDetails_FieldOfficer from '../screens/main/fieldOfficer/tv/reports/documentReports/documentReportsReportsDetails';
import TV_ParticipantReportDetails_FieldOfficer from '../screens/main/fieldOfficer/tv/reports/report/participantReportDetails';
import TV_ScoreCardReportDetails_FieldOfficer from '../screens/main/fieldOfficer/tv/reports/scoreCardReports/scoreCardReportDetails';
import TV_TTPDataReportsDetails_FieldOfficer from '../screens/main/fieldOfficer/tv/reports/ttpDataReports/ttpDataReportsDetails';
import TV_Trace_FieldOfficer from '../screens/main/fieldOfficer/tv/trace';
import TraceToPlantationDocumentDetails from '../screens/main/fieldOfficer/tv/trace/documentDetails';
import TV_ParticipantDetails_FieldOfficer from '../screens/main/fieldOfficer/tv/trace/participantDetails';

// cc
// field officer
import CC_ApprovalDetail from '../screens/main/fieldOfficer/cc/approvals/approvalsDetail';
import CCApprovalsList from '../screens/main/fieldOfficer/cc/approvals/approvalsList';
import CC_Assessment_FieldOfficer from '../screens/main/fieldOfficer/cc/assessment';
import CC_AssessmentDetails_FieldOfficer from '../screens/main/fieldOfficer/cc/assessment/assessmentDetails';
import CC_ParticipantDocument_FieldOfficer from '../screens/main/fieldOfficer/cc/assessment/participantDocument';
import CC_FarmerAssessment_FieldOfficer from '../screens/main/fieldOfficer/cc/assessment/participantDocumentDetails/farmerAssessment';
import CC_FarmImprovementPlan_FieldOfficer from '../screens/main/fieldOfficer/cc/assessment/participantDocumentDetails/farmImprovementPlan';
import CC_GanodermaCensus_FieldOfficer from '../screens/main/fieldOfficer/cc/assessment/participantDocumentDetails/ganodermaCensus';
import CC_GQA_FieldOfficer from '../screens/main/fieldOfficer/cc/assessment/participantDocumentDetails/gqa';
import CC_SoilVerification_FieldOfficer from '../screens/main/fieldOfficer/cc/assessment/participantDocumentDetails/soilVerification';

import CC_DataCollection from '../screens/main/common/dataCollection';
import CC_DataCollectionDocument from '../screens/main/common/dataCollection/document';
import CC_DataCollectionChemicalDetails from '../screens/main/common/dataCollection/document/chemicalDetails';
import CC_DocumentExpenseDetails from '../screens/main/common/dataCollection/document/expenseDetails';
import CC_DocumentCollection_FarmDetails from '../screens/main/common/dataCollection/document/farmDetails/index';
import CC_DataCollectionFarmerDetails from '../screens/main/common/dataCollection/document/farmerDetails';
import CC_DocumentFertilizerDetails from '../screens/main/common/dataCollection/document/fertilizerDetails';
import CC_DocumentFFB_Details from '../screens/main/common/dataCollection/document/ffbDetails';
import CC_DocumentWorker_Details from '../screens/main/common/dataCollection/document/workerDetails';
import CC_Event_FieldOfficer from '../screens/main/fieldOfficer/cc/event';
import CC_AddEvent_FieldOfficer from '../screens/main/fieldOfficer/cc/event/addEvent';
import CC_EventDetails_FieldOfficer from '../screens/main/fieldOfficer/cc/event/eventsDetails';
import CC_InviteParticipant_FieldOfficer from '../screens/main/fieldOfficer/cc/event/inviteParticipant';
import CC_EventParticipantsDetails_FieldOfficer from '../screens/main/fieldOfficer/cc/event/participantDetails';
import CC_EventESign_FieldOfficer from '../screens/main/fieldOfficer/cc/event/participantDetails/eSign';
import CC_QRCode_FieldOfficer from '../screens/main/fieldOfficer/cc/event/qrCode';
import CC_FarmerJourneyDetails from '../screens/main/fieldOfficer/cc/farmerJourney/farmerJourneyDetail';
import CC_ParticipantJourney from '../screens/main/fieldOfficer/cc/farmerJourney/farmerJourneyList';
import CC_PotentialDocumentEsign from '../screens/main/fieldOfficer/cc/potential/documentsDeclaration/eSign';
import CC_Reports_FieldOfficer from '../screens/main/fieldOfficer/cc/reports';
import CC_ChemicalReportDetails_FieldOfficer from '../screens/main/fieldOfficer/cc/reports/chemicalReports/chemicalReportDetails';
import CC_ExpenseReportDetails_FieldOfficer from '../screens/main/fieldOfficer/cc/reports/expenseReports/expenseReportDetails';
import CC_FarmerReportDetails_FieldOfficer from '../screens/main/fieldOfficer/cc/reports/farmerReports/farmerReportDetails';
import CC_FarmReportDetails_FieldOfficer from '../screens/main/fieldOfficer/cc/reports/farmReports/farmReportDetails';
import CC_FertilizerReportDetails_FieldOfficer from '../screens/main/fieldOfficer/cc/reports/fertilizerReports/fertilizerReportDetails';
import CC_FFBReportsDetails_FieldOfficer from '../screens/main/fieldOfficer/cc/reports/ffbReports/ffbReportsReportsDetails';
import CC_PremiumCalculationReportDetails_FieldOfficer from '../screens/main/fieldOfficer/cc/reports/premiumCalculationReports/premiumCalculationReportDetails';
import CC_TrainingReportDetails_FieldOfficer from '../screens/main/fieldOfficer/cc/reports/trainingReports/trainingReportDetails';
import CC_WorkerReportsDetails_FieldOfficer from '../screens/main/fieldOfficer/cc/reports/workerReports/workerReportDetails';
import CC_TrainingModuleList_FieldOfficer from '../screens/main/fieldOfficer/cc/training';
import CC_EditLesson_FieldOfficer from '../screens/main/fieldOfficer/cc/training/editLesson';
import CC_TrainingLessonList_FieldOfficer from '../screens/main/fieldOfficer/cc/training/lessonList';
import CC_ViewLesson_FieldOfficer from '../screens/main/fieldOfficer/cc/training/viewLesson';
import CC_Iplan from '../screens/main/fieldOfficer/cc/verfication/iPlan';
import CC_Participants_Verification_Participant_Detail from '../screens/main/fieldOfficer/cc/verfication/verificationDetail';
import CC_Participants_Verification_List from '../screens/main/fieldOfficer/cc/verfication/verificationList';

import CC_Audit_FieldOfficer from '../screens/main/fieldOfficer/cc/audit';
import CC_ExternalAudit_report from '../screens/main/fieldOfficer/cc/audit/externalAudits';
import CC_InternalAudit_Report from '../screens/main/fieldOfficer/cc/audit/internalAudits';
import CC_InternalAuditSupplyBase from '../screens/main/fieldOfficer/cc/audit/internalAudits/internalAuditsDetails';

// cc
// farmer
import CC_Event_Farmer from '../screens/main/farmer/cc/event';
import CC_EventDetails_Farmer from '../screens/main/farmer/cc/event/eventDetails';
import CC_FarmerHome from '../screens/main/farmer/cc/home';
import CC_Training_Farmer from '../screens/main/farmer/cc/training';
import CC_TrainingList_Farmer from '../screens/main/farmer/cc/training/lessonList';
import CC_ViewLesson_Farmer from '../screens/main/farmer/cc/training/viewLesson';
import CC_MemberForm from '../screens/main/fieldOfficer/cc/potential/documentsDeclaration/memberForm/memberForm';
import CC_ParticipatoryForm from '../screens/main/fieldOfficer/cc/potential/documentsDeclaration/participatoryAgreement/participatoryAgreement';
import CC_SmallHolderForm from '../screens/main/fieldOfficer/cc/potential/documentsDeclaration/smallHolder/smallHolder';

export default {
  //common
  Onboarding,
  RoleSelection,
  TV_Trace_TraceToPlantation,
  No_InternetScreen,

  //auth
  // field officer
  Login_FieldOfficer,
  ForgotPassword_FieldOfficer,
  CodeVerification_FieldOfficer,
  ResetPassword__FieldOfficer,
  Biometrics,

  // farmer
  Signup_Farmer,
  OtpVerification_Farmer,
  CreatePassword_Farmer,
  Login_Farmer,
  ForgotPassword_Farmer,
  FPCodeVerification_Farmer,
  ResetPassword_Farmer,
  ProfileSubmission_Farmer,
  FarmerEventDetails,
  EventPoster,
  SurveyResponse,
  TrainingList,
  FarmerLseeonView,
  Farmer_Event_AddParticipant,
  FarmerPreSurvey,
  ConsentOfSurvey,

  // diffusion
  FarmerBottomTab,
  FarmerHome,
  More,
  Training,
  Compliance,
  Documents,
  DiffusionFarmer_Event,

  // cc
  CC_Training_Farmer,
  CC_TrainingList_Farmer,
  CC_ViewLesson_Farmer,
  CC_Event_Farmer,
  CC_EventDetails_Farmer,

  //root
  Home,
  SupportRequest,
  SupportRequestDetails,
  Notification,
  // Settings
  // Farmer
  FarmerSettings,

  // Settings
  // Field Officer
  FieldOfficerSettings,

  // Change Password
  // Farmer
  FarmerChangePassword,

  // Change Password
  // Field
  FieldOfficerChangePassword,

  // Support
  // Farmer
  FarmerSupport,

  // Support
  // Field
  FieldOfficerSupport,

  // profile
  // farmer
  Farmer_Profile,
  Farmer_EditProfile,

  // field officer
  FieldOfficer_Profile,
  FieldOfficer_EditProfile,

  // diffusion
  // field officer
  Diffusion_ParticipantsJourneyList_FieldOfficer,
  Diffusion_FarmerJourneyDetails_FieldOfficer,
  Diffusion_Approvals_FieldOfficer,
  Diffusion_RegistrationFarmerDetails_FieldOfficer,
  Diffusion_TrainingFarmerDetails_FieldOfficer,
  Diffusion_Event_FieldOfficer,
  Diffusion_AddEvent_FieldOfficer,
  Diffusion_LocationPick_FieldOfficer,
  Diffusion_EventDetails_FieldOfficer,
  Diffusion_Event_SearchParticipant_FieldOfficer,
  Diffusion_Event_UploadFarmer_FieldOfficer,
  Diffusion_QRCode_FieldOfficer,
  Diffusion_Event_AddParticipant_FieldOfficer,
  Diffusion_ManualInviteParticipant_FieldOfficer,
  Diffusion_TrainingDashboard_FieldOfficer,
  Diffusion_TrainingParticipantsList_FieldOfficer,
  Diffusion_TrainingParticipantsDetails_FieldOfficer,
  Diffusion_Survey_FieldOfficer,
  Diffusion_Survey_ParticipantDetails_FieldOfficer,
  Diffusion_ViewSurvey_FieldOfficer,
  Diffusion_CreateSurvey_FieldOfficer,
  Diffusion_TrainingModuleList_FieldOfficer,
  Diffusion_TrainingLessonList_FieldOfficer,
  Diffusion_ViewLesson_FieldOfficer,
  Diffusion_Attendance_FieldOfficer,
  Diffusion_AttendanceParticipantDetails_FieldOfficer,
  Diffusion_Training_UploadParticipants_FieldOfficer,
  Diffusion_Training_AddParticipant_FieldOfficer,
  Diffusion_Training_searchParticipant_FieldOfficer,
  Diffusion_Event_ParticipantDetails_FieldOfficer,
  Diffusion_Event_ParticipantDetails_SurveyDocument,
  Diffusion_Survey_SearchParticipant_FieldOfficer,
  Diffusion_Training_SurveyResponse_FieldOfficer,
  Diffusion_Training_EditLesson_FieldOfficer,
  Diffusion_Reports_FieldOfficer,
  Diffusion_EventReportDetails_FieldOfficer,
  Diffusion_ParticipantDataDetails_FieldOfficer,
  Diffusion_TrainingReportDetails_FieldOfficer,
  Diffusion_SurveyReportsDetails_FieldOfficer,
  Diffusion_ViewSurveyReport_FieldOfficer,
  Diffusion_AllSurvey_FieldOfficer,
  Diffusion_SurveyDetails_FieldOfficer,
  Diffusion_Survey_QRCode_FieldOfficer,
  Diffusion_ShareSurvey_FieldOfficer,
  Diffusion_AddSurveyResponse_FieldOfficer,
  Diffusion_Survey_SurveyResponse_FieldOfficer,
  Diffusion_Survey_SearchParticipants_FieldOfficer,

  // tv
  // field officer
  TV_Trace_FieldOfficer,
  TV_ParticipantDetails_FieldOfficer,
  TV_Reports_FieldOfficer,
  TV_ParticipantReportDetails_FieldOfficer,
  TV_ScoreCardReportDetails_FieldOfficer,
  TV_Approvals_FieldOfficer,
  TV_Approvals_ParticipantDetails_FieldOfficer,
  TV_ParticipantJourney_FieldOfficer,
  TV_ParticipantJourneyDetails_FieldOfficer,
  TraceToPlantationDocumentDetails,
  TV_TTPDataReportsDetails_FieldOfficer,
  TV_DocumentReportsDetails_FieldOfficer,
  TV_ApprovedReportsDetails_FieldOfficer,

  // cc field officer
  CC_PotentialFieldOfficer,
  CC_ParticipantDetails,
  CC_DocumentsDeclaration,
  CC_Event_FieldOfficer,
  CC_AddEvent_FieldOfficer,
  CC_EventDetails_FieldOfficer,
  CC_QRCode_FieldOfficer,
  CC_InviteParticipant_FieldOfficer,
  CC_EventParticipantsDetails_FieldOfficer,
  CC_EventESign_FieldOfficer,
  CC_Participants_Verification_List,
  CC_Participants_Verification_Participant_Detail,
  CC_ParticipantJourney,
  CC_FarmerJourneyDetails,
  CCApprovalsList,
  CC_ApprovalDetail,
  CC_DataCollection,
  CC_DataCollectionDocument,
  CC_DataCollectionFarmerDetails,
  CC_PotentialDocumentEsign,
  CC_DataCollectionChemicalDetails,
  CC_DocumentExpenseDetails,
  CC_DocumentFFB_Details,
  CC_Assessment_FieldOfficer,
  CC_AssessmentDetails_FieldOfficer,
  CC_ParticipantDocument_FieldOfficer,
  CC_SoilVerification_FieldOfficer,
  CC_GQA_FieldOfficer,
  CC_GanodermaCensus_FieldOfficer,
  CC_FarmerAssessment_FieldOfficer,
  CC_FarmImprovementPlan_FieldOfficer,
  CC_DocumentCollection_FarmDetails,
  CC_DocumentFertilizerDetails,
  CC_DocumentWorker_Details,
  CC_Reports_FieldOfficer,
  CC_FarmerReportDetails_FieldOfficer,
  CC_FarmReportDetails_FieldOfficer,
  CC_FFBReportsDetails_FieldOfficer,
  CC_FertilizerReportDetails_FieldOfficer,
  CC_ChemicalReportDetails_FieldOfficer,
  CC_ExpenseReportDetails_FieldOfficer,
  CC_WorkerReportsDetails_FieldOfficer,
  CC_TrainingReportDetails_FieldOfficer,
  CC_PremiumCalculationReportDetails_FieldOfficer,
  CC_Iplan,
  CC_TrainingModuleList_FieldOfficer,
  CC_TrainingLessonList_FieldOfficer,
  CC_ViewLesson_FieldOfficer,
  CC_EditLesson_FieldOfficer,
  CC_Audit_FieldOfficer,
  CC_InternalAudit_Report,
  CC_ExternalAudit_report,
  CC_InternalAuditSupplyBase,
  CC_SmallHolderForm,
  CC_MemberForm,
  CC_ParticipatoryForm,
  CC_FarmerHome,
};
