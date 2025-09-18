import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch} from 'react-redux';

import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {NavigationHeader} from '../../../../../../components/header';
import PdfViewer from '../../../../../../components/pdfViewer';
import {showToast} from '../../../../../../components/toastMessage';
import {useAppSelector} from '../../../../../../redux/hooks';
import {getSurveyResponse_farmer} from '../../../../../../redux/slices/main/farmer/diffusion/surveyModuleSlice';

const routes = [
  {key: 'first', title: 'Consent Of Survey', idKey: 'consentOfSurvey'},
  {key: 'second', title: 'Demographic Survey', idKey: 'demographicSurvey'},
  {key: 'third', title: 'Pre Survey', idKey: 'preSurvey'},
  {key: 'fourth', title: 'Post Survey', idKey: 'postSurvey'},
  {key: 'fifth', title: 'Post 3 Months Survey', idKey: 'post3MonthSurvey'},
];

const SurveyResponse = ({navigation, route}: any) => {
  const dispatch = useDispatch();
  const {eventDetails} = route.params;
  const {farmerDetails} = useAppSelector(state => state?.home);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [pdf, setPdf] = useState(['', '', '', '']);

  useEffect(() => {
    if (pdf[activeIndex] !== '') return;
    const surveyKey = routes[activeIndex].idKey;
    const surveyId = eventDetails[surveyKey];
    if (!surveyId && surveyKey !== 'consentOfSurvey') return;
    setIsLoading(true);
    dispatch(
      getSurveyResponse_farmer({
        data: {
          eventId: eventDetails.id,
          partcipantId: farmerDetails.id,
          surveyId: surveyKey === 'consentOfSurvey' ? '74' : surveyId,
        },
        async callBack(response: any) {
          setPdf(pre => {
            const updated = [...pre];
            updated[activeIndex] = response?.getFilePath?.url ?? '';
            return updated;
          });
          setIsLoading(false);
        },
        async errCallBack() {
          setPdf(pre => {
            const updated = [...pre];
            updated[activeIndex] = '';
            return updated;
          });
          setIsLoading(false);
          showToast('error', 'Failed to load PDf', '');
        },
      }),
    );
  }, [activeIndex, eventDetails, farmerDetails, dispatch]);

  const goBack = () => navigation.goBack();

  const renderItem = ({item, index}: any) => {
    const isActive = activeIndex === index;
    return (
      <View style={styles.flatListItemContainer}>
        <TouchableOpacity onPress={() => setActiveIndex(index)}>
          <Text
            style={[
              FONTS.txtStyleFuturaRegular(
                14,
                isActive ? COLORS.primary : COLORS.gray_1,
              ),
            ]}>
            {item.title}
          </Text>
        </TouchableOpacity>
        {isActive && <View style={styles.underline} />}
      </View>
    );
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Survey Response" navigation={navigation} />
      }
      bodyChildren={
        <View style={styles.container}>
          <FlatList
            contentContainerStyle={styles.flatlistContainer}
            data={routes}
            renderItem={renderItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, index) => `${index}`}
          />
          {isLoading ? (
            <View
              style={{
                width: '100%',
                height: '100%',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <ActivityIndicator />
            </View>
          ) : (
            <View style={styles.bottomContainer}>
              {pdf[activeIndex] !== '' && (
                <>
                  <View style={styles.pdf}>
                    <PdfViewer pdf={pdf[activeIndex] || ''} />
                  </View>
                  <Button label="Back" onPress={goBack} />
                </>
              )}
            </View>
          )}
        </View>
      }
    />
  );
};

export default SurveyResponse;
