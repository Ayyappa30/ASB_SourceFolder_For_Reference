// core
import React, {useEffect, useState} from 'react';
import {FlatList, ScrollView, Text, TouchableOpacity, View} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';
import {styles} from './styles';

// routes
import {DrawerScreenProps} from '@react-navigation/drawer';

// redux
import {useAppDispatch} from '../../../../../redux/hooks';
import {getSurveyEventListRequest} from '../../../../../redux/slices/main/fieldOfficer/diffusion/surveyModuleSlice';

// svg icons
import DownArrow from '../../../../../assets/svg/common/downArrow.svg';
import Search from '../../../../../assets/svg/common/search.svg';
import UpArrow from '../../../../../assets/svg/common/upArrow.svg';

// custom components
import {scale} from 'react-native-size-matters';
import BaseContainer from '../../../../../components/baseContainer';
import Button from '../../../../../components/button';
import {MainHeader} from '../../../../../components/header';
import InputField from '../../../../../components/inputField';
import SurveyEventCard from '../../../../../components/surveyEventCard';

const Diffusion_Survey: React.FC<DrawerScreenProps<any>> = ({navigation}) => {
  const dispatch = useAppDispatch();

  // state
  const [searchText, setSearchText] = useState('');
  const [eventList, setEventList] = useState<any[]>([]);
  const [toggleOngoing, setToggleOngoing] = useState(true);
  const [toggleUpcoming, setToggleUpcoming] = useState(false);
  const [toggleCompleted, setToggleCompleted] = useState(false);

  const getEventList = async () => {
    dispatch(
      getSurveyEventListRequest({
        data: {
          search: searchText,
        },
        async callBack(response: any) {
          const newData =
            Array.isArray(response?.data) && response?.data?.length > 0
              ? response?.data
              : [];
          setEventList(newData);
        },
        async errCallBack(error: any) {
          console.error('Error fetching modules:', error);
        },
      }),
    );
  };

  const renderItem = ({item}: any) => {
    return <SurveyEventCard item={item} />;
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setEventList([]);
      getEventList();
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchText]);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={<MainHeader navigation={navigation} />}
      bodyChildren={
        <View style={styles.flex_1}>
          <View style={styles.inputContainer}>
            <InputField
              placeholder="Search Event"
              placeholderTextColor={COLORS.gray_1}
              value={searchText}
              onChange={value => {
                setSearchText(value);
              }}
              leftIcon={<Search />}
            />
          </View>
          <ScrollView
            style={styles.flex_1}
            contentContainerStyle={styles.bodyContentContainer}
            nestedScrollEnabled={true}>
            <View>
              <TouchableOpacity
                style={styles.toggleOptionContainer}
                activeOpacity={0.5}
                onPress={() => setToggleOngoing(!toggleOngoing)}>
                <Text style={FONTS.txtStyleFuturaSemiBold(18, COLORS.gray_30)}>
                  Ongoing Events
                </Text>
                <View>
                  {toggleOngoing ? (
                    <UpArrow width={scale(12)} height={scale(12)} />
                  ) : (
                    <DownArrow width={scale(12)} height={scale(12)} />
                  )}
                </View>
              </TouchableOpacity>
              {toggleOngoing && (
                <FlatList
                  data={eventList?.filter(event => event?.status == 'ongoing')}
                  renderItem={renderItem}
                  keyExtractor={item => item.id}
                  contentContainerStyle={styles.contentContainer}
                  onEndReachedThreshold={0.5}
                  ListEmptyComponent={<View></View>}
                />
              )}
            </View>

            <View>
              <TouchableOpacity
                style={styles.toggleOptionContainer}
                activeOpacity={0.5}
                onPress={() => setToggleUpcoming(!toggleUpcoming)}>
                <Text style={FONTS.txtStyleFuturaSemiBold(18, COLORS.gray_30)}>
                  Upcoming Events
                </Text>
                <View>
                  {toggleUpcoming ? (
                    <UpArrow width={scale(12)} height={scale(12)} />
                  ) : (
                    <DownArrow width={scale(12)} height={scale(12)} />
                  )}
                </View>
              </TouchableOpacity>
              {toggleUpcoming && (
                <FlatList
                  data={eventList?.filter(event => event?.status == 'upcoming')}
                  contentContainerStyle={styles.contentContainer}
                  renderItem={renderItem}
                  keyExtractor={item => item.id}
                  onEndReachedThreshold={0.5}
                  ListEmptyComponent={<View></View>}
                />
              )}
            </View>

            <View>
              <TouchableOpacity
                style={styles.toggleOptionContainer}
                activeOpacity={0.5}
                onPress={() => setToggleCompleted(!toggleCompleted)}>
                <Text style={FONTS.txtStyleFuturaSemiBold(18, COLORS.gray_30)}>
                  Completed Events
                </Text>
                <View>
                  {toggleCompleted ? (
                    <UpArrow width={scale(12)} height={scale(12)} />
                  ) : (
                    <DownArrow width={scale(12)} height={scale(12)} />
                  )}
                </View>
              </TouchableOpacity>
              {toggleCompleted && (
                <FlatList
                  data={eventList?.filter(
                    event => event?.status == 'completed',
                  )}
                  contentContainerStyle={styles.contentContainer}
                  renderItem={renderItem}
                  keyExtractor={item => item.id}
                  onEndReachedThreshold={0.5}
                  ListEmptyComponent={<View></View>}
                />
              )}
            </View>
          </ScrollView>

          <View style={styles.btnContainer}>
            <Button
              label="All Surveys"
              onPress={() =>
                navigation.navigate('diffusion_allSurvey_fieldOfficer')
              }
            />
          </View>
        </View>
      }
    />
  );
};

export default Diffusion_Survey;
