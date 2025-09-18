// core
import React, {useRef, useState} from 'react';
import {
  FlatList,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {moderateScale, verticalScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS, IMAGES} from '../../../../../themes';
import {styles} from './styles';

// svg icons
import Search from '../../../../../assets/svg/common/search.svg';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../routes';

// custom components
import BaseContainer from '../../../../../components/baseContainer';
import {MainHeader} from '../../../../../components/header';
import InputField from '../../../../../components/inputField';

const CC_Assessment: React.FC = () => {
  const dummyData = [
    {
      id: 1,
      groupName: 'RISS Group - 1',
      groupManager: 'Abdul Rahim',
      location: 'Location',
      participant: [
        {participantName: 'John Doe'},
        {participantName: 'Marie Anne'},
      ],
    },
    {
      id: 2,
      groupName: 'RISS Group - 2',
      groupManager: 'Abdul Rahim',
      location: 'Location',
      participant: [
        {participantName: 'John Doe'},
        {participantName: 'Marie Anne'},
      ],
    },
    {
      id: 3,
      groupName: 'RISS Group - 3',
      groupManager: 'Abdul Rahim',
      location: 'Location',
      participant: [
        {participantName: 'John Doe'},
        {participantName: 'Marie Anne'},
      ],
    },
  ];
  const navigation = useNavigation<NavigationProp>();

  // state
  const [searchText, setSearchText] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [assessmentList, setAssessmentList] = useState<any[]>([]);

  // ref
  const debounceTimeoutRef = useRef<any>(null);

  const renderItem = ({item}: any) => {
    return (
      <TouchableOpacity
        style={{marginBottom: moderateScale(15)}}
        activeOpacity={0.5}
        onPress={() =>
          navigation.navigate('cc_assessmentDetails_fieldOfficer', {data: item})
        }>
        <ImageBackground
          source={IMAGES.EventCardBg_3}
          style={styles.groupContainer}
          resizeMode="cover">
          <View style={styles.groupContainer_1}>
            <Text
              style={FONTS.txtStyleFuturaSemiBold(20, COLORS.primary)}
              numberOfLines={1}>
              {item?.groupName}
            </Text>

            <View style={styles.seperator1} />

            <View style={styles.detailsContainer}>
              <View style={styles.detailsContainer_1}>
                <Text
                  style={styles.createdText}
                  numberOfLines={
                    1
                  }>{`Group manager: ${item?.groupManager}`}</Text>
                <View style={styles.seperator2} />
                <Text
                  style={styles.createdText}
                  numberOfLines={1}>{`Location: ${item?.location}`}</Text>
              </View>

              <View style={styles.avatarcontainer}>
                {item?.participant?.map((item: any, index: number) => {
                  if (index < 5) {
                    let backgroundColor = COLORS.green_7;
                    if (index === 0) {
                      backgroundColor = COLORS.blue_3;
                    } else if (index === 1) {
                      backgroundColor = COLORS.red_5;
                    } else if (index === 2) {
                      backgroundColor = COLORS.yellow_1;
                    } else if (index === 3) {
                      backgroundColor = COLORS.violet_4;
                    }
                    return (
                      <View
                        style={[
                          styles.avatar,
                          {
                            backgroundColor: backgroundColor,
                          },
                        ]}
                        key={index?.toString()}>
                        <Text
                          style={FONTS.txtStyleFuturaRegular(10, COLORS.white)}>
                          {item?.participantName?.charAt(0).toUpperCase()}
                        </Text>
                      </View>
                    );
                  }
                })}
                {item?.participantName?.length > 5 && (
                  <Text style={styles.extraCountTxt}>
                    {item?.participantName?.length - 5}+
                  </Text>
                )}
              </View>
            </View>
          </View>
        </ImageBackground>
      </TouchableOpacity>
    );
  };

  const onChangeText = (value: string) => {
    setSearchText(value);
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    debounceTimeoutRef.current = setTimeout(() => {
      console.log(page);
      console.log(hasMore);
      console.log(assessmentList);
      setPage(1);
      setHasMore(true);
      setAssessmentList([]);
    }, 500);
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={<MainHeader navigation={navigation} />}
      bodyChildren={
        <View style={styles.flex_1}>
          <View style={styles.headerContainer}>
            <Text style={styles.headerTxt}>RISS Group</Text>
            <View style={{marginTop: moderateScale(10)}}>
              <InputField
                inputStyle={{height: '100%'}}
                inputBoxStyle={{height: verticalScale(40)}}
                placeholder="Search Event"
                placeholderTextColor={COLORS.gray_1}
                value={searchText}
                onChange={onChangeText}
                leftIcon={<Search />}
              />
            </View>
          </View>

          <View>
            <FlatList
              data={dummyData}
              renderItem={renderItem}
              keyExtractor={item => item?.id?.toString()}
              contentContainerStyle={styles.contentContainer}
              onEndReachedThreshold={0.5}
              ListEmptyComponent={<View></View>}
            />
          </View>
        </View>
      }
    />
  );
};

export default CC_Assessment;
