// core
import { combineReducers } from '@reduxjs/toolkit';

// slice
import authSlice from './slices/authSlice';
import commonSlice from './slices/commonSlice';
import homeSlice from './slices/main/farmer/diffusion/home';
import ttpDataSlice from './slices/main/fieldOfficer/trace/ttpDataSlice';

// field officer ============================
// diffusion module
import diffusionApprovalsModuleSlice from './slices/main/fieldOfficer/diffusion/approvalsModuleSlice';
import diffusionEventModuleSlice from './slices/main/fieldOfficer/diffusion/eventModuleSlice';
import diffusionParticipantJourneyModuleSlice from './slices/main/fieldOfficer/diffusion/participantJourneyModuleSlice';
import diffusionSurveyModuleSlice from './slices/main/fieldOfficer/diffusion/surveyModuleSlice';
import diffusionTrainingModuleSlice from './slices/main/fieldOfficer/diffusion/trainingModuleSlice';

// tv module
import tvTraceModuleSlice from './slices/main/fieldOfficer/tv/traceModuleSlice';

// farmer ============================
// diffusion module
import diffusionTrainingModuleSliceFarmer from './slices/main/farmer/diffusion/trainingModuleSlice';

// tv module
import tvFarmerSlice from './slices/main/farmer/tv/tvFarmerSlice';

import ccHomeModuleSliceFarmerReducer from './slices/main/farmer/cc/homeModuleSlice';
import ccPotentialISHModuleReducer from './slices/main/fieldOfficer/cc/potentialModuleSlice';
const rootReducer = combineReducers({
  auth: authSlice,
  common: commonSlice,

  //field officer -> diffusion
  diffusionEventModule: diffusionEventModuleSlice,
  diffusionSurveyModuleSlice: diffusionSurveyModuleSlice,
  diffusionTrainingModule: diffusionTrainingModuleSlice,
  diffusionApprovalsModule: diffusionApprovalsModuleSlice,
  diffusionParticipantJourneyModule: diffusionParticipantJourneyModuleSlice,

  //field officer -> tv
  tvTraceModuleSlice: tvTraceModuleSlice,
  diffusionTrainingModuleFarmer: diffusionTrainingModuleSliceFarmer,
  home: homeSlice,
  ttpData: ttpDataSlice,

  //farmer tv
  tvFarmer: tvFarmerSlice,

 //field officer -> CC
 ccPotentialISHModule: ccPotentialISHModuleReducer,
 ccHomeModuleSliceFarmer:ccHomeModuleSliceFarmerReducer
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
