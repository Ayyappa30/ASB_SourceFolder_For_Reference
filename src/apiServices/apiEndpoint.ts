export const API_END_POINTS = {
  // auth
  loginRequest: 'auth/login',
  forgotPasswordRequest: 'auth/forgotpassword',
  verifyOtpRequest: 'auth/verifyOTP',
  createOrResetPasswordRequest: 'auth/resetPassword',
  changePasswordRequest: 'auth/changePassword',
  farmerSignupRequest: 'users',
  getParticipantsHomePageDetails_Farmer: 'farmers/participant-alldetails',
  getParticipantsDetails_Farmer: 'farmers/participant-details',
  resendOtpRequest: 'otp/resendOtp',

  // common
  getProfileRequest: 'users/profile',
  updateProfileRequest: 'users/update-profile',
  getCityTownRequest: 'common/locations?order=',
  getDistrictStateFromLocation: 'common/location-details-by-name?name=',
  getSettingsRequest: 'settings',
  getAppVersionDetailsRequest : 'force-update?os=',

  // main
  //field officer -> diffusion -> event module
  getEventModuleListRequest: 'trainings?order=DESC',
  getSurveyListRequest:
    'survey/listSurveyByTab?type=pre_survey%2Cpost_survey%2Cpost_3_month_survey%2Cdemographic_survey%2Cconsent_of_survey',
  getDropdownValues: 'common/lookupList?type=',
  getParticipantDropdownListRequest:
    'common/lookupList?type=gender%2Ctypes_of_participant%2Cparticipant_status%2Cevent_mode',
  createEventRequest: 'event/create',
  getScheduledEventListRequest: 'event/event-summary',
  getEventListRequest: 'event',
  getLocationListRequest: 'common/locationList',
  addParticipantRequest: 'participants',
  inviteParticipantRequest: 'event/invite-partcipant',
  editEventRequest: 'event/',
  fileUploadRequest: 'uploadfile',
  getEventParticipantListRequest: 'participants',
  getOrganisationListRequest: 'organisation',
  getCollectionCenterListRequest: 'collectioncenter',
  addBulkParticipantRequest: 'participants/bulk-add',
  getUpdateEventStatusRequest: 'event',
  updateEventPhase: 'event/eventPhaseUpdate',
  extractICNumberRequest: 'participants/parseIcNumber',

  //field officer -> diffusion -> training module
  getTrainingModuleListRequest: 'trainings?search=',
  createTrainingModuleRequest: 'trainings',
  updateTrainingModuleRequest: 'trainings/',
  deleteTrainingModuleRequest: 'trainings/',
  getTrainingModuleLessonListRequest: 'trainings/listLesson',
  deleteTrainingModuleLessonRequest: 'lessons/',
  getTrainingEventListRequest: 'event',
  getTrainingEventParticipantListRequest: 'participants',
  getTrainingParticipantDropdownListRequest:
    'common/lookupList?type=gender%2Ctypes_of_participant%2Cparticipant_status%2Cevent_mode',
  addTrainingParticipantRequest: 'participants',
  getTrainingParticipantDetailsRequest: 'participants',
  createLessonRequest: 'lessons',
  getTrainingOrganisationListRequest: 'organisation',
  getTrainingCollectionCenterListRequest: 'collectioncenter',
  markAttendanceRequest: 'participants/markAttendance',
  getAttentanceParticipantListRequest: 'participants/listAttendance',
  getTrainingStatusRequest: 'trainings/trainingStats',
  editLessonRequest: 'lessons',
  sendSurveyToParticipants: 'survey/send-to-participants',

  //field officer -> diffusion -> participantJourney module
  getParticipantJourneyEventListRequest: 'event',
  getParticipantsJourneyListRequest: 'participants/listAllfarmerJourney',

  //field officer -> diffusion -> approvals module
  getApprovalListRequest: 'participants/farmers',
  getApprovalsParticipantDetailsRequest: 'participants',

  //field officer -> diffusion -> reportsAndAnalytics module
  getMonthlyReportRequest: 'reportsAndAnalytics/monthlyReport',
  getReportsEventListRequest: 'event',
  getReportsParticipantListRequest: 'participants',
  downloadEventReport: 'downloads/export',
  uploadReport: 'uploadfile/upload-reports',

  //field officer -> diffusion -> survey module
  getSurveyEventListRequest: 'event',
  getAllSurveyListRequest:
    'survey/listSurveyByTab?type=pre_survey%2Cpost_survey%2Cpost_3_month_survey%2Cdemographic_survey%2Cconsent_of_survey',
  createSurveyRequest: 'survey',
  updateSurveyRequest: 'survey/questions',
  getEventSurveyListRequest: 'survey/listByEventId',
  getSurveyParticipantListRequest: 'participants',
  sendSurveyRequest: 'survey/send-to-participants',
  submitSurveyRequest: 'survey/submit-survey',
  getDownloadSurveyRequest: 'event/Download-survey-questions-response',
  getParticipantbyEventID: 'participants',
  submitConsentSurveyRequest: 'survey/submit-consent-survey',

  // field officer -> diffusion -> dashboard
  getDashboardData: 'reportsAndAnalytics/Dashboard',

  //field officer -> tv -> trace module
  getAwaitingToTraceListRequest: 'trace',
  getTraceParticipantListRequest: 'participants/training-approved',
  awaitingToTraceAddParticipantRequest: 'trace/bulk-update-awaiting-to-trace',
  getTraceToPlantationListRequest: 'trace-to-plantation',
  getTraceToVerifyListRequest: 'trace-to-verify',
  updateMpobMspoRequest: 'trace/update-mpob-mspo/',

  //field officer -> tv -> reports module
  getTTPDataReportsListRequest: 'trace/ttp-data-report',
  getTVApprovalStatus: 'trace/approval-status',
  getReportsListRequest: 'trace/farm-data-report',
  getReportsCountRequest: 'trace/report-and-analytics-count',
  getApprovedReportsListRequest:
    'trace/approval-status?status=approved&status=rejected&status=pending',
  reportsDownloadRequest: 'downloads/export',

  // farmer
  // training
  getTrainingModuleListRequest_Farmer: 'farmers/farmerTraining?order=',
  getLessonModuleListRequest_Farmer: 'farmers/farmer-lesson/',
  getLessonDetailsRequest_Farmer: 'farmers/farmer-lesson-history',
  markAsCompleteRequest: 'trainings/lessonCompletionStatusUpdate',

  // event
  getEventListRequest_Farmer: 'farmers/farmerEvents',
  getEventList_farmer: 'farmers/EventByStatus',
  getScheduledEventListRequest_farmer: 'farmers/farmerEvents',

  // survey
  getSurveyQuestion_farmer: 'survey',
  getSurveyResponse_farmer: 'event/event-with-participants',
  addParticipantRequest_farmer: 'farmers/event-register',
  submitConsentOfSurveyRequest: 'survey/submit-consent-survey',

  //farmer details
  getFarmerDetails: 'farmers/participant-details',
  farmerFileUploadRequest: 'uploadfile',

  // field officer -> TV -> trace
  updateTraceLabourDetailsRequest: 'trace-to-plantation/Updatelabour/bulk',
  getTVLocationsListRequest: 'common/locations?order=',
  getTVDistrictStateFromLocation: 'common/location-details-by-name?name=',
  getTraceFarmerDetails: 'trace/getFarmerDetails',
  getFarmDetailsById: 'trace/getFarmDetails',
  getLabourDetailsById: 'trace/getLabourDetails',
  getFFbDetailsByID: 'trace/getFFBDetails',
  updateTraceFarmDetails: 'trace-to-plantation/farmDetails',
  updateTraceFarmerDetails: 'trace-to-plantation/farmerDetails',
  generateFarmID: 'trace/generatefarm-id',
  // trace
  updateTraceFFBDetailsRequest: 'trace-to-plantation/bulk',
  getAllDropdownOptions: 'common/lookupList',
  getDocumentsOfTraceToFarm: 'trace-to-plantation/farmer-documents/',
  updateDocumentOfTraceFarm: 'trace-to-plantation/upload-docs/',
  deleteFarmDetails: 'trace/deletefarm',
  // TV
  //TV- FO
  getTvParticipantsJourneyListRequest:
    'trace/farmer-details/farmerjourney?name',
  getTvParticipantsIdListRequest:
    'trace/farmer-details/participant-names?take=1000',
  getTvParticipantNameAndFarmIdWithIdRequest:
    'trace/farmer-details/participant-info?participantId=',

  //TV- Farmer
  getTvProgressStatusRequest: 'trace-to-plantation/farmerTVProgress/',

  //field officer -> cc -> event module
  getCCEventModuleListRequest: 'cctraining?order=DESC',
  createCCEventRequest: 'ccevent',
  editCCEventRequest: 'ccevent/',
  getCalendarCCEvent:'ccevent/calendar',
  getCCEventListByDateRequest: 'ccevent/events-by-date',
  getCCEventParticipantListRequest: 'ccevent/ccparticipant',
  getCCInviteParticipantListRequest: 'trace/approved-farmers-without-cc-event',
  ccinviteParticipantRequest: 'ccevent/invite-participant',
  getCCParticipantDetailsRequest: 'ccparticipant/ccparticipantbyid',
  ccmarkAttendanceRequest: 'ccparticipant/cc-markAttendance',

  //field officer -> cc -> training module
  getCCTrainingModuleListRequest: 'cctraining',
  getCCTrainingModuleLessonListRequest: 'cctraining/listLesson',
  createCCLessonRequest: 'cclesson',

   //field officer -> cc -> Potential ISH module
   getCCPotentialISHModuleListRequest: 'trace/ISHPotential/',
   getUploadFarmerAssessmentFormPostApi:'trace',
   getDeclarationFromListRequest:'trace',

   //farmer -> cc -> event module
   getCCEventCalendarRequest_Farmer: 'ccevent/calendar',
   getCCEventListByDateRequest_Farmer: 'ccevent/events-by-date',
   getCCEventListRequest_Farmer: 'ccevent',
   ccRegisterEventRequest_Farmer: 'ccparticipant',

   //farmer -> cc -> training module
   getCCTrainingModuleListRequest_Farmer: 'cctraining/by-event',
   getCCTrainingModuleLessonListRequest_Farmer: 'cctraining/listLesson',
   getCCLessonDetailsRequest_Farmer: 'cclesson/cc-lesson-history',
   ccmarkAsCompleteRequest_Farmer: 'cctraining/ccLessonCompletionStatusUpdate',


  //  farmer -> cc -> home
  getCCHomeDetails_Farmer:'ccfarmer/FarmerDetails',

  // fieldofficer -> CC-> Data collection

  getCCDataCollectionFarmerList:'trace/datacollection',
  getCCDataCollectionFarmerDetailsById:'updateDataCollectionFarmerByID',
  updateCCDataCollectionFarmDetailsById:'data-collection/ccFarmDetails',
  getCCDataCollectionFarmDetailsById:'data-collection/cc-farm-details',
  updateChemicalDetails:'data-collection/chemical',
  updateExpenseDetails:'data-collection/expense',
  updateFertilizerDetails:'data-collection/fertilixer',
  updateCCFFBDetails:'data-collection/ccffbdeatils',

  //field officer -> cc -> approvals module
  getCCEventRegistrationListRequest: 'ccparticipant/filtered-journeys/approvedlist',
  getCCTrainingCompletionListRequest: 'ccparticipant/filtered-training-journeys/approvedlist',

};
