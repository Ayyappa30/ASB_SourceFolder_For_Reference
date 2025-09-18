// core
import React, {useEffect, useState} from 'react';
import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

// svg icons
import AttendanceSvg from '../../../../../../assets/svg/training/dashboard/attendance.svg';
import Form from '../../../../../../assets/svg/training/dashboard/form.svg';
import ParticipantsSvg from '../../../../../../assets/svg/training/dashboard/participants.svg';
import ResourcesSvg from '../../../../../../assets/svg/training/dashboard/resources.svg';
import RightChevron from '../../../../../../assets/svg/training/dashboard/rightChevron.svg';
import TotalParticipants from '../../../../../../assets/svg/training/dashboard/totalParticipants.svg';
import TotalResources from '../../../../../../assets/svg/training/dashboard/totalResources.svg';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../../routes';

// redux
import {useAppDispatch} from '../../../../../../redux/hooks';
import {getTrainingStatusRequest} from '../../../../../../redux/slices/main/fieldOfficer/diffusion/trainingModuleSlice';

// custom components
import BaseContainer from '../../../../../../components/baseContainer';
import {MainHeader} from '../../../../../../components/header';

const Diffusion_TrainingDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  //states
  const [statusList, setStatusList] = useState([
    {
      id: 1,
      icon: <TotalParticipants />,
      title: 'Total Participants',
      count: '',
    },
    {
      id: 2,
      icon: <TotalResources />,
      title: 'Total Resources',
      count: '',
    },
    {
      id: 3,
      icon: <Form />,
      title: 'Forms Received',
      count: '',
    },
    {
      id: 2,
      icon: <Form />,
      title: 'Forms Pending',
      count: '',
    },
  ]);
  const [menuList] = useState([
    {
      id: 1,
      icon: <ParticipantsSvg />,
      title: 'Participants',
      onPress: () =>
        navigation.navigate('diffusion_trainingParticipantsList_fieldOfficer'),
    },
    {
      id: 2,
      icon: <ResourcesSvg />,
      title: 'Resources',
      onPress: () =>
        navigation.navigate('diffusion_trainingModuleList_fieldOfficer'),
    },
    {
      id: 3,
      icon: <AttendanceSvg />,
      title: 'Attendance',
      onPress: () => navigation.navigate('diffusion_attendance_fieldOfficer'),
    },
  ]);

  const getTotals = () => {
    dispatch(
      getTrainingStatusRequest({
        data: {},
        async callBack(response: any) {
          console.log('object', response);
          const updatedStatusList = [
            {
              id: 1,
              icon: <TotalParticipants />,
              title: 'Total Participants',
              count: response?.totalParticipants,
            },
            {
              id: 2,
              icon: <TotalResources />,
              title: 'Total Resources',
              count: response?.totalLessons,
            },
            {
              id: 3,
              icon: <Form />,
              title: 'Forms Received',
              count: response?.submittedCount,
            },
            {
              id: 2,
              icon: <Form />,
              title: 'Forms Pending',
              count: response?.pendingForms,
            },
          ];

          setStatusList(updatedStatusList);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  useEffect(() => {
    getTotals();
  }, []);

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={<MainHeader navigation={navigation} />}
      bodyChildren={
        <View>
          <Text
            style={[
              styles.title,
              FONTS.txtStyleFuturaSemiBold(22, COLORS.primary),
            ]}>
            Training
          </Text>
          <FlatList
            data={statusList}
            numColumns={2}
            keyExtractor={item => item.id.toString()}
            renderItem={({item}) => (
              <View style={styles.statusContainer}>
                {item?.icon}
                <View style={styles.statusTextContainer}>
                  <Text
                    style={FONTS.txtStyleFuturaRegular(14, COLORS.gray_1)}
                    numberOfLines={1}>
                    {item?.title}
                  </Text>
                  <Text
                    style={FONTS.txtStyleFuturaSemiBold(16, COLORS.primary)}>
                    {item?.count}
                  </Text>
                </View>
              </View>
            )}
            contentContainerStyle={{padding: moderateScale(5)}}
          />

          <FlatList
            data={menuList}
            style={{marginTop: moderateScale(5)}}
            keyExtractor={item => item.id.toString()}
            renderItem={({item}) => (
              <TouchableOpacity
                activeOpacity={0.5}
                onPress={item?.onPress}
                style={styles.optionContainer}>
                <View style={styles.optionTextContainer}>
                  {item?.icon}
                  <Text
                    style={FONTS.txtStyleFuturaMedium(16, COLORS.primary)}
                    numberOfLines={1}>
                    {item?.title}
                  </Text>
                </View>
                <RightChevron />
              </TouchableOpacity>
            )}
            contentContainerStyle={{padding: moderateScale(5)}}
          />
        </View>
      }
    />
  );
};

export default Diffusion_TrainingDashboard;
