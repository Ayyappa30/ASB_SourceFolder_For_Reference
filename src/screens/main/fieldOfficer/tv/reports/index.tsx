// core
import React, {useState} from 'react';
import {
  Animated,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {TabView} from 'react-native-tab-view';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../routes';

// custom components
import BaseContainer from '../../../../../components/baseContainer';
import {MainHeader} from '../../../../../components/header';
import TvApprovedReports from './approvedReports';
import TvDocumentReports from './documentReports';
import TvReport from './report';
import TvScoreReports from './scoreCardReports';
import TvTttpDataReports from './ttpDataReports';

const TV_Reports: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const layout = useWindowDimensions();

  // states
  const [index, setIndex] = useState(0);

  const renderScene = ({route}: {route: any}) => {
    switch (route.key) {
      case 'first':
        return <TvReport />;
      case 'second':
        return <TvTttpDataReports />;
      case 'third':
        return <TvDocumentReports />;
      case 'fourth':
        return <TvScoreReports />;
      case 'fifth':
        return <TvApprovedReports />;
      default:
        return null;
    }
  };

  const routes = [
    {key: 'first', title: 'Report'},
    {key: 'second', title: 'TTP Data reports'},
    {key: 'third', title: 'Documents'},
    // {key: 'fourth', title: 'Scorecard'},
    {key: 'fifth', title: 'Approved'},
  ];

  const renderTabBar = (props: any) => {
    return (
      <View style={styles.tabBarContainer}>
        {/* <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}> */}
        {props.navigationState.routes.map((route: any, i: any) => {
          const isActive = props.navigationState.index === i;
          return (
            <TouchableOpacity
              key={i?.toString()}
              style={{
                alignItems: 'center',
              }}
              onPress={() => setIndex(i)}>
              <View style={styles.headerContainer}>
                <Animated.Text
                  style={[
                    isActive
                      ? FONTS.txtStyleFuturaSemiBold(14, COLORS.primary)
                      : FONTS.txtStyleFuturaRegular(14, COLORS.gray_1),
                  ]}>
                  {route.title}
                </Animated.Text>
              </View>

              {isActive && <View style={styles.underline} />}
            </TouchableOpacity>
          );
        })}
        {/* </ScrollView> */}
      </View>
    );
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={<MainHeader navigation={navigation} />}
      bodyChildren={
        <View style={styles.flex_1}>
          <Text style={styles.headerText}>Reports & Analytics</Text>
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

export default TV_Reports;
