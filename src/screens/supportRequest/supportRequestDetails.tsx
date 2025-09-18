// core
import React, {useEffect, useState} from 'react';
import {ScrollView, Text, View} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../themes';
import {styles} from './styles';

// custom components
import BaseContainer from '../../components/baseContainer';
import Button from '../../components/button';
import {NavigationHeader} from '../../components/header';
import InputField from '../../components/inputField';

const SupportRequestDetails = ({route, navigation}: any) => {
  console.log('props', route?.params?.data);
  const [value, setValue] = useState(route?.params?.data);

  useEffect(() => {
    setValue(route?.params?.data);
  }, [route?.params?.data]);

  // Extract status label
  let statusLabel = '';
  let statusBackgroundColor = COLORS.green_6;
  if (value?.status == 1) {
    statusLabel = 'Ongoing';
    statusBackgroundColor = COLORS.orange_4;
  } else if (value?.status == 2) {
    statusLabel = 'pending';
    statusBackgroundColor = COLORS.red_3;
  } else {
    statusLabel = 'Completed';
  }

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader title="Support Request" navigation={navigation} />
      }
      bodyChildren={
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.bodyContentContainer}>
          <View style={{flexDirection: 'row', justifyContent: 'flex-end'}}>
            <View
              style={[
                styles.statusContainer,
                {
                  backgroundColor: statusBackgroundColor,
                },
              ]}>
              <Text style={FONTS.txtStyleFuturaSemiBold(12, COLORS.white)}>
                {statusLabel}
              </Text>
            </View>
          </View>

          <InputField
            label="Farmer ID"
            placeholder="Farmer ID"
            placeholderTextColor={COLORS.gray_1}
            value={value?.farmerId ?? ''}
            editable={false}
            labelStyle={styles.labelStyle}
          />

          <InputField
            label="Farmer name"
            placeholder="farmer name"
            placeholderTextColor={COLORS.gray_1}
            value={value?.name ?? ''}
            editable={false}
            labelStyle={styles.labelStyle}
          />

          <InputField
            label="Request date"
            placeholder="Request date"
            placeholderTextColor={COLORS.gray_1}
            value={value?.date ?? ''}
            editable={false}
            labelStyle={styles.labelStyle}
          />

          <InputField
            label="Contact Number"
            placeholder="Contact Number"
            placeholderTextColor={COLORS.gray_1}
            value={value?.phoneNumber ?? ''}
            editable={false}
            labelStyle={styles.labelStyle}
          />

          <InputField
            label="Comment"
            placeholder="Is this event online ?"
            placeholderTextColor={COLORS.gray_1}
            value={value?.comment ?? ''}
            editable={false}
            labelStyle={styles.labelStyle}
          />

          <View style={styles.buttonContainer}>
            <Button
              label="Call Farmer"
              type="outlined"
              labelStyle={FONTS.txtStyleFuturaMedium(16, COLORS.primary)}
              onPress={() => console.log('object')}
            />
            <Button
              label="Mark as Complete"
              labelStyle={FONTS.txtStyleFuturaMedium(16, COLORS.white)}
              onPress={() => console.log('object')}
            />
          </View>
        </ScrollView>
      }
    />
  );
};

export default SupportRequestDetails;
