// core
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';

// styles and themes
import {StyleSheet} from 'react-native';
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: {flex: 1},
  contentContainerStyle: {padding: moderateScale(20)},
  cardContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    borderRadius: scale(10),
    flexDirection: 'row',
    marginVertical: moderateScale(10),
    overflow: 'hidden',
    flex: 1,
  },
  imgContainer: {
    width: scale(24),
  },
  mainContainer: {
    flex: 1,
    padding: moderateScale(15),
  },
  mainContainer_1: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: {flex: 1, gap: scale(10)},
  titleStyle: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
  descriptionStyle: FONTS.txtStyleFuturaRegular(14, COLORS.gray_7),
  btnContainer: {
    flexDirection: 'row',
    marginTop: moderateScale(15),
    backgroundColor: COLORS.orange_12,
    height: moderateVerticalScale(33),
    borderRadius: scale(8),
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(10),
  },
  imageStyle: {
    width: '100%',
    height: '100%',
  },
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
  },
  optionContainer_1: {
    position: 'absolute',
    width: scale(100),
    top: verticalScale(50),
    right: scale(20),
    backgroundColor: COLORS.white,
    borderRadius: scale(5),
    zIndex: 999,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  option_1: {
    paddingVertical: moderateScale(8),
    gap: scale(20),
    marginHorizontal: moderateScale(10),
    borderBottomWidth: scale(0.2),
    borderColor: COLORS.gray_1,
  },
  optionTitle: FONTS.txtStyleFuturaRegular(12, COLORS.black_1),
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
  header: {
    textAlign: 'center',
    marginBottom: moderateScale(15),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
  },
  chooseFile: {
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black_4),
  },
  supportFormat: FONTS.txtStyleFuturaRegular(12, COLORS.gray_2),
  uploadButton: {marginTop: moderateScale(15)},
  closeIconContainer: {alignSelf: 'flex-end', marginBottom: 20},
  modalContentContainer: {alignItems: 'center', gap: 25},
  promptContainer: {
    textAlign: 'center',
    paddingHorizontal: moderateScale(20),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_16),
  },
  modalFooter: {flexDirection: 'row', gap: 20},
  modalFooterBtn: {width: '45%'},
  buttonContainer: {flexDirection: 'row', justifyContent: 'space-between'},
  buttonContainer_1: {width: '48%', height: 40},
});
