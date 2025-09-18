import React from 'react';
import {View, Text} from 'react-native';

// styles and themes
import {styles} from './styles';
import {COLORS} from '../../../../../../themes';

interface Step {
  label: string;
  key: string;
  activeIcon: any;
  inActiveIcon: any;
  completedIcon: any;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
  lineColor?: string;
  constainerStyle?: any;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({
  steps,
  currentStep,
  lineColor,
  constainerStyle,
}) => {
  return (
    <View style={[styles.stepContainer, constainerStyle]}>
      {steps?.map((step, index) => (
        <View key={step.key} style={styles.stepWrapper}>
          <View
            style={[
              styles.circle,
              lineColor && {borderColor: lineColor},
              (() => {
                if (currentStep > index) {
                  return styles.completedCircle;
                } else if (currentStep === index) {
                  return styles.currentCircle;
                } else if (currentStep + 1 === index) {
                  return {borderColor: COLORS.primary, borderWidth: 1};
                }
                return null;
              })(),
            ]}>
            {(() => {
              let icon;
              if (currentStep > index) {
                icon = step?.completedIcon;
              } else if (currentStep === index) {
                icon = step?.activeIcon;
              } else {
                icon = step?.inActiveIcon;
              }
              return icon;
            })()}
          </View>
          <Text
            style={[
              (() => {
                if (currentStep > index) {
                  return styles.activeLabel;
                } else if (currentStep === index) {
                  return styles.activeLabel;
                } else {
                  return styles.inActiveLabel;
                }
              })(),
            ]}>
            {step.label}
          </Text>
          {index < steps.length - 1 && (
            <View
              style={
                currentStep > index - 1
                  ? [styles.line, {backgroundColor: COLORS.primary}]
                  : [styles.line, lineColor && {backgroundColor: lineColor}]
              }
            />
          )}
        </View>
      ))}
    </View>
  );
};

export default StepIndicator;
