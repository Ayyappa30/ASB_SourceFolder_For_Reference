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
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../routes';

// svg icons
import Upload from '../../../../../assets/svg/event/upload.svg';

// custom components
import BaseContainer from '../../../../../components/baseContainer';
import {MainHeader} from '../../../../../components/header';
import CCFarmerReports from './farmerReports';
import CCFarmReports from './farmReports';
import CCFFBReports from './ffbReports';
import CCFertilizerReports from './fertilizerReports';
import CCChemicalReports from './chemicalReports';
import CCExpenseReports from './expenseReports';
import CCWorkerReports from './workerReports';
import CCTrainingReports from './trainingReports';
import CCPremiumCalculationReports from './premiumCalculationReports';
import CCUploadedReports from './uploadedReports';

const CC_Reports: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const layout = useWindowDimensions();

  // states
  const [index, setIndex] = useState(0);

  // ref
  const tabBarScrollViewRef = useRef<ScrollView | null>(null);

  const renderScene = ({route}: {route: any}) => {
    switch (route.key) {
      case 'first':
        return <CCFarmerReports />;
      case 'second':
        return <CCFarmReports />;
      case 'third':
        return <CCFFBReports />;
      case 'fourth':
        return <CCFertilizerReports />;
      case 'fifth':
        return <CCChemicalReports />;
      case 'sixth':
        return <CCExpenseReports />;
      case 'seventh':
        return <CCWorkerReports />;
      case 'eighty':
        return <CCTrainingReports />;
      case 'ninety':
        return <CCPremiumCalculationReports />;
      case 'tenth':
        return <CCUploadedReports />;
      default:
        return null;
    }
  };

  const routes = [
    {key: 'first', title: 'Farmer'},
    {key: 'second', title: 'Farm'},
    {key: 'third', title: 'FFB'},
    {key: 'fourth', title: 'Fertilizer'},
    {key: 'fifth', title: 'Chemical'},
    {key: 'sixth', title: 'Expense'},
    {key: 'seventh', title: 'Worker'},
    {key: 'eighty', title: 'Training'},
    {key: 'ninety', title: 'Premium Calculation'},
    {key: 'tenth', title: 'Uploaded Reports'},
  ];

  const renderTabBar = (props: any) => {
    return (
      <View style={styles.tabBarContainer}>
        <ScrollView
          horizontal
          ref={tabBarScrollViewRef}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}>
          {props.navigationState.routes.map((route: any, i: any) => {
            const isActive = props.navigationState.index === i;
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
        <View style={styles.flex_1}>
          <View style={styles.container}>
            <Text style={styles.headerText}>Reports</Text>
            {index === 9 && (
              <TouchableOpacity
                activeOpacity={0.5}
                style={styles.uploadBtnContainer}
                onPress={() => {}}>
                <Upload width={18} height={18} />
                <Text style={FONTS.txtStyleFuturaMedium(14, COLORS.primary)}>
                  Upload Reports
                </Text>
              </TouchableOpacity>
            )}
          </View>
          <TabView
            navigationState={{index, routes}}
            renderScene={renderScene}
            renderTabBar={renderTabBar}
            onIndexChange={newIndex => {
              setIndex(newIndex);
              if (tabBarScrollViewRef.current) {
                tabBarScrollViewRef.current.scrollTo({
                  x: newIndex * scale(60), // Adjust the scroll position based on tab width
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

export default CC_Reports;
