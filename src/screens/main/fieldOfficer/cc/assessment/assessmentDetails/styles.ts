// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  flex_1: {flex: 1},
  container: {
    padding: moderateScale(20),
    flex: 1,
    marginBottom: moderateScale(40),
  },
  headerTxt: {
    ...FONTS.txtStyleFuturaSemiBold(22, COLORS.primary),
    marginBottom: moderateScale(20),
  },
  farmerListContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(10),
    marginBottom: moderateScale(40),
  },
  statusContainer: {
    paddingVertical: moderateScale(2),
    paddingHorizontal: moderateScale(12),
    gap: scale(10),
    backgroundColor: COLORS.green_20,
    borderRadius: scale(12),
  },
});
