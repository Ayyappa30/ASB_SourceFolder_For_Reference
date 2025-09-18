import React, {ReactNode} from 'react';
import {Linking, Text, View} from 'react-native';
import {COLORS} from '../../../../../../../themes';
import {formatString} from '../../../../../../../utility/common';
import {styles} from './styles';

const RenderDetails = ({
  label_1,
  value_1,
  label_2,
  value_2,
  status = '',
}: {
  label_1?: string;
  value_1?: string;
  label_2?: string;
  value_2?: string | ReactNode;
  status?: string;
}) => {
  const colors = (item: string) => {
    if (item == 'verified') {
      return COLORS.green_20;
    } else if (item == 'not_verified') {
      return COLORS.orange_10;
    } else if (item == 'in_progress') {
      return COLORS.blue_21;
    } else if (item == 'rejected') {
      return COLORS.red_1;
    }
  };

  const textColor = (item: string) => {
    if (status === 'verified') {
      return COLORS.green_7;
    } else if (status === 'not_verified') {
      return COLORS.orange_6;
    } else if (status === 'in_progress') {
      return COLORS.blue_4;
    }
    return COLORS.red_1;
  };

  const getStatusText = (status: string) => {
    if (status === 'in_progress') {
      return 'Partially Verified';
    } else if (status === 'not_verified') {
      return 'Yet To Verify';
    } else if (status === 'verified') {
      return 'Verified';
    } else if (status === 'rejected') {
      return 'Rejected';
    }
  };

  return (
    <View style={styles.infoContainer_1}>
      {label_1 && (
        <View style={styles.infoContainer_2}>
          <View style={styles.infoContainer_3}>
            <Text style={styles.labelStyle}>{label_1} </Text>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.valueStyle}>
                {formatString(value_1) || '-'}
              </Text>
              {!!status && (
                <View
                  style={[
                    styles.farmerStatusContainer,
                    {
                      backgroundColor: colors(status) ?? COLORS.gray_2,
                      borderRadius: 10,
                    },
                  ]}>
                  <Text
                    style={[styles.farmerStatus, {color: textColor(status)}]}>
                    {getStatusText(status)}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>
      )}
      {label_2 && (
        <View style={styles.infoContainer_2}>
          <View style={styles.infoContainer_3}>
            <Text style={styles.labelStyle}>{label_2} </Text>
            <View style={{flexDirection: 'row'}}>
              {typeof value_2 === 'string' ? (
                <Text style={styles.valueStyle}>
                  {formatString(value_2) ?? '-'}
                </Text>
              ) : (
                value_2
              )}
              {!!status && (
                <View
                  style={[
                    styles.farmerStatusContainer,
                    {
                      backgroundColor: colors(status) ?? COLORS.gray_2,
                      borderRadius: 10,
                    },
                  ]}>
                  <Text
                    style={[styles.farmerStatus, {color: textColor(status)}]}>
                    {getStatusText(status)}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default RenderDetails;
