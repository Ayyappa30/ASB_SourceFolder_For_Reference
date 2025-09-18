//core
import React, {useEffect, useState} from 'react';
import {FlatList, Text, View} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  NavigationProp,
  TV_ParticipantJourneyDetailsRouteProp,
} from '../../../../../../routes';

// SVG Icons
import Tick from '../../../../../../assets/svg/farmerJourneyDetails/tick.svg';

// Custom components
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {useAppDispatch} from '../../../../../../redux/hooks';
import {getApprovalsParticipantDetailsRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/approvalsModuleSlice';
import {getInitials, removeUnderscores} from '../../../../../../utility/common';
import {NavigationHeader} from '../../../../../../components/header';
type RenderProfileProps = {
  data: any;
  completionPercentage: number;
};

const RenderProfile: React.FC<RenderProfileProps> = ({
  data,
  completionPercentage,
}) => {
  return (
    <View style={{}}>
      <View style={styles.profileContainer}>
        <View style={styles.profileInnerContainer}>
          <View style={styles.letterProfile}>
            <Text style={[FONTS.txtStyleFuturaMedium(15, COLORS.black)]}>
              {getInitials(data?.Name)}
            </Text>
          </View>
          <View style={styles.farmerDetailsContainer}>
            <Text style={styles.farmerName}>{data?.Name ?? '-'}</Text>
            <Text style={styles.farmerId}>Participant ID {data?.Id}</Text>
          </View>
        </View>
        <View style={styles.hr} />

        <View style={styles.progressContainer}>
          <View style={styles.progressTopContainer}>
            <Text style={[FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3)]}>
              Phase: T&V
            </Text>
            <Text style={[FONTS.txtStyleFuturaMedium(10, COLORS.gray_6)]}>
              Trace Pending - {completionPercentage}%
            </Text>
          </View>
          <View>
            <Text style={[FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3)]}>
              C&C
            </Text>
          </View>
        </View>

        <View style={styles.progressBarContainer}>
          <View style={styles.grayBarContainer}>
            <View
              style={[
                {
                  width: `${completionPercentage}%`,
                },
                styles.blueBarContainer,
              ]}
            />
          </View>
          <View style={{flex: 0.1}}>
            <View style={styles.grayBarContainer}>
              <View
                style={[
                  {
                    width: `${completionPercentage}%`,
                  },
                  styles.blueBarContainer,
                ]}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};
const TV_ParticipantJourneyDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<TV_ParticipantJourneyDetailsRouteProp>();
  const {data} = route?.params ?? {data: {}};
  const dispatch = useAppDispatch();

  // states
  const [completionPercentage, setCompletionPercentage] = useState<any>(0);
  const [participantDetails, setParticipantDetails] = useState({});

  useEffect(() => {
    const percentage = getCompletionPercentage(data?.farmerjourney);
    setCompletionPercentage(percentage);
    getTraceFarmerDetailsById();
  }, []);

  const getTraceFarmerDetailsById = () => {
    dispatch(
      getApprovalsParticipantDetailsRequest({
        data: data?.Id,
        async callBack(response: any) {
          setParticipantDetails(response);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };
  console.log('data11111', data);

  const getCompletionPercentage = (steps: any) => {
    if (!Array.isArray(steps) || steps.length === 0) return 0;

    const completedCount = steps.filter(item => item.completed).length;
    return Math.round((completedCount / steps.length) * 100);
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title={data?.Name} navigation={navigation} />
      }
      bodyChildren={
        <View style={{flex: 1}}>
          <View style={[styles.container]}>
            <RenderProfile
              data={data}
              completionPercentage={completionPercentage}
            />
          </View>
          <View style={{flex: 1}}>
            <FlatList
              data={data?.farmerjourney}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={styles.contentContainer}
              renderItem={({item, index}) => (
                <View style={styles.row}>
                  <View style={styles.circleContainer}>
                    {index !== 0 && (
                      <View
                        style={[
                          styles.line,
                          {
                            backgroundColor: item?.completed
                              ? COLORS.primary
                              : COLORS.gray_4,
                          },
                        ]}
                      />
                    )}
                    {item.completed ? (
                      <View>
                        <Tick />
                      </View>
                    ) : (
                      <View
                        style={[
                          styles.circle,
                          {
                            backgroundColor: COLORS.gray_4,
                          },
                        ]}
                      />
                    )}
                  </View>
                  {/* Right side: Name and Date */}
                  <View style={styles.textContainer}>
                    <Text
                      style={[
                        FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
                        {marginBottom: 5},
                      ]}>
                      {removeUnderscores(item?.name)}
                    </Text>
                    <Text
                      style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                      {''}
                    </Text>
                  </View>
                </View>
              )}
            />
          </View>

          <View style={styles.buttonContainer}>
            <Button
              buttonStyle={{width: '100%'}}
              label="View Form"
              type={'outlined'}
              onPress={() => {
                navigation.navigate('tv_trace_traceToPlantation', {
                  data: participantDetails,
                });
              }}
            />
          </View>
        </View>
      }
    />
  );
};

export default TV_ParticipantJourneyDetails;
