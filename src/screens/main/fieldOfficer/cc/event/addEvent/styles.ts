// core
import { StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: {padding: moderateScale(20), flex: 1},
  bodyContentContainer: {flexGrow: 1, paddingBottom: moderateScale(20)},
  title: {
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
    marginVertical: moderateScale(10),
  },
  checkboxContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  checkboxcontainer_1: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: moderateScale(5),
    marginRight: moderateScale(15),
  },
  labelStyle: {
    marginLeft: moderateScale(5),
    ...FONTS.txtStyleFuturaRegular(14, COLORS.black_1),
    flex: 1,
  },
  moduleTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '45%',
    marginRight: '5%',
  },
  addBtnContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginVertical: moderateScale(10),
  },
  addBtn: {
    paddingVertical: moderateScale(5),
    paddingHorizontal: moderateScale(10),
    flexDirection: 'row',
    gap: scale(8),
    borderRadius: scale(6),
    alignItems: 'center',
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    borderStyle: 'dotted',
  },
  fileContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  linkNameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  title_1: {
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
    marginTop: moderateScale(10),
  },
  required: {color: COLORS.primary},
  btnContainer: {
    backgroundColor: COLORS.white,
    padding: moderateScale(20),
  },
  radioBtnContainer: {flexDirection: 'row', gap: moderateScale(40)},
  closeIconContainer: {alignSelf: 'flex-end', marginBottom: 1},
  modalContentContainer: {alignItems: 'center', gap: 25, paddingHorizontal: 40},
  promptContainer: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaRegular(19, COLORS.blue_11),
    marginTop: moderateScale(12),
  },
  promptContainer_1: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
    marginTop: moderateScale(20),
    marginBottom: moderateScale(25),
  },
  modalFooter: {flexDirection: 'row', gap: 20},
  modalFooterBtn: {width: '45%'},
  customContainer: {marginTop: -1, marginBottom: 10, marginVertical: 0},
  modalShadowContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
  },
});
