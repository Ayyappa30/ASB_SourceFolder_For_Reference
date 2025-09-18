// core
import {
  moderateScale,
  moderateVerticalScale,
  scale
} from 'react-native-size-matters';

// styles and themes
import { StyleSheet } from 'react-native';
import { COLORS } from '../../../../../../themes';
import { screenWidth } from '../../../../../../utility/common';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    justifyContent: 'space-around',
    paddingHorizontal: moderateScale(20),
    marginBottom: moderateScale(15)
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: (screenWidth - moderateScale(40)) / 2,
    height: moderateVerticalScale(40),
    borderWidth: scale(1),
    borderColor: COLORS.primary,
  },
  quantityContainer: {
    width: scale(15),
    height: scale(15),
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
  activeHeaderContainer: {
    height: moderateVerticalScale(40),
    width: (screenWidth - moderateScale(40)) / 2,
    backgroundColor: COLORS.primary,

  },
  leftRedious: {
    borderTopLeftRadius: moderateScale(5),
    borderBottomLeftRadius: moderateScale(5),
  },
  rightRedious: {
    borderTopRightRadius: moderateScale(5),
    borderBottomRightRadius: moderateScale(5),
  },
});
