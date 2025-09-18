// core
import {StyleSheet} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: {flex: 1},
  container_1: {
    alignItems: 'center',
    marginTop: moderateScale(70),
    paddingHorizontal: moderateScale(20),
  },
  emptyListContainer: {
    width: '100%',
    height: moderateVerticalScale(366),
    borderRadius: scale(20),
    borderWidth: scale(5),
    borderColor: COLORS.gray_5,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    borderStyle: 'dotted',
  },
  noModuleFound: FONTS.txtStyleFuturaMedium(24, COLORS.gray_2),
  addBtn: {
    paddingVertical: moderateScale(9),
    paddingHorizontal: moderateScale(17),
    borderRadius: scale(6),
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(15),
  },
  addText: FONTS.txtStyleFuturaMedium(16, COLORS.white),
  cardContainer: {
    height: moderateScale(76),
    borderRadius: scale(10),
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    flexDirection: 'row',
    marginBottom: moderateScale(15),
  },
  imgContainer_1: {
    width: scale(99),
    backgroundColor: COLORS.primary,
    margin: moderateScale(5),
    marginRight: moderateScale(0),
    borderRadius: scale(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsContainer: {
    justifyContent: 'space-around',
    flex: 1,
    marginHorizontal: moderateScale(10),
  },
  title: FONTS.txtStyleFuturaSemiBold(15, COLORS.black_3),
  detailsContainer_1: {flexDirection: 'row', justifyContent: 'space-between'},
  space: {gap: scale(2)},
  labelStyle: FONTS.txtStyleFuturaRegular(12, COLORS.gray_7),
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: scale(10),
  },
  contentContainer: {paddingHorizontal: moderateScale(20)},
  title_1Container: {padding: moderateScale(20), gap: scale(3)},
  title_1: FONTS.txtStyleFuturaSemiBold(22, COLORS.primary),
  title_2Container: {
    flexDirection: 'row',
    gap: scale(4),
    alignItems: 'center',
  },
  title_2: FONTS.txtStyleFuturaRegular(12, COLORS.gray_7),
  header_1: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
  },
  uploadContainer: {
    padding: moderateScale(20),
    borderRadius: scale(4),
    borderWidth: scale(1),
    borderStyle: 'dashed',
    borderColor: '#0885864D',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scale(8),
    marginVertical: moderateScale(10),
  },
  chooseFile: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_4),
  supportFormat: {
    ...FONTS.txtStyleFuturaRegular(12, COLORS.gray_2),
    textAlign: 'center',
  },
  uploadButton: {marginTop: moderateScale(15)},
  fileContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  closeIconContainer: {alignSelf: 'flex-end', marginBottom: 20},
  modalContentContainer: {alignItems: 'center', gap: 25},
  promptContainer: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(15, COLORS.gray_16),
  },
  modalFooter: {flexDirection: 'row', gap: 20},
  modalFooterBtn: {width: '45%', height: 40},
});
