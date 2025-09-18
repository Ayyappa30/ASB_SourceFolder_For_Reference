// core
import React, {useState} from 'react';
import {
  Animated,
  ScrollView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import {scale} from 'react-native-size-matters';
import {TabView} from 'react-native-tab-view';

// styles and themes
import {COLORS, FONTS} from '../../../../../../../themes';
import {styles} from './styles';

// utility
import {formatString, getInitials} from '../../../../../../../utility/common';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../../routes';

// custom components
import BaseContainer from '../../../../../../../components/baseContainer';
import Button from '../../../../../../../components/button';
import {NavigationHeader} from '../../../../../../../components/header';
import DiffusionConsentSurvey from './consentSurvey';
import DiffusionDemographicsInformation from './demographicsInformation';
import DiffusionPost3MonthsSurvey from './post3MonthsSurvey';
import DiffusionPostSurvey from './postSurvey';
import DiffusionPreSurvey from './preSurvey';

const RenderProfile = ({farmerDetails}: {farmerDetails: any}) => {
  return (
    <View style={styles.nameContainer}>
      {farmerDetails?.profileImageUrl ? (
        <FastImage
          source={{
            uri: farmerDetails?.profileImageUrl,
            priority: FastImage.priority.high,
            cache: FastImage.cacheControl.immutable,
          }}
          style={styles.farmerImage}
        />
      ) : (
        <View style={[styles.farmerImage, styles.letterStyle]}>
          <Text style={styles.letterTxt}>
            {getInitials(farmerDetails?.participantName)}
          </Text>
        </View>
      )}
      <View style={styles.farmerDetailsContainer}>
        <View style={styles.space_1}>
          <Text numberOfLines={1} style={styles.farmerName}>
            {formatString(farmerDetails?.participantName)}
          </Text>
          <Text
            style={
              styles.farmerId
            }>{`Participant ID#${farmerDetails?.id}`}</Text>
        </View>
        <View
          style={[
            styles.statusContainer,
            {
              backgroundColor: COLORS.red_8,
            },
          ]}>
          <Text style={FONTS.txtStyleFuturaSemiBold(10, COLORS.primary)}>
            {formatString(farmerDetails?.eventParticipationMode)}
          </Text>
        </View>
      </View>
    </View>
  );
};

const Diffusion_Training_SurveyResponse: React.FC = ({route}: any) => {
  const layout = useWindowDimensions();
  const navigation = useNavigation<NavigationProp>();
  const farmerDetails = route?.params?.data;
  const activeIndex = route?.params?.activeTabIndex;

  const [index, setIndex] = useState(activeIndex ?? 0);

  const renderScene = ({route}: {route: any}) => {
    switch (route.key) {
      case 'first':
        return <DiffusionConsentSurvey farmerDetails={farmerDetails} />;
      case 'second':
        return (
          <DiffusionDemographicsInformation farmerDetails={farmerDetails} />
        );
      case 'third':
        return <DiffusionPreSurvey farmerDetails={farmerDetails} />;
      case 'fourth':
        return <DiffusionPostSurvey farmerDetails={farmerDetails} />;
      case 'fifth':
        return <DiffusionPost3MonthsSurvey farmerDetails={farmerDetails} />;
      default:
        return null;
    }
  };

  const routes = [
    {key: 'first', title: 'Consent Survey'},
    {key: 'second', title: 'Demographics Information'},
    {key: 'third', title: 'Pre Survey'},
    {key: 'fourth', title: 'Post Survey'},
    {key: 'fifth', title: 'Post 3 Months Survey'},
  ];

  const renderTabBar = (props: any) => {
    return (
      <View style={styles.tabBarContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer_1}>
          {props.navigationState.routes.map((route: any, i: any) => {
            const isActive = props.navigationState.index === i;
            return (
              <TouchableOpacity
                key={i?.toString()}
                style={styles.container_2}
                onPress={() => setIndex(i)}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: scale(2),
                  }}>
                  <Animated.Text
                    style={[
                      FONTS.txtStyleFuturaRegular(
                        14,
                        isActive ? COLORS.primary : COLORS.gray_1,
                      ),
                    ]}>
                    {route.title}
                  </Animated.Text>
                </View>

                {isActive && (
                  <View
                    style={{
                      width: '120%',
                      height: scale(3),
                      backgroundColor: COLORS.primary,
                      marginTop: scale(5),
                    }}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={<NavigationHeader title="Survey" navigation={navigation} />}
      bodyChildren={
        <View style={styles.container}>
          <View style={{flex: 1}}>
            <RenderProfile farmerDetails={farmerDetails} />

            <TabView
              navigationState={{index, routes}}
              renderScene={renderScene}
              renderTabBar={renderTabBar}
              onIndexChange={setIndex}
              initialLayout={{width: layout.width}}
            />
            <View style={styles.btnContainer}>
              <Button label="Close" onPress={() => navigation.goBack()} />
            </View>
          </View>
        </View>
      }
    />
  );
};

export default Diffusion_Training_SurveyResponse;
