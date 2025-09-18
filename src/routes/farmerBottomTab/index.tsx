// core
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import React from 'react';
import {Text, View} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../themes';
import {styles} from './styles';

// svg icons
import Compliance from '../../assets/svg/farmerBottomTab/compliance.svg';
import Document from '../../assets/svg/farmerBottomTab/document.svg';
import Home from '../../assets/svg/farmerBottomTab/home.svg';
import HomeActive from '../../assets/svg/farmerBottomTab/homeActive.svg';
import More from '../../assets/svg/farmerBottomTab/more.svg';
import Training from '../../assets/svg/farmerBottomTab/training.svg';

// routes
import {useAppSelector} from '../../redux/hooks';
import screenPath from '../screenPath';

const Tab = createBottomTabNavigator();

interface ScreenItem {
  id: number;
  name: string;
  component: React.ComponentType<any>;
  title: string;
  icon: any;
  active: any;
}

const FarmerBottomTab: React.FC = () => {
  const {userDetails} = useAppSelector(state => state?.auth);
  const screenItem: ScreenItem[] = [
    {
      id: 1,
      name: 'home',
      component:
        userDetails?.pillar === 'certification_and_compliance'
          ? screenPath?.CC_FarmerHome
          : screenPath?.FarmerHome,
      title: 'Home',
      icon: <Home />,
      active: <HomeActive />,
    },
    {
      id: 2,
      name: 'training',
      component:
        userDetails?.pillar === 'certification_and_compliance'
          ? screenPath?.CC_Training_Farmer
          : screenPath?.Training,
      title: 'Training',
      icon: <Training />,
      active: <Training stroke={COLORS.primary} />,
    },
    {
      id: 3,
      name: 'documents',
      component: screenPath?.Documents,
      title: 'Documents',
      icon: <Document />,
      active: <Document stroke={COLORS.primary} />,
    },
    {
      id: 4,
      name: 'compliance',
      component: screenPath?.Compliance,
      title: 'Compliance',
      icon: <Compliance />,
      active: <Compliance stroke={COLORS.primary} />,
    },
    {
      id: 5,
      name: 'more',
      component: screenPath?.More,
      title: 'More',
      icon: <More />,
      active: <More stroke={COLORS.primary} />,
    },
  ];

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: styles.container,
      }}>
      {screenItem.map(tab => (
        <Tab.Screen
          key={tab.id.toString()}
          name={tab.name}
          component={tab.component}
          options={{
            title: tab.title,
            headerShown: false,
            tabBarIcon: ({focused}: {focused: boolean}) =>
              focused ? tab.active : tab.icon,
            tabBarLabel: ({focused}: any) => (
              <View style={styles.container_1}>
                <Text
                  style={[
                    focused
                      ? FONTS.txtStyleFuturaMedium(11, COLORS.primary)
                      : FONTS.txtStyleFuturaMedium(11, COLORS.gray_1),
                    {textAlign: 'center'},
                  ]}>
                  {tab.title}
                </Text>
                {focused && <View style={styles.indicatorLine} />}
              </View>
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
};

export default FarmerBottomTab;
