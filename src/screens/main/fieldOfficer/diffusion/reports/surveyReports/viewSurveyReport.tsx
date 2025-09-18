// core
import React, {useEffect, useState} from 'react';
import {ScrollView, View} from 'react-native';

// styles and themes
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_ViewSurveyReportRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// redux
import {useDispatch} from 'react-redux';
import {getSurveyResponse_farmer} from '../../../../../../redux/slices/main/farmer/diffusion/surveyModuleSlice';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import PdfViewer from '../../../../../../components/pdfViewer';
import {showToast} from '../../../../../../components/toastMessage';

const Diffusion_ViewSurveyReport: React.FC = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_ViewSurveyReportRouteProp>();
  const farmerDetails = route?.params?.data;
  const surveyId = route?.params?.surveyId;
  const title = route?.params?.title;

  const [pdf, setPdf] = useState<string>('');

  const getSurvey = () => {
    dispatch(
      getSurveyResponse_farmer({
        data: {
          eventId: farmerDetails?.event?.id,
          partcipantId: farmerDetails.id,
          surveyId: surveyId,
        },
        async callBack(response: any) {
          if (response?.getFilePath) {
            setPdf(response?.getFilePath?.url ?? '');
          }
        },
        async errCallBack() {
          showToast('error', 'Failed to Load PDf', '');
        },
      }),
    );
  };

  useEffect(() => {
    if (farmerDetails?.id) {
      getSurvey();
    }
  }, [farmerDetails]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title={`${title} Report`} navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          nestedScrollEnabled={true}
          style={styles.container_1}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flex: 1}}>
            {/* <View style={styles.surveyContainer}>
              <Text style={FONTS.txtStyleFuturaSemiBold(16, COLORS.primary)}>
                Pre Survey
              </Text>
              <Text style={FONTS.txtStyleFuturaRegular(14, COLORS.black_1)}>
                295 Responses
              </Text>
            </View> */}

            <View style={{flex: 1}}>
              <PdfViewer pdf={pdf} />
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default Diffusion_ViewSurveyReport;
