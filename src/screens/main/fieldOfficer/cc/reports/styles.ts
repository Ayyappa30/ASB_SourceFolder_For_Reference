// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';

export const styles = StyleSheet.create({
  flex_1: {flex: 1},
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: moderateScale(20),
  },
  headerText: {
    ...FONTS.txtStyleFuturaSemiBold(22, COLORS.primary),
  },
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    justifyContent: 'space-between',
    marginBottom: moderateScale(25),
  },
  contentContainer: {
    paddingHorizontal: moderateScale(15),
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
  uploadBtnContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    paddingVertical: moderateScale(6),
    paddingHorizontal: moderateScale(12),
    flexDirection: 'row',
    gap: scale(12),
    borderRadius: scale(6),
    alignItems: 'center',
  },
});
