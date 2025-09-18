// core
import {StyleSheet} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: {padding: moderateScale(20), flex: 1},
  bodyContentContainer: {flexGrow: 1},
  qrContainer: {
    height: moderateVerticalScale(395),
    borderRadius: scale(10),
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.gray_4,
    shadowOffset: {width: 1, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 5,
  },
  qrImg: {
    width: scale(286),
    height: moderateVerticalScale(286),
  },
  buttonContainer_2: {gap: scale(15), padding: moderateScale(20)},
  eventTitle: {
    textAlign: 'center',
    marginVertical: moderateScale(20),
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
  },
});
