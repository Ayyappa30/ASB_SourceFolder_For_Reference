// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: {padding: moderateScale(20), flex: 1},
  bodyContentContainer: {
    flexGrow: 1,
    paddingBottom: moderateScale(20),
    justifyContent: 'space-between',
  },
  questionContainer: {
    paddingVertical: moderateScale(13),
    paddingHorizontal: moderateScale(15),
    borderRadius: scale(20),
    borderWidth: scale(1),
    borderColor: COLORS.gray_32,
    marginVertical: moderateScale(15),
    backgroundColor: COLORS.gray_33,
  },
  optionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: moderateScale(10),
  },
  labelStyle: FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
  addDropdownOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(4),
  },
  add: FONTS.txtStyleFuturaRegular(14, COLORS.gray_1),
  addQuestionContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    // marginTop: moderateScale(10),
  },
  addQuestion: {
    paddingVertical: moderateScale(9),
    paddingHorizontal: moderateScale(17),
    flexDirection: 'row',
    gap: scale(8),
    borderRadius: scale(6),
    alignItems: 'center',
    borderWidth: scale(1),
    borderColor: COLORS.primary,
  },
  addQuestionStyle: FONTS.txtStyleFuturaMedium(16, COLORS.primary),
  btnContainer: {
    padding: moderateScale(20),
  },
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
