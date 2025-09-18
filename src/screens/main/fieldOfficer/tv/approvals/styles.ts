// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';

export const styles = StyleSheet.create({
  container: {flex: 1},
  container_1: {
    padding: moderateScale(20),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  approvalTxt: {
    ...FONTS.txtStyleFuturaSemiBold(22, COLORS.primary),
  },
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    justifyContent: 'space-around',
    marginBottom: moderateScale(20),
    paddingHorizontal: moderateScale(20),
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(2),
  },
  quantityContainer: {
    width: scale(15),
    height: verticalScale(15),
    borderRadius: scale(30),
    borderWidth: scale(0.75),
    justifyContent: 'center',
    alignItems: 'center',
  },
  underline: {
    width: '120%',
    height: scale(2),
    backgroundColor: COLORS.primary,
    marginTop: scale(5),
  },
  headerTitleStyle: {
    ...FONTS.txtStyleFuturaSemiBold(22, COLORS.white),
  },
});
