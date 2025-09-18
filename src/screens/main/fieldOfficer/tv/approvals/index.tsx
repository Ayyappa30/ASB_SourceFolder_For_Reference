// core
import React from 'react';
import {Text, View} from 'react-native';

// styles and themes
import {styles} from './styles';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../../routes';

// custom components
import BaseContainer from '../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../components/header';
import TVApprovalsTraceList from './approvalsList/TraceList';

const TV_Approvals: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          titleStyle={styles.headerTitleStyle}
          title={'Approvals'}
          navigation={navigation}
        />
      }
      bodyChildren={
        <View style={styles.container}>
          <View style={styles.container_1}>
            <Text style={styles.approvalTxt}>Approvals</Text>
          </View>
          <TVApprovalsTraceList />
        </View>
      }
    />
  );
};

export default TV_Approvals;
