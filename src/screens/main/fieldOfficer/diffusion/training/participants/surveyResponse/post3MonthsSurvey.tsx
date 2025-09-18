// core
import React, {useEffect, useState} from 'react';
import {Dimensions, View} from 'react-native';
import {useDispatch} from 'react-redux';

// styles and themes
import {getSurveyResponse_farmer} from '../../../../../../../redux/slices/main/farmer/diffusion/surveyModuleSlice';

import PdfViewer from '../../../../../../../components/pdfViewer';
import {showToast} from '../../../../../../../components/toastMessage';

interface DiffusionPost3MonthsSurveyProps {
  farmerDetails: any;
}

interface RenderDetailsProps {
  label_1?: string;
  value_1?: string;
  label_2?: string;
  value_2?: string;
}

const DiffusionPost3MonthsSurvey: React.FC<DiffusionPost3MonthsSurveyProps> = ({
  farmerDetails,
}) => {
  const dispatch = useDispatch();
  const [pdf, setPdf] = useState('');
  const getSurvey = () => {
    dispatch(
      getSurveyResponse_farmer({
        data: {
          eventId: farmerDetails?.event?.id,
          partcipantId: farmerDetails.id,
          surveyId: farmerDetails?.event?.post3MonthSurvey,
        },
        async callBack(response: any) {
          if (response?.getFilePath) {
            setPdf(response?.getFilePath?.url);
          }
        },
        async errCallBack() {
          showToast('error', 'Failed to load PDf', '');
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
    <View style={{flex: 1}}>
      <View
        style={{
          height: '100%',
          width: Dimensions.get('window').width,
        }}>
        <PdfViewer pdf={pdf} />
      </View>
    </View>
  );
};

export default DiffusionPost3MonthsSurvey;
