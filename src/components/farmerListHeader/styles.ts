// core
import { StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../themes';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: moderateScale(15),
    borderBottomWidth: scale(1),
    borderBottomColor: COLORS.gray_5,
    paddingHorizontal: moderateScale(16),
    backgroundColor: COLORS.white,
    borderTopLeftRadius: scale(10),
    borderTopRightRadius: scale(10),
  },
  container_1: { flexDirection: 'row', alignItems: 'center' },
  checkboxStyle: { marginRight: moderateScale(8) },
  farmerText: {
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black_1),
  },
  countStyle: FONTS.txtStyleFuturaRegular(16, COLORS.black_1),
  searchOptionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(15),
  },
  rightIconContainer: {
    gap: scale(10),
    flexDirection: 'row',
    alignItems: 'center',
  },
});
