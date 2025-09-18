// core
import {Animated, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View} from 'react-native';
import React, {useState} from 'react';
import { TabView } from 'react-native-tab-view';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../routes';

// custom componets
import BaseContainer from '../../../../../components/baseContainer';
import CCInternalAudits from './internalAuditsTab';
import CCExternalAudits from './externalAuditsTab';
import { MainHeader } from '../../../../../components/header';

// styles and themes
import {styles} from './styles';
import { COLORS, FONTS } from '../../../../../themes';

const CCAuditReportList: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const layout = useWindowDimensions();

  const [index, setIndex] = useState(0);
  const routes = [
    {key: 'first', title: 'Internal Audits'},
    {key: 'second', title: 'External Audits'},
  ];

  const renderScene = ({route}: {route: any}) => {
    switch (route.key) {
      case 'first':
        return <CCInternalAudits />;
      case 'second':
        return <CCExternalAudits />;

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
                borderColor: 'red',
              }}
              onPress={() => setIndex(i)}>
              <View style={styles.headerContainer}>
                <Animated.Text
                  style={
                    isActive
                      ? FONTS.txtStyleFuturaSemiBold(14, COLORS.primary)
                      : FONTS.txtStyleFuturaRegular(14, COLORS.gray_1)
                  }>
                  {route.title}
                </Animated.Text>
              </View>

              {isActive && <View style={styles.underline} />}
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
      headerChild={<MainHeader navigation={navigation} />}
      bodyChildren={
        <View style={styles.bodyContainer}>
          <Text
            style={[
              FONTS.txtStyleFuturaSemiBold(22, COLORS.primary),
              styles.headerText,
            ]}>
            Audit Reports
          </Text>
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

export default CCAuditReportList;

