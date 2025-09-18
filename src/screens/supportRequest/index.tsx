// core
import React, {useState} from 'react';
import {
  Animated,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';
import {TabView} from 'react-native-tab-view';

// navigations
import {DrawerScreenProps} from '@react-navigation/drawer';

// styles and themes
import {COLORS, FONTS} from '../../themes';
import {styles} from './styles';

// svg icons
import LeftArrow from '../../assets/svg/common/leftArrow_1.svg';
import Search from '../../assets/svg/common/search.svg';

// custom components
import BaseContainer from '../../components/baseContainer';
import {MainHeader} from '../../components/header';
import InputField from '../../components/inputField';
import All from './requestList/All';
import Completed from './requestList/Completed';
import Ongoing from './requestList/Ongoing';
import Pending from './requestList/Pending';

const SupportRequest: React.FC<DrawerScreenProps<any>> = ({navigation}) => {
  const layout = useWindowDimensions();

  // states
  const [searchText, setSearchText] = useState('');
  const [index, setIndex] = useState(0);
  const [noOfItems, setNoOfItems] = useState({
    all: 0,
    ongoing: 0,
    pending: 0,
    completed: 0,
  });

  const renderScene = ({route}: {route: any}) => {
    switch (route.key) {
      case 'first':
        return <All searchText={searchText} setNoOfItems={setNoOfItems} />;
      case 'second':
        return <Ongoing searchText={searchText} setNoOfItems={setNoOfItems} />;
      case 'third':
        return <Pending searchText={searchText} setNoOfItems={setNoOfItems} />;
      case 'fourth':
        return (
          <Completed searchText={searchText} setNoOfItems={setNoOfItems} />
        );
      default:
        return null;
    }
  };

  const routes = [
    {key: 'first', title: 'All'},
    {key: 'second', title: 'Ongoing'},
    {key: 'third', title: 'Pending'},
    {key: 'fourth', title: 'Completed'},
  ];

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

                {(() => {
                  let quantity = 0;
                  if (i === 0) {
                    quantity = noOfItems.all;
                  } else if (i === 1) {
                    quantity = noOfItems.ongoing;
                  } else if (i === 2) {
                    quantity = noOfItems.pending;
                  } else {
                    quantity = noOfItems.completed;
                  }
                  return (
                    <View
                      style={[
                        styles.quantityContainer,
                        {
                          borderColor: isActive
                            ? COLORS.primary
                            : COLORS.gray_1,
                        },
                      ]}>
                      <Text
                        style={FONTS.txtStyleFuturaRegular(
                          9,
                          isActive ? COLORS.primary : COLORS.gray_1,
                        )}>
                        {quantity}
                      </Text>
                    </View>
                  );
                })()}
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
      </View>
    );
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={<MainHeader navigation={navigation} />}
      bodyChildren={
        <View style={styles.container}>
          <View style={{padding: moderateScale(20)}}>
            <View style={styles.backContainer}>
              <TouchableOpacity
                activeOpacity={0.5}
                hitSlop={15}
                onPress={() => navigation.goBack()}>
                <LeftArrow />
              </TouchableOpacity>
              <Text style={styles.dashboardTxt}>Support Request</Text>
            </View>

            <View style={{marginTop: moderateScale(10)}}>
              <InputField
                placeholder="Search"
                placeholderTextColor={COLORS.gray_1}
                value={searchText}
                onChange={value => {
                  setSearchText(value);
                }}
                leftIcon={<Search />}
              />
            </View>
          </View>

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

export default SupportRequest;
