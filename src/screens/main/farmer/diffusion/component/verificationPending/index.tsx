import React from 'react';
import {Text, View} from 'react-native';
import {COLORS, FONTS} from '../../../../../../themes';
import {styles} from './styles';

const VerificationPending: React.FC = () => {
  return (
    <View style={styles.bodyContainer_1}>
      <View style={styles.bodyContainer}>
        <Text style={FONTS.txtStyleFuturaMedium(18, COLORS.primary)}>
          Account verification pending
        </Text>
      </View>
      {emptyData.map((item, index) => {
        return (
          <View key={index?.toString()} style={styles.emptyDataContainer} />
        );
      })}
    </View>
  );
};

export default VerificationPending;

const emptyData = [
  {
    id: 1,
  },
  {
    id: 2,
  },
  {
    id: 3,
  },
];
