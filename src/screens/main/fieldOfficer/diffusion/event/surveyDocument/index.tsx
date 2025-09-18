import {Dimensions, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';

import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import PdfViewer from '../../../../../../components/pdfViewer';

import {
  Diffusion_Event_SurveyDocument,
  NavigationProp,
} from '../../../../../../routes';

import {useAppDispatch} from '../../../../../../redux/hooks';
import {getSurveyResponse_farmer} from '../../../../../../redux/slices/main/farmer/diffusion/surveyModuleSlice';

interface SurveyDocumentProps {
  title?: string;
  id?: any;
  surveyId?: any;
  eventId?: any;
}
const Diffusion_Event_ParticipantDetails_SurveyDocument: React.FC<
  SurveyDocumentProps
> = () => {
  const route = useRoute<Diffusion_Event_SurveyDocument>();
  const {title, id, surveyId, eventId} = route.params;
  const [pdf, setPdf] = useState('');
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();
  const getSurvey = () => {
    dispatch(
      getSurveyResponse_farmer({
        data: {
          eventId: eventId,
          partcipantId: id,
          surveyId: surveyId,
        },
        async callBack(response: any) {
          if (response?.getFilePath) {
            setPdf(response?.getFilePath?.url);
          }
        },
        async errCallBack() {},
      }),
    );
  };

  useEffect(() => {
    getSurvey();
  });
  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={<NavigationHeader title={title} navigation={navigation} />}
      bodyChildren={
        <View style={{flex: 1}}>
          <View
            style={{
              height: '100%',
              width: Dimensions.get('window').width,
            }}>
            <PdfViewer pdf={pdf} />
          </View>
        </View>
      }
    />
  );
};

export default Diffusion_Event_ParticipantDetails_SurveyDocument;
