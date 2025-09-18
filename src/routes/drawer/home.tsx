// core
import {createDrawerNavigator} from '@react-navigation/drawer';
import React from 'react';

// custom component
import CustomDrawerContent from '../../components/drawer';

// routes
import screenPath from '../screenPath';

const Drawer = createDrawerNavigator();

const renderCustomDrawerContent = (props: any) => (
  <CustomDrawerContent {...props} />
);

const HomeDrawer: React.FC = () => (
  <Drawer.Navigator
    drawerContent={renderCustomDrawerContent}
    screenOptions={{headerShown: false, swipeEnabled: false}}>
    {/* main */}
    <Drawer.Screen name="home" component={screenPath.Home} />
    <Drawer.Screen
      name="supportRequest"
      component={screenPath.SupportRequest}
    />
    
     {/* Settings */}
    {/* field Officer */}
    <Drawer.Screen name="settings" component={screenPath.FieldOfficerSettings} />

     {/* Support */}
    {/* field Officer */}
    <Drawer.Screen name="support" component={screenPath.FieldOfficerSupport} />
    <Drawer.Screen name="notification" component={screenPath.Notification} />

    {/* diffusion */}
    {/* field Officer */}
    <Drawer.Screen
      name="diffusion_event_fieldOfficer"
      component={screenPath.Diffusion_Event_FieldOfficer}
    />
    <Drawer.Screen
      name="diffusion_survey_fieldOfficer"
      component={screenPath.Diffusion_Survey_FieldOfficer}
    />
    <Drawer.Screen
      name="diffusion_trainingDashboard_fieldOfficer"
      component={screenPath.Diffusion_TrainingDashboard_FieldOfficer}
    />
    <Drawer.Screen
      name="diffusion_participantsJourneyList_fieldOfficer"
      component={screenPath.Diffusion_ParticipantsJourneyList_FieldOfficer}
    />
    <Drawer.Screen
      name="diffusion_reports_fieldOfficer"
      component={screenPath.Diffusion_Reports_FieldOfficer}
    />
    <Drawer.Screen
      name="diffusion_approvals_fieldOfficer"
      component={screenPath.Diffusion_Approvals_FieldOfficer}
    />

    {/* tv */}
    {/* field Officer */}
    <Drawer.Screen
      name="tv_trace_fieldOfficer"
      component={screenPath.TV_Trace_FieldOfficer}
    />
    <Drawer.Screen
      name="tv_participantJourney_fieldOfficer"
      component={screenPath.TV_ParticipantJourney_FieldOfficer}
    />
    <Drawer.Screen
      name="tv_approvals_fieldOfficer"
      component={screenPath.TV_Approvals_FieldOfficer}
    />
    <Drawer.Screen
      name="tv_reports_fieldOfficer"
      component={screenPath.TV_Reports_FieldOfficer}
    />

    {/* cc field officer */}
    <Drawer.Screen
      name="cc_event_fieldOfficer"
      component={screenPath.CC_Event_FieldOfficer}
    />
    <Drawer.Screen
      name="cc_PotentialFieldOfficer"
      component={screenPath.CC_PotentialFieldOfficer}
    />
    <Drawer.Screen
      name="CC_Participants_Verification_List"
      component={screenPath.CC_Participants_Verification_List}
    />
    <Drawer.Screen
      name="cc_assessment_fieldOfficer"
      component={screenPath.CC_Assessment_FieldOfficer}
    />
    <Drawer.Screen
      name="CC_ParticipantJourney"
      component={screenPath.CC_ParticipantJourney}
    />
    <Drawer.Screen
      name="CCApprovalsList"
      component={screenPath.CCApprovalsList}
    />
    <Drawer.Screen
      name="cc_DataCollection"
      component={screenPath.CC_DataCollection}
    />
    <Drawer.Screen
      name="cc_reports_fieldOfficer"
      component={screenPath.CC_Reports_FieldOfficer}
    />
     <Drawer.Screen
      name="cc_audit_fieldOfficer"
      component={screenPath.CC_Audit_FieldOfficer}
    />
     <Drawer.Screen
      name="cc_trainingModuleList_fieldOfficer"
      component={screenPath.CC_TrainingModuleList_FieldOfficer}
    />
    
  </Drawer.Navigator>
);

export {HomeDrawer};
