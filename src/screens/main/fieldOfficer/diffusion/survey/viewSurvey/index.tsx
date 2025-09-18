// core
import React from 'react';
import {FlatList, Text, View} from 'react-native';

// styles and themes
import {styles} from './styles';

// svg icons
import DownArrow from '../../../../../../assets/svg/common/downArrow_1.svg';
import Calendar from '../../../../../../assets/svg/event/calendar_1.svg';

// custom components
import ActionField from '../../../../../../components/actionField';
import BaseContainer from '../../../../../../components/baseContainer';
import Button from '../../../../../../components/button';
import {NavigationHeader} from '../../../../../../components/header';
import InputField from '../../../../../../components/inputField';
import {COLORS} from '../../../../../../themes';

const Diffusion_ViewSurvey: React.FC = ({route, navigation}: any) => {
  const data = [
    {
      id: '1',
      type: 'textInput',
      question: 'DF Pre Question ID',
      value: 'DF Pre Question ID',
    },
    {
      id: '2',
      type: 'dropdown',
      question: 'Gender',
      value: 'Male',
    },
    {
      id: '3',
      type: 'date',
      question: 'Date pre',
      value: '17-03-25',
    },
    {
      id: '4',
      type: 'textInput',
      question: 'DF Pre Question ID',
      value: 'DF Pre Question ID',
    },
  ];

  const renderItem = ({item}: any) => {
    if (item?.type == 'textInput') {
      return (
        <InputField
          label="DF Pre Question ID"
          placeholder="DF Pre Question ID"
          placeholderTextColor={COLORS.gray_1}
          value={'DF Pre Question ID'}
          editable={false}
        />
      );
    } else if (item?.type == 'dropdown') {
      return (
        <ActionField
          label="Gender"
          value={'Male'}
          placeholder="Select Gender"
          rightIcon={<DownArrow />}
        />
      );
    } else if (item?.type == 'date') {
      return (
        <ActionField
          label="Date pre"
          value={'16-03-25'}
          placeholder="Date pre "
          rightIcon={<Calendar />}
        />
      );
    } else {
      return <></>;
    }
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="View Survey" navigation={navigation} />
      }
      bodyChildren={
        <View style={styles.container}>
          <FlatList
            contentContainerStyle={styles.contentContainer}
            data={data}
            ListHeaderComponent={<Text style={styles.title}>Pre Survey</Text>}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            ListEmptyComponent={<View></View>}
          />
          <View style={styles.contentContainer}>
            <Button label="Close" onPress={() => navigation.goBack()} />
          </View>
        </View>
      }
    />
  );
};

export default Diffusion_ViewSurvey;
