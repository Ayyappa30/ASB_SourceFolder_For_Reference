import moment from 'moment';
import React from 'react';
import {ScrollView, Text, View} from 'react-native';
import FastImage from 'react-native-fast-image';

// Routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_TrainingFarmerDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// Styles
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// Custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';

const RenderDetails = ({
  label_1,
  value_1,
  label_2,
  value_2,
}: {
  label_1?: string;
  value_1?: string;
  label_2?: string;
  value_2?: string;
}) => {
  return (
    <View style={styles.infoContainer_1}>
      {/* left part */}
      {label_1 && (
        <View style={styles.infoContainer_2}>
          <View style={styles.infoContainer_3}>
            <Text style={styles.labelStyle}>{label_1}</Text>
            <Text style={styles.valueStyle}>
              {label_1 === 'Mail ID'
                ? value_1 ?? '-'
                : formatString(value_1) || '-'}
            </Text>
          </View>
        </View>
      )}
      {/* right part */}
      {label_2 && (
        <View style={styles.infoContainer_2}>
          <View style={styles.infoContainer_3}>
            <Text style={styles.labelStyle}>{label_2}</Text>
            <Text style={styles.valueStyle}>
              {formatString(value_2) ?? '-'}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const Diffusion_TrainingFarmerDetails: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_TrainingFarmerDetailsRouteProp>();
  const participantDetails = route?.params?.data;

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <View style={styles.navContainer}>
          <NavigationHeader
            title={`Training - ${formatString(
              participantDetails?.participantName,
            )}`}
            navigation={navigation}
          />
        </View>
      }
      bodyChildren={
        <View style={styles.flex1}>
          <ScrollView
            style={styles.container}
            contentContainerStyle={styles.bodyContentContainer}>
            <View style={styles.flex1}>
              <View style={styles.profileContainer}>
                <View style={styles.profileInnerContainer}>
                  {participantDetails?.profileImage ? (
                    <FastImage
                      source={{
                        uri: participantDetails?.profileImage,
                        priority: FastImage.priority.high,
                        cache: FastImage.cacheControl.immutable,
                      }}
                      style={styles.farmerImage}
                    />
                  ) : (
                    <View style={[styles.farmerImage, styles.letterStyle]}>
                      <Text style={styles.letterTxt}>
                        {getInitials(participantDetails?.participantName)}
                      </Text>
                    </View>
                  )}
                  <View style={{gap: 5}}>
                    <Text
                      style={[
                        FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
                      ]}>
                      {formatString(participantDetails?.participantName)}
                    </Text>

                    {participantDetails?.id && (
                      <Text
                        style={[
                          FONTS.txtStyleFuturaRegular(14, COLORS.gray_6),
                        ]}>
                        {`Participant ID#${participantDetails?.id}`}
                      </Text>
                    )}
                  </View>
                </View>
                <View style={styles.hr} />

                <View style={styles.progressContainer}>
                  <View style={styles.progressTopContainer}>
                    <Text
                      style={[
                        FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
                      ]}>
                      Phase: Diffusion
                    </Text>
                    <Text
                      style={[FONTS.txtStyleFuturaMedium(10, COLORS.gray_6)]}>
                      {participantDetails?.diffusionCompletionPercentage ?? 0}%
                    </Text>
                  </View>
                  <View>
                    <Text
                      style={[
                        FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
                      ]}>
                      T&V
                    </Text>
                  </View>
                </View>

                <View style={styles.progressBarContainer}>
                  <View style={styles.grayBarContainer}>
                    <View
                      style={[
                        {
                          width: `${
                            participantDetails?.diffusionCompletionPercentage ??
                            0
                          }%`,
                        },
                        styles.orangeBarContainer,
                      ]}
                    />
                  </View>
                  <View style={{flex: 0.1}}>
                    <View style={styles.grayBarContainer}>
                      <View
                        style={[
                          {
                            width: '0%',
                          },
                          styles.orangeBarContainer,
                        ]}
                      />
                    </View>
                  </View>
                </View>
              </View>

              <View style={styles.space} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Mail ID'}
                  value_1={participantDetails?.email}
                  label_2={'Gender'}
                  value_2={participantDetails?.gender}
                />

                <RenderDetails
                  label_1={'Contact Number'}
                  value_1={participantDetails?.participantMobileNumber}
                  label_2={'Participant Type'}
                  value_2={participantDetails?.typesOfParticipant}
                />

                <RenderDetails
                  label_1={'Participant Age'}
                  value_1={participantDetails?.participantAge}
                  label_2={'Participant Status'}
                  value_2={participantDetails?.participantStatus}
                />

                <RenderDetails
                  label_1={'Participant IC Number'}
                  value_1={participantDetails?.participantICNumber}
                  label_2={'Field Officer Assigned'}
                  value_2={participantDetails?.actionTakenBy}
                />

                <RenderDetails
                  label_1={'Collection Center'}
                  value_1={participantDetails?.collectionCenter}
                  label_2={'Organisation'}
                  value_2={participantDetails?.organisation}
                />
              </View>

              <View style={styles.space} />
              {(participantDetails?.status === 'training_approved' ||
                participantDetails?.status === 'training_rejected') && (
                <View style={styles.infoContainer}>
                  <RenderDetails
                    label_1={
                      participantDetails?.status === 'training_approved'
                        ? 'Approved Date'
                        : 'Rejected Date'
                    }
                    value_1={moment(participantDetails?.actionTakenOn).format(
                      'DD-MM-YYYY',
                    )}
                    label_2={
                      participantDetails?.status === 'training_approved'
                        ? 'Approved By'
                        : 'Rejected By'
                    }
                    value_2={participantDetails?.actionTakenBy}
                  />
                </View>
              )}
            </View>
          </ScrollView>
          {/* <View style={styles.buttonContainer}>
            <Button
              buttonStyle={[styles.width45]}
              label="Decline"
              type="outlined"
              onPress={() => {}}
            />
            <Button
              buttonStyle={styles.width45}
              label="Approve"
              onPress={() => {}}
            />
          </View> */}
        </View>
      }
    />
  );
};

export default Diffusion_TrainingFarmerDetails;
