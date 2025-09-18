// core
import {types} from '@react-native-documents/picker';
import React, {useState} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  CC_SoilVerificationRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';
import {documentPicker} from '../../../../../../utility/documentPicker';

// svg icons
import Upload from '../../../../../../assets/svg/modal/uploadIcon.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';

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
              {formatString(value_1) ?? '-'}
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

const CC_SoilVerification: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_SoilVerificationRouteProp>();
  const participantDetails = route?.params?.participantDetails;
  const data = route?.params?.groupDetails;
  const [groupDetails, setGroupDetails] = useState(data);

  const pickImage = async () => {
    const pickedFile = await documentPicker([types.images]);
    if (pickedFile) {
      setGroupDetails((prev: any) => ({
        ...prev,
        images: [...(prev?.images ?? []), pickedFile.uri],
      }));
    }
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Soil Verification" navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flex: 1}}>
            <View style={{flex: 1}}>
              <RenderProfile participantDetails={participantDetails} />
              <View style={styles.infoContainer}>
                <RenderDetails
                  label_1={'Farm ID'}
                  value_1={groupDetails?.eventName}
                  label_2={'CC'}
                  value_2={groupDetails?.eventId}
                />

                <RenderDetails
                  label_1={'Program'}
                  value_1={groupDetails?.location}
                  label_2={'Batch'}
                  value_2={groupDetails?.numberOfParticipant}
                />

                <RenderDetails
                  label_1={'Farmer Verification'}
                  value_1={groupDetails?.eventMode}
                  label_2={'Type of Soil'}
                  value_2={groupDetails?.numberOfParticipant}
                />

                <RenderDetails
                  label_1={'Front 2040 Cm'}
                  value_1={groupDetails?.location}
                  label_2={'Front 4060 Cm'}
                  value_2={groupDetails?.numberOfParticipant}
                />

                <RenderDetails
                  label_1={'Front 6080 Cm'}
                  value_1={groupDetails?.location}
                  label_2={'Front 80100 Cm'}
                  value_2={groupDetails?.numberOfParticipant}
                />

                <RenderDetails
                  label_1={'Front 020 Cm'}
                  value_1={groupDetails?.location}
                  label_2={'Front 2040 Cm'}
                  value_2={groupDetails?.numberOfParticipant}
                />

                <RenderDetails
                  label_1={'Front 4060 Cm'}
                  value_1={groupDetails?.location}
                  label_2={'Front 6080 Cm'}
                  value_2={groupDetails?.numberOfParticipant}
                />

                <RenderDetails
                  label_1={'Front 80100 Cm'}
                  value_1={groupDetails?.location}
                  label_2={'Water Level'}
                  value_2={groupDetails?.numberOfParticipant}
                />

                <RenderDetails
                  label_1={'Remarks'}
                  value_1={groupDetails?.location}
                />

                <View style={styles.infoContainer_3}>
                  <Text style={styles.valueStyle}>Add Image</Text>
                  <View style={{flexDirection: 'row'}}>
                    <TouchableOpacity
                      onPress={() => pickImage()}
                      activeOpacity={0.5}
                      style={styles.addImgContainer}>
                      <Upload width={scale(23.2)} height={scale(20.1)} />
                      <Text
                        style={FONTS.txtStyleFuturaMedium(10, COLORS.primary)}>
                        Add Images
                      </Text>
                    </TouchableOpacity>

                    <ScrollView horizontal>
                      {groupDetails?.images?.map((item: any, index: number) => {
                        return (
                          <View
                            key={index?.toString()}
                            style={styles.imgContainer}>
                            <FastImage
                              source={{
                                uri: item,
                                priority: FastImage.priority.high,
                                cache: FastImage.cacheControl.immutable,
                              }}
                              style={styles.imgStyle}
                            />
                          </View>
                        );
                      })}
                    </ScrollView>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      }
    />
  );
};

export default CC_SoilVerification;
