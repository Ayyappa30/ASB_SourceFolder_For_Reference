// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../themes';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: moderateScale(20),
    paddingTop: moderateScale(30),
  },
  bodyContentContainer: {
    flexGrow: 1,
    paddingBottom: moderateScale(20),
    gap: scale(25),
  },
  subHeading: {
    marginBottom: moderateScale(20),
    ...FONTS.txtStyleFuturaRegular(15, COLORS.black_1),
  },
  spacer_1: {marginTop: moderateScale(10)},
  labelStyle: FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
  optionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleStyle: FONTS.txtStyleFuturaRegular(18, COLORS.black),
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  btnContainer: {
    padding: moderateScale(20),
  },
  separator: {
    height: moderateScale(1.2),
    width: '100%',
    backgroundColor: COLORS.gray_9,
  },
});
