// core
import React, {useEffect, useState} from 'react';
import {View} from 'react-native';

// redux
import {useDispatch} from 'react-redux';
import {getSurveyResponse_farmer} from '../../../../../../redux/slices/main/farmer/diffusion/surveyModuleSlice';

// custom components
import PdfViewer from '../../../../../../components/pdfViewer';
import {showToast} from '../../../../../../components/toastMessage';

interface DiffusionDemographicsInformationProps {
  farmerDetails: any;
}

const DiffusionDemographicsInformation: React.FC<
  DiffusionDemographicsInformationProps
> = ({farmerDetails}) => {
  const dispatch = useDispatch();
  const [pdf, setPdf] = useState<string>('');
  const getSurvey = () => {
    dispatch(
      getSurveyResponse_farmer({
        data: {
          eventId: farmerDetails?.event?.id,
          partcipantId: farmerDetails.id,
          surveyId: farmerDetails?.event?.demographicSurvey,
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
    <View style={{flex: 1}}>
      <PdfViewer pdf={pdf} />
    </View>
  );
};

export default DiffusionDemographicsInformation;
