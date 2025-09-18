// core
import {useNavigation} from '@react-navigation/native';
import {Text, TouchableOpacity, View} from 'react-native';
import {scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../themes';
import {styles} from './styles';

const SupportRequestCard = ({item}: any) => {
  const navigation = useNavigation();
  const text = (label: string, value: any) => {
    return (
      <View style={{flexDirection: 'row'}}>
        <Text style={FONTS.txtStyleFuturaRegular(12, COLORS.gray_7)}>
          {label}
        </Text>
        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={[
            FONTS.txtStyleFuturaRegular(12, COLORS.gray_7),
            {maxWidth: '55%'},
          ]}>
          {value}
        </Text>
      </View>
    );
  };
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() =>
        navigation.navigate('supportRequestDetails', {data: item})
      }>
      <View
        style={{
          flex: 0.15,
          backgroundColor: COLORS.primary,
          borderTopLeftRadius: scale(10),
          borderBottomLeftRadius: scale(10),
        }}></View>

      <View style={styles.detailsContainer}>
        <View style={styles.textContainer}>
          <Text
            numberOfLines={1}
            style={FONTS.txtStyleFuturaSemiBold(15, COLORS.black)}>
            {item?.name}
          </Text>
          <View style={{gap: scale(5)}}>
            {text('Farmer ID: ', item?.farmerId)}
            {text('Date: ', item?.date)}
          </View>
        </View>
        <View
          style={{
            justifyContent: 'center',
          }}>
          {/*
            Extract backgroundColor from nested ternary for clarity
          */}
          {(() => {
            let backgroundColor;
            let statusText;
            if (item?.status == 1) {
              backgroundColor = COLORS.orange_4;
              statusText = 'Ongoing';
            } else if (item?.status == 2) {
              backgroundColor = COLORS.red_3;
              statusText = 'Pending';
            } else {
              backgroundColor = COLORS.green_6;
              statusText = 'Completed';
            }
            return (
              <View
                style={[
                  styles.statusContainer,
                  {
                    backgroundColor,
                  },
                ]}>
                <Text style={FONTS.txtStyleFuturaRegular(12, COLORS.white)}>
                  {statusText}
                </Text>
              </View>
            );
          })()}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default SupportRequestCard;
