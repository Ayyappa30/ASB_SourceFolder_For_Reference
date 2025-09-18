import React from 'react';
import {Text, View} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import {styles} from './styles';

// svg icon
import Profile from '../../../../../../assets/svg/farmerHomeScreen/profile.svg';
import {COLORS} from '../../../../../../themes';

const CircularProgress = ({
  size = 60,
  strokeWidth = 5,
  progress = 27,
  color = COLORS.primary,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <View style={styles.shadowContainer}>
      <View style={styles.profileStatusContainer}>
        <View style={{width: size, height: size}}>
          <Svg width={size} height={size}>
            <Circle
              stroke="#D9D9D9"
              fill="none"
              cx={size / 2}
              cy={size / 2}
              r={radius}
              strokeWidth={strokeWidth}
            />
            <Circle
              stroke={color}
              fill="none"
              cx={size / 2}
              cy={size / 2}
              r={radius}
              strokeWidth={strokeWidth}
              strokeDasharray={`${circumference}, ${circumference}`}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              rotation="-90"
              origin={`${size / 2}, ${size / 2}`}
            />
          </Svg>

          <View style={styles.centeredText}>
            <Profile />
          </View>
        </View>
        <View style={styles.profileStatusTextContainer}>
          <Text style={styles.profileText}>Your profile is incomplete</Text>
          <Text style={styles.profilePercentage}>27% completed</Text>
        </View>
      </View>
    </View>
  );
};

export default CircularProgress;
