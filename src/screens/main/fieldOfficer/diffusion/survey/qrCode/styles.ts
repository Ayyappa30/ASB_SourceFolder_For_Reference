// core
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';

// styles and themes
import {StyleSheet} from 'react-native';
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: {flex: 1},
  QRContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: moderateScale(25),
  },
  header: {
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
    maxWidth: scale(220),
  },
  qrImg: {
    height: scale(286),
    width: scale(286),
    marginVertical: moderateScale(15),
  },
  buttonContainer: {padding: moderateScale(20)},
  urlButton: {
    height: verticalScale(40),
    //   width: '100%',
    backgroundColor: COLORS.orange_12,
    borderRadius: scale(4),
    margin: moderateScale(20),
    paddingHorizontal: moderateScale(10),
    marginTop: moderateScale(50),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  url: {
    ...FONTS.txtStyleFuturaRegular(16, COLORS.black),
    maxWidth: '85%',
  },
});
