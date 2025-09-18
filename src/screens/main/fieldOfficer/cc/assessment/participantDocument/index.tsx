// core
import React, {useState} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  CC_ParticipantDocumentRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';

const RenderFormButton = ({
  formData,
  setSelectedFarmIndex,
  selectedFarmIndex,
}: {
  formData: any;
  setSelectedFarmIndex: any;
  selectedFarmIndex: any;
}) => {
  return (
    <View style={styles.farmButtonRow}>
      {formData?.map((item: any, index: number) => {
        return (
          <TouchableOpacity
            key={index?.toString()}
            activeOpacity={0.5}
            onPress={() => {
              setSelectedFarmIndex(index);
            }}
            style={
              index == selectedFarmIndex
                ? styles.activeFarmButton
                : styles.inActiveFarmButton
            }>
            <Text
              style={[
                FONTS.txtStyleFuturaSemiBold(
                  14,
                  index == selectedFarmIndex ? COLORS.white : COLORS.primary,
                ),
              ]}>
              {`Farm ${index + 1}`}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const RenderProfile = ({participantDetails}: {participantDetails: any}) => {
  return (
    <View style={styles.nameContainer}>
      {participantDetails?.profileImageUrl ? (
        <FastImage
          source={{
            uri: participantDetails?.profileImageUrl,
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
      <View style={styles.farmerDetailsContainer}>
        <Text numberOfLines={1} style={styles.farmerName}>
          {formatString(participantDetails?.participantName)}
        </Text>
        {participantDetails?.id && (
          <Text
            style={
              styles.farmerId
            }>{`Participant ID#${participantDetails?.id}`}</Text>
        )}
      </View>
      <View style={styles.statusContainer}>
        <Text
          style={[
            FONTS.txtStyleFuturaMedium(12, COLORS.green_7),
            {marginLeft: moderateScale(5)},
          ]}>
          Eligible
        </Text>
      </View>
    </View>
  );
};

const RenderFormDetails = ({
  formData,
  handleOnPress,
  selectedFarmIndex,
}: {
  formData: any;
  handleOnPress: (item: any) => void;
  selectedFarmIndex: any;
}) => {
  return (
    <View>
      {formData[selectedFarmIndex]?.groupDetails?.map(
        (item: any, index: number) => {
          return (
            <TouchableOpacity
              key={index?.toString()}
              activeOpacity={0.5}
              style={styles.formDetailsContainer}
              onPress={() => handleOnPress(item)}>
              <View style={styles.formDetailsContainer_1}>
                <View>
                  <Text style={FONTS.txtStyleFuturaMedium(14, COLORS.gray_34)}>
                    {item?.title}
                  </Text>
                  <Text style={FONTS.txtStyleFuturaMedium(12, COLORS.gray_17)}>
                    Jun 06, 2025
                  </Text>
                </View>
                <Text
                  style={FONTS.txtStyleFuturaMedium(
                    12,
                    item?.completionStatus === 100
                      ? COLORS.green_3
                      : COLORS.primary,
                  )}>
                  {item?.completionStatus === 100 ? 'Completed' : 'Incomplete'}
                </Text>
              </View>
              {item?.completionStatus > 0 && (
                <View
                  style={[
                    item?.completionStatus === 100
                      ? styles.progressBar_1
                      : styles.progressBar,
                    {width: `${item?.completionStatus}%`},
                  ]}
                />
              )}
            </TouchableOpacity>
          );
        },
      )}
    </View>
  );
};

const CC_ParticipantDocument: React.FC = () => {
  const dummyData = [
    {
      id: 1,
      groupDetails: [
        {
          id: 1,
          title: 'Soil Verification',
          completionStatus: 10,
        },
        {
          id: 2,
          title: 'GQA',
          completionStatus: 100,
        },
        {
          id: 3,
          title: 'Ganoderma Census',
          completionStatus: 40,
        },
        {
          id: 4,
          title: 'Farmer Assessment',
          completionStatus: 30,
        },
        {
          id: 5,
          title: 'Farm Improvement Plan',
          completionStatus: 20,
        },
      ],
    },
    {
      id: 2,
      groupDetails: [
        {
          id: 1,
          title: 'Soil Verification',
          completionStatus: 20,
        },
        {
          id: 2,
          title: 'GQA',
          completionStatus: 80,
        },
        {
          id: 3,
          title: 'Ganoderma Census',
          completionStatus: 40,
        },
        {
          id: 4,
          title: 'Farmer Assessment',
          completionStatus: 100,
        },
        {
          id: 5,
          title: 'Farm Improvement Plan',
          completionStatus: 25,
        },
      ],
    },
  ];
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_ParticipantDocumentRouteProp>();
  const participantDetails = route?.params?.data;

  // state
  const [selectedFarmIndex, setSelectedFarmIndex] = useState(0);
  const [formData] = useState(dummyData);

  const handleOnPress = (item: any) => {
    if (item?.title == 'Soil Verification') {
      navigation.navigate('cc_soilVerification_fieldOfficer', {
        participantDetails: participantDetails,
        groupDetails: item,
      });
    } else if (item?.title == 'GQA') {
      navigation.navigate('cc_gqa_fieldOfficer', {
        participantDetails: participantDetails,
        groupDetails: item,
      });
    } else if (item?.title == 'Ganoderma Census') {
      navigation.navigate('cc_ganodermaCensus_fieldOfficer', {
        participantDetails: participantDetails,
        groupDetails: item,
      });
    } else if (item?.title == 'Farmer Assessment') {
      navigation.navigate('cc_farmerAssessment_fieldOfficer', {
        participantDetails: participantDetails,
        groupDetails: item,
      });
    } else if (item?.title == 'Farm Improvement Plan') {
      navigation.navigate('cc_farmImprovementPlan_fieldOfficer', {
        participantDetails: participantDetails,
        groupDetails: item,
      });
    }
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title={'Farm Assessment'} navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={styles.flex_1}>
            <RenderProfile participantDetails={participantDetails} />
            <Text style={styles.detailsTxt}>Details</Text>
            <RenderFormButton
              selectedFarmIndex={selectedFarmIndex}
              setSelectedFarmIndex={setSelectedFarmIndex}
              formData={formData}
            />
            <RenderFormDetails
              formData={formData}
              handleOnPress={handleOnPress}
              selectedFarmIndex={selectedFarmIndex}
            />
          </View>
        </ScrollView>
      }
    />
  );
};

export default CC_ParticipantDocument;
