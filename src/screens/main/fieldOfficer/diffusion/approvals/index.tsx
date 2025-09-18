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
import DiffusionRegistrationList from './registrationList';
import DiffusionTrainingList from './trainingList';

const Diffusion_Approvals: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const layout = useWindowDimensions();

  // state
  const [index, setIndex] = useState(0);
  const [noOfItems, setNoOfItems] = useState({
    Registration: 0,
    TrainingCompleted: 0,
  });

  const routes = [
    {key: 'first', title: 'Registration'},
    {key: 'second', title: 'Training Completed'},
  ];

  const renderScene = ({route}: {route: any}) => {
    switch (route.key) {
      case 'first':
        return (
          <DiffusionRegistrationList
            noOfItems={noOfItems?.Registration}
            setNoOfItems={setNoOfItems}
          />
        );
      case 'second':
        return (
          <DiffusionTrainingList
            noOfItems={noOfItems?.TrainingCompleted}
            setNoOfItems={setNoOfItems}
          />
        );
      default:
        return null;
    }
  };

  const renderTabBar = (props: any) => {
    const formatCount = (count: number) => {
      return count > 99 ? '99+' : count?.toString();
    };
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
              <View style={styles.headerContainer}>
                <Animated.Text
                  style={
                    isActive
                      ? FONTS.txtStyleFuturaSemiBold(14, COLORS.primary)
                      : FONTS.txtStyleFuturaRegular(14, COLORS.gray_1)
                  }>
                  {route.title}
                </Animated.Text>
                <View
                  style={[
                    styles.quantityContainer,
                    {borderColor: isActive ? COLORS.primary : COLORS.gray_1},
                  ]}>
                  <Text
                    style={FONTS.txtStyleFuturaMedium(
                      8,
                      isActive ? COLORS.primary : COLORS.gray_1,
                    )}>
                    {formatCount(
                      i === 0
                        ? noOfItems.Registration
                        : noOfItems.TrainingCompleted,
                    )}
                  </Text>
                </View>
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
            Approvals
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

export default Diffusion_Approvals;
