// core
import React, {useState} from 'react';
import {
  Animated,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import {TabView} from 'react-native-tab-view';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Diffusion_SurveyDetailsRouteProp,
  NavigationProp,
} from '../../../../../../routes';

// svg icons
import Qr from '../../../../../../assets/svg/event/QR.svg';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../components/header';
import DiffusionParticipantList from './participantList';
import DiffusionSurveyList from './surveyList';

const Diffusion_SurveyDetails: React.FC = () => {
  const layout = useWindowDimensions();

  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<Diffusion_SurveyDetailsRouteProp>();
  const eventData = route?.params?.data;

  //state
  const [index, setIndex] = useState(0);

  const routes = [
    {key: 'first', title: 'Participant List'},
    {key: 'second', title: 'Survey List'},
  ];

  const renderScene = ({route}: {route: any}) => {
    switch (route.key) {
      case 'first':
        return (
          <DiffusionParticipantList
            listTitle={'Registered Participant'}
            eventData={eventData}
          />
        );
      case 'second':
        return <DiffusionSurveyList eventData={eventData} />;
      default:
        return null;
    }
  };

  const renderTabBar = (props: any) => {
    return (
      <View style={styles.tabBarContainer}>
        {props.navigationState.routes.map((route: any, i: any) => {
          const isActive = props.navigationState.index === i;
          return (
            <TouchableOpacity
              key={i?.toString()}
              style={{
                alignItems: 'center',
              }}
              onPress={() => setIndex(i)}>
              <View
                style={[
                  styles.headerContainer,
                  isActive && styles.activeHeaderContainer,
                  i === 0 ? styles.leftRedious : styles.rightRedious,
                ]}>
                <Animated.Text
                  style={
                    isActive
                      ? FONTS.txtStyleFuturaSemiBold(14, COLORS.white)
                      : FONTS.txtStyleFuturaRegular(14, COLORS.primary)
                  }>
                  {route.title}
                </Animated.Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title={`Survey - ${eventData?.eventName}`}
          navigation={navigation}
          rightIcon={<Qr />}
          onRightIconPress={() => {
            navigation.navigate('diffusion_survey_qrCode_fieldOfficer');
          }}
        />
      }
      bodyChildren={
        <View style={{flex: 1, marginTop: moderateScale(20)}}>
          <TabView
            navigationState={{index, routes}}
            renderScene={renderScene}
            renderTabBar={renderTabBar}
            onIndexChange={setIndex}
            initialLayout={{width: layout.width}}
          />
        </View>
      }
    />
  );
};

export default Diffusion_SurveyDetails;
