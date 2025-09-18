// core
import React, {useRef, useState} from 'react';
import {
  Animated,
  ScrollView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {TabView} from 'react-native-tab-view';
import { moderateScale, scale } from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {MainHeader} from '../../../../../../components/header';
import CCAuditCompletionTab from './auditCompletion';
import CCAuditReviewTab from './auditReview';
import CCEventRegistrationTab from './eventRegistration';
import CCTrainingCompletionTab from './trainingCompletion';

type Props = {};

const CCApprovalsList: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const layout = useWindowDimensions();

  const [index, setIndex] = useState(0);
  const [noOfItems, setNoOfItems] = useState({
    eventRegistration: 0,
    trainingCompletion: 0,
    auditReview: 0,
    auditCompletion: 0,
  });

  const tabBarScrollViewRef = useRef<ScrollView | null>(null);

  const routes = [
    {key: 'first', title: 'Event Registration'},
    {key: 'second', title: 'Training Completion'},
    {key: 'third', title: 'Audit Review'},
    {key: 'fourth', title: 'Audit Completion'},
  ];

  const renderScene = ({route}: {route: any}) => {
    switch (route.key) {
      case 'first':
        return (
          <CCEventRegistrationTab
            noOfItems={noOfItems?.eventRegistration}
            setNoOfItems={setNoOfItems}
          />
        );
      case 'second':
        return (
          <CCTrainingCompletionTab
            noOfItems={noOfItems?.trainingCompletion}
            setNoOfItems={setNoOfItems}
          />
        );
      case 'third':
        return (
          <CCAuditReviewTab
            noOfItems={noOfItems?.auditReview}
            setNoOfItems={setNoOfItems}
          />
        );
      case 'fourth':
        return (
          <CCAuditCompletionTab
            noOfItems={noOfItems?.auditCompletion}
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
        <ScrollView
          horizontal
          ref={tabBarScrollViewRef}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{paddingHorizontal: moderateScale(20)}}>
          {props.navigationState.routes.map((route: any, i: any) => {
            const isActive = props.navigationState.index === i;
            let count;
            if (i === 0) count = noOfItems.eventRegistration;
            else if (i === 1) count = noOfItems.trainingCompletion;
            else if (i === 2) count = noOfItems.auditReview;
            else count = noOfItems.auditCompletion;

            return (
              <TouchableOpacity
                key={i?.toString()}
                style={{
                  alignItems: 'center',
                  marginHorizontal: moderateScale(15),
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
                      {formatCount(count)}
                    </Text>
                  </View>
                </View>

                {isActive && <View style={styles.underline} />}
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
            onIndexChange={newIndex => {
              setIndex(newIndex);
              if (tabBarScrollViewRef.current) {
                tabBarScrollViewRef.current.scrollTo({
                  x: newIndex * scale(80), // Adjust the scroll position based on tab width
                  animated: true,
                });
              }
            }}
            initialLayout={{width: layout.width}}
          />
        </View>
      }
    />
  );
};
export default CCApprovalsList;
