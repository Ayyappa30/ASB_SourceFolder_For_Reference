// core
import React, {useState} from 'react';
import {FlatList, Text, View} from 'react-native';
import FastImage from 'react-native-fast-image';

// styles and themes
import {styles} from './styles';
import {COLORS, FONTS} from '../../../../../../themes';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {CC_FarmerJourneyDetailsRouteProp, NavigationProp} from '../../../../../../routes';

// utility
import { getInitials } from '../../../../../../utility/common';

// svg icons
import Tick from '../../../../../../assets/svg/farmerJourneyDetails/tick.svg';

// custom components
import moment from 'moment';
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import ProgressBar from '../../../../../../components/progressBar';

const CC_FarmerJourneyDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_FarmerJourneyDetailsRouteProp>();
  const data: any = route?.params?.data;

  // States

  const [steps] = useState([
    {id: 1, name: 'Farmer Pool', date: '2024-03-10', completed: true},
    {id: 2, name: 'Milestone E', date: '2024-03-11', completed: true},
    {
      id: 3,
      name: 'Training - Milestone E',
      date: '2024-03-12',
      completed: true,
    },
    {id: 4, name: 'Verification', date: '2024-03-13', completed: true},
    {id: 5, name: 'Milestone A', date: '2024-03-10', completed: true},
    {
      id: 6,
      name: 'Training - Milestone A',
      date: '2024-03-11',
      completed: true,
    },
    {
      id: 7,
      name: 'Milestone B',
      date: '2024-03-12',
      completed: false,
      inProgress: true,
    },
    {id: 8, name: 'Pillar Head Approval', date: '2024-03-13', completed: false},
  ]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <View style={styles.navContainer}>
          <NavigationHeader title="John Doe" navigation={navigation} />
        </View>
      }
      bodyChildren={
        <View style={styles.container}>
          <View style={styles.cardOutterContainer}>
            <View style={styles.cardInnerContainer}>
              <View style={styles.imageContainer}>
                {data?.farmerDetails?.participant?.profileImageUrl ? (
                  <FastImage
                    source={{
                      uri: data?.farmerDetails?.participant?.profileImageUrl,
                      priority: FastImage.priority.high,
                      cache: FastImage.cacheControl.immutable,
                    }}
                    style={styles.participantImage}
                  />
                ) : (
                  <View
                    style={[styles.participantImage, styles.farmerLetterStyle]}>
                    <Text style={styles.farmerLetterTxt}>
                      {getInitials(
                        data?.farmerDetails?.participant?.participantName,
                      )}
                    </Text>
                  </View>
                )}
                <View style={styles.farmerInfo}>
                  <Text style={styles.farmerName}>John Doe</Text>
                  <Text style={styles.farmerId}>Participant ID#00222</Text>
                </View>
                <View style={styles.scoreCardTextContainer}>
                  <Text
                    style={[FONTS.txtStyleFuturaSemiBold(10, COLORS.red_20)]}>
                    Online
                  </Text>
                </View>
              </View>
              <View style={styles.hr} />

              <View style={styles.inticatorLabelContainer}>
                <View style={styles.inticatorLabelLeftContainer}>
                  <Text
                    style={[FONTS.txtStyleFuturaSemiBold(13, COLORS.black_3)]}>
                    Phase: C&C
                  </Text>
                </View>
                <View style={styles.inticatorLabelCenterContainer}>
                  <Text style={[FONTS.txtStyleFuturaMedium(10, COLORS.gray_7)]}>
                    Attending Training - 40%
                  </Text>
                </View>
                <View style={styles.inticatorLabelRightContainer}>
                  <Text
                    style={[FONTS.txtStyleFuturaSemiBold(15, COLORS.black_3)]}>
                    L&I
                  </Text>
                </View>
              </View>

              <View style={styles.inticatorContainer}>
                <View style={styles.inticatorLeftContainer}>
                  <ProgressBar barColor={COLORS.orange_5} />
                </View>
                <View style={styles.inticatorRightContainer}>
                  <View style={styles.smallInticatorOutter}>
                    <ProgressBar barColor={COLORS.orange_5} />
                  </View>
                </View>
              </View>
            </View>
          </View>

          <FlatList
            data={steps}
            keyExtractor={item => item.id.toString()}
            contentContainerStyle={{paddingHorizontal: 20}}
            renderItem={({item, index}) => (
              <View style={styles.row}>
                <View style={styles.circleContainer}>
                  {index !== 0 && (
                    <View
                      style={[
                        styles.line,
                        {
                          backgroundColor: COLORS.gray_4,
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
                          backgroundColor: item?.inProgress
                            ? COLORS.white
                            : COLORS.gray_4,
                          borderColor: item?.inProgress
                            ? COLORS.primary
                            : undefined,
                          borderWidth: item?.inProgress ? 1 : 0,
                        },
                      ]}
                    />
                  )}
                </View>
                {/* Right side: Name and Date */}
                <View style={[styles.textContainer]}>
                  <View>
                    <Text
                      style={[
                        FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
                        {marginBottom: 5},
                      ]}>
                      {item.name}
                    </Text>
                    <Text
                      style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                      {moment(item?.date).format('DD MMM YYYY')}
                    </Text>
                  </View>
                  {item?.inProgress && (
                    <View style={styles.ongoingStatus}>
                      <Text
                        style={[
                          FONTS.txtStyleFuturaMedium(10, COLORS.green_1),
                        ]}>
                        Ongoing
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            )}
          />
        </View>
      }
    />
  );
};

export default CC_FarmerJourneyDetails;
