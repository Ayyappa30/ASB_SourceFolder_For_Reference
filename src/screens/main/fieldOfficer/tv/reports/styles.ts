// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';

export const styles = StyleSheet.create({
  flex_1: {flex: 1},
  headerText: {
    ...FONTS.txtStyleFuturaSemiBold(22, COLORS.primary),
    padding: moderateScale(20),
  },
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    justifyContent: 'space-between',
    marginBottom: moderateScale(25),
    paddingHorizontal: moderateScale(20),
  },
  contentContainer: {
    paddingHorizontal: moderateScale(25),
    gap: moderateScale(20),
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  underline: {
    width: '120%',
    height: scale(2),
    backgroundColor: COLORS.primary,
    marginTop: scale(5),
  },
});
