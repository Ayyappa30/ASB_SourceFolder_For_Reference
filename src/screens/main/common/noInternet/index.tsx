import React from 'react';
import {Text, View} from 'react-native';
import NoInternet from '../../../../assets/svg/common/no_internet.svg';
import BaseContainer from '../../../../components/baseContainer';
import {styles} from './styles';

import {COLORS, FONTS} from '../../../../themes';

const No_InternetScreen: React.FC = () => {
  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={<View></View>}
      bodyChildren={
        <View style={styles.container}>
          <NoInternet />
          <View style={styles.textContainer}>
            <Text style={[FONTS.txtStyleFuturaSemiBold(18, COLORS.black)]}>
              No Internet Connection Found
            </Text>
            <Text style={[FONTS.txtStyleFuturaMedium(16, COLORS.black)]}>
              Please Check your connection or Try again
            </Text>
          </View>
          {/* <TouchableOpacity style={styles.tryAgainButton}>
            <REFRESH_WHITE />
            <Text style={[FONTS.txtStyleFuturaMedium(16, COLORS.white)]}>
              Try Again
            </Text>
          </TouchableOpacity> */}
        </View>
      }
    />
  );
};

export default No_InternetScreen;
