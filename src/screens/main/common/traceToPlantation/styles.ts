// core
import { StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../themes';

export const styles = StyleSheet.create({
  flex_1: { flex: 1 },
  tabBarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tabHeaderContainer: {
    gap: scale(10),
    padding: moderateScale(15),
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    // paddingTop: moderateScale(20),
  },
  buttonContainer: {
    backgroundColor: COLORS.white,
    padding: moderateScale(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  closeIconContainer: { alignSelf: 'flex-end', marginBottom: 20 },
  modalContentContainer: { alignItems: 'center', gap: 25 },
  promptContainer: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaRegular(19, COLORS.blue_11),
  },
  promptContainer_1: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
  },
  modalFooter: { flexDirection: 'row', gap: 20 },
  modalFooterBtn: { width: '45%' },
});
