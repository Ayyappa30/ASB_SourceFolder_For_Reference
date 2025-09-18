// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../themes';

export const styles = StyleSheet.create({
  container: {flex: 1},
  bodyContentContainer: {flexGrow: 1, padding: moderateScale(20)},
  backContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dashboardTxt: {
    marginLeft: moderateScale(10),
    ...FONTS.txtStyleFuturaSemiBold(22, COLORS.primary),
  },
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(20),
    marginBottom: moderateScale(20),
  },
  fontWeight700: {
    fontWeight: 700,
  },
  statusContainer: {
    paddingVertical: moderateScale(3),
    paddingHorizontal: moderateScale(10),
    borderRadius: scale(30),
    gap: scale(1),
  },
  quantityContainer: {
    width: scale(15),
    height: verticalScale(15),
    borderRadius: scale(30),
    borderWidth: scale(0.75),
    justifyContent: 'center',
    alignItems: 'center',
  },
  labelStyle: FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
  buttonContainer: {
    gap: scale(15),
    marginTop: moderateScale(50),
  },
});
