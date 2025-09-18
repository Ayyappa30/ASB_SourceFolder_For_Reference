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
import FastImage from 'react-native-fast-image';
import {moderateScale, scale} from 'react-native-size-matters';
import {TabView} from 'react-native-tab-view';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {CC_GQARouteProp, NavigationProp} from '../../../../../../routes';

// utility
import {formatString, getInitials} from '../../../../../../utility/common';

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

const RenderGAPAnalysis = ({groupDetails}: {groupDetails: any}) => {
  return (
    <ScrollView
      style={{flex: 1}}
      contentContainerStyle={styles.bodyContentContainer}>
      <View style={styles.infoContainer}>
        <RenderDetails
          label_1={'Farm ID'}
          value_1={groupDetails?.eventName}
          label_2={'Sample Point'}
          value_2={groupDetails?.eventId}
        />

        <RenderDetails
          label_1={'Audit Date'}
          value_1={groupDetails?.location}
          label_2={'Palm Stat 1'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Palm Stat 2'}
          value_1={groupDetails?.eventMode}
          label_2={'NDef'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'KDef'}
          value_1={groupDetails?.location}
          label_2={'MgDef'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'BDef'}
          value_1={groupDetails?.location}
          label_2={'CuDef'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'White Stripe Symp'}
          value_1={groupDetails?.location}
          label_2={'Green Fronds'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Dry Fronds'}
          value_1={groupDetails?.location}
          label_2={'Frond Management'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Bunch Number'}
          value_1={groupDetails?.location}
          label_2={'Rot Bunch Upper'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Rot Bunch Below'}
          value_1={groupDetails?.location}
          label_2={'Loose Fruit LF'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'RB Damage'}
          value_1={groupDetails?.location}
          label_2={'Rod Damage'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Termites'}
          value_1={groupDetails?.location}
          label_2={'Trunk Epiphytes'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Palm Circle'}
          value_1={groupDetails?.location}
          label_2={'Interrow Score'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Woody Weed'}
          value_1={groupDetails?.location}
          label_2={'F Heap Arg'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails label_1={'Remarks'} value_1={groupDetails?.location} />
      </View>
    </ScrollView>
  );
};

const RenderGQA = ({groupDetails}: {groupDetails: any}) => {
  return (
    <ScrollView
      style={{flex: 1}}
      contentContainerStyle={styles.bodyContentContainer}>
      <View style={styles.infoContainer}>
        <RenderDetails
          label_1={'Farm ID'}
          value_1={groupDetails?.eventName}
          label_2={'Collection Centre'}
          value_2={groupDetails?.eventId}
        />

        <RenderDetails
          label_1={'Month Gap'}
          value_1={groupDetails?.location}
          label_2={'Year Gap'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'GAP Start Date'}
          value_1={groupDetails?.eventMode}
          label_2={'Quarter'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Audit Date'}
          value_1={groupDetails?.location}
          label_2={'Program'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Batch'}
          value_1={groupDetails?.location}
          // label_2={'Program'}
          // value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Main Road Maintenance'}
          value_1={groupDetails?.location}
          label_2={'Remarks Main Road Maintenance'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Main Road Maintenance'}
          value_1={groupDetails?.location}
          label_2={'Border Maintenance'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Border Maintenance'}
          value_1={groupDetails?.location}
          label_2={'Remarks BM'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Water Management'}
          value_1={groupDetails?.location}
          label_2={'Remarks WM'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Burning Activity'}
          value_1={groupDetails?.location}
          label_2={'Remarks BA'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Bunch Collection Area'}
          value_1={groupDetails?.location}
          label_2={'Remarks BCA'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Ganoderma MGT'}
          value_1={groupDetails?.location}
          label_2={'Remarks G'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Integrated Crop Live Stock Peat'}
          value_1={groupDetails?.location}
          label_2={'Remarks ICL'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Leaning Palms'}
          value_1={groupDetails?.location}
          label_2={'Remarks LP'}
          value_2={groupDetails?.numberOfParticipant}
        />

        <RenderDetails
          label_1={'Management of water level peat'}
          value_1={groupDetails?.location}
          label_2={'Remarks WL'}
          value_2={groupDetails?.numberOfParticipant}
        />
      </View>
    </ScrollView>
  );
};

const CC_GQA: React.FC = () => {
  const layout = useWindowDimensions();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<CC_GQARouteProp>();
  const participantDetails = route?.params?.participantDetails;
  const groupDetails = route?.params?.groupDetails;

  // state
  const [index, setIndex] = useState(0);

  // ref
  const tabBarScrollViewRef = useRef<ScrollView | null>(null);

  const renderTabBar = (props: any) => {
    return (
      <View style={styles.tabBarContainer}>
        <ScrollView
          horizontal
          ref={tabBarScrollViewRef}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{paddingHorizontal: moderateScale(20)}}>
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
                    style={
                      isActive
                        ? FONTS.txtStyleFuturaMedium(14, COLORS.primary)
                        : FONTS.txtStyleFuturaMedium(14, COLORS.gray_1)
                    }>
                    {route.title}
                  </Animated.Text>
                </View>

                <View
                  style={isActive ? styles.underline : styles.underline_1}
                />
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  const routes = [
    {key: 'first', title: 'GAP Analysis Farm Maintenance'},
    {key: 'second', title: 'GAP Analysis Sample Point'},
  ];

  const renderScene = ({route}: {route: any}) => {
    switch (route.key) {
      case 'first':
        return <RenderGQA groupDetails={groupDetails} />;
      case 'second':
        return <RenderGAPAnalysis groupDetails={groupDetails} />;
      default:
        return null;
    }
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={<NavigationHeader title="GQA" navigation={navigation} />}
      bodyChildren={
        <View style={styles.container}>
          <View style={{flex: 1}}>
            <RenderProfile participantDetails={participantDetails} />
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
        </View>
      }
    />
  );
};

export default CC_GQA;
