// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: {padding: 20, flex: 1},
  bodyContentContainer: {flexGrow: 1, paddingBottom: moderateScale(20)},
  buttonContainer: {
    backgroundColor: COLORS.white,
    padding: moderateScale(20),
  },
  addBtnContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: moderateScale(10),
  },
  addBtn: {
    paddingVertical: moderateScale(9),
    paddingHorizontal: moderateScale(17),
    flexDirection: 'row',
    gap: scale(8),
    borderRadius: scale(6),
    alignItems: 'center',
    borderWidth: scale(1),
    borderColor: COLORS.primary,
  },
  farmerHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: moderateScale(10),
  },
  farmerTitle: FONTS.txtStyleFuturaSemiBold(18, COLORS.black_1),
  closeIconContainer: {alignSelf: 'flex-end', marginBottom: 20},
  modalContentContainer: {alignItems: 'center', gap: 25},
  promptContainer: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaRegular(19, COLORS.blue_11),
  },
  promptContainer_1: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
  },
  modalFooter: {flexDirection: 'row', gap: 20},
  modalFooterBtn: {width: '45%'},
});
