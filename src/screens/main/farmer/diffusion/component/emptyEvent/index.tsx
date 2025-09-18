import React from 'react';
import {Text, View} from 'react-native';
import {styles} from './styles';

import EmptyEventSvg from '../../../../../../assets/svg/farmerEvent/emptyEvent.svg';

const EmptyEvent: React.FC = () => {
  return (
    <View style={styles.emptyEventContainer}>
      <EmptyEventSvg />
      <Text style={styles.emptyEventText}>
        No events available at the moment.
      </Text>
      <Text
        style={
          styles.emptyEventmessage
        }>{`We'll let you know when updates arrive!`}</Text>
    </View>
  );
};

export default EmptyEvent;
