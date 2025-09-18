import React from 'react';
import {StyleSheet, View} from 'react-native';
import Svg, {
  Circle,
  Defs,
  Line,
  LinearGradient,
  Path,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

interface ScoreGaugeProps {
  score: number;
  maxScore: number;
}

const ScoreGauge: React.FC<ScoreGaugeProps> = ({score, maxScore}) => {
  const size = 250; // Size of the component
  const radius = 100; // Arc radius
  const strokeWidth = 15;
  const centerX = size / 2;
  const centerY = size - 30; // Adjusted center for perfect alignment

  // Convert score to angle (-90° to +90°)
  const angle = (score / maxScore) * 180 - 90;
  const radians = (angle * Math.PI) / 180;
  const pointerX = centerX + radius * Math.cos(radians);
  const pointerY = centerY + radius * Math.sin(radians);

  // Function to generate a full semi-circle arc path
  const getArcPath = () => {
    const startX = centerX + radius * Math.cos((-90 * Math.PI) / 180);
    const startY = centerY + radius * Math.sin((-90 * Math.PI) / 180);
    const endX = centerX + radius * Math.cos((90 * Math.PI) / 180);
    const endY = centerY + radius * Math.sin((90 * Math.PI) / 180);
    return `M ${startX} ${startY} A ${radius} ${radius} 0 1 1 ${endX} ${endY}`;
  };

  return (
    <View style={styles.container}>
      <Svg width={size} height={size * 2.7}>
        <Defs>
          <LinearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor="#D64545" />
            <Stop offset="50%" stopColor="#F4C842" />
            <Stop offset="100%" stopColor="#A1D884" />
          </LinearGradient>
        </Defs>

        {/* Grey Background Arc */}
        <Path
          d={getArcPath()}
          stroke="#D3D3D3"
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Colored Arc */}
        <Path
          d={getArcPath()}
          stroke="url(#gaugeGradient)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
        />

        {/* Pointer */}
        <Line
          x1={centerX}
          y1={centerY}
          x2={pointerX}
          y2={pointerY}
          stroke="#2C3E50"
          strokeWidth={4}
        />
        <Circle cx={centerX} cy={centerY} r={7} fill="#2C3E50" />
        <Circle cx={pointerX} cy={pointerY} r={6} fill="#2C3E50" />

        {/* Labels (0-10) */}
        {[...Array(11)].map((_, i) => {
          const labelAngle = (i / 10) * 180 - 90;
          const labelX =
            centerX + (radius + 15) * Math.cos((labelAngle * Math.PI) / 180);
          const labelY =
            centerY + (radius + 15) * Math.sin((labelAngle * Math.PI) / 180);
          return (
            <SvgText
              key={i?.toString()}
              x={labelX}
              y={labelY}
              fontSize="12"
              fill="#333"
              textAnchor="middle">
              {i}
            </SvgText>
          );
        })}
      </Svg>

      {/* Score Display */}
      {/* <Text style={styles.scoreText}>{score}</Text>
      <Text style={styles.label}>Score: {score >= maxScore * 0.5 ? "Eligible" : "Not Eligible"}</Text> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 20,
    backgroundColor: 'red',
  },
  scoreText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginTop: -15,
  },
  label: {
    fontSize: 16,
    color: '#555',
  },
});

export default ScoreGauge;
