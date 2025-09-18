import React, {useState} from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Pdf from 'react-native-pdf';

import BaseContainer from '../../../../../../../components/baseContainer';
import {NavigationHeader} from '../../../../../../../components/header';
import InputField from '../../../../../../../components/inputField';

import {COLORS} from '../../../../../../../themes';
import {styles} from './styles';

// svg
import CheckBox from '../../../../../../../assets/svg/approvals/checkbox.svg';
import UnCheckBox from '../../../../../../../assets/svg/approvals/uncheckbox.svg';
import Button from '../../../../../../../components/button';

const CC_PotentialDocumentEsign: React.FC = ({navigation}: any) => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <BaseContainer
      headerChild={
        <NavigationHeader title={'View E - Sign'} navigation={navigation} />
      }
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      bodyChildren={
        <View style={{flex: 1}}>
          <ScrollView style={styles.container}>
            <Pdf
              trustAllCerts={false}
              source={{
                uri: '',
              }}
              style={[styles.posterContainer_1]}
              renderActivityIndicator={() => (
                <ActivityIndicator color={COLORS.primary} size="small" />
              )}
            />

            <InputField
              label=""
              placeholder=""
              placeholderTextColor={COLORS.gray_1}
              value={''}
              // editable={false}
            />
            <View style={styles.checkBox}>
              <TouchableOpacity
                hitSlop={15}
                activeOpacity={0.5}
                style={[styles.checkboxStyle]}
                onPress={() => {
                  setIsChecked(pre => !pre);
                }}>
                {isChecked ? <CheckBox /> : <UnCheckBox />}
              </TouchableOpacity>
              <Text style={styles.checkBoxText}>
                By signing, I acknowledge understanding and agreeing to the
                terms of participation in the training program.
              </Text>
            </View>
          </ScrollView>
          <Button
            label="Keep Event"
            // type="outlined"
            buttonStyle={styles.buttonContainer}
            onPress={() => {}}
          />
        </View>
      }
    />
  );
};

export default CC_PotentialDocumentEsign;
