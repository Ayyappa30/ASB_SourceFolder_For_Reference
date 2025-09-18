// core
import { StyleSheet } from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../themes';
import { screenWidth } from '../../../../../../utility/common';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  buttonContainer: { margin: moderateScale(20), gap: scale(14) },
  dropdownContainer: {
    borderWidth: scale(1),
    borderRadius: scale(4),
    borderColor: COLORS.primary,
  },
  buttonContainer_1: { flexDirection: 'row', justifyContent: 'space-between' },
  container_1: {
    flex: 1,
    paddingHorizontal: moderateScale(20),
    paddingBottom: moderateScale(20),
  },
  farmerListContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(10),
  },

  container_2: { padding: moderateScale(20), flex: 1 },
  bodyContentContainer: { flexGrow: 1, paddingBottom: 20 },
  bodyContentContainer_1: { flexGrow: 1, paddingBottom: moderateScale(40) },
  infoContainer: {
    borderRadius: scale(10),
    paddingVertical: moderateScale(16),
    paddingHorizontal: moderateScale(20),
    gap: scale(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.36,
    shadowRadius: 6.68,

    elevation: 11,
    backgroundColor: COLORS.white,
  },
  infoContainer_1: {
    // flex: 1,
    flexDirection: 'row',
  },
  infoContainer_2: { flex: 0.5 },
  infoContainer_3: { gap: scale(2) },
  infoContainer_4: { flexDirection: 'row', alignItems: 'center', gap: scale(3) },
  labelStyle: FONTS.txtStyleFuturaMedium(12, COLORS.gray_8),
  valueStyle: FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
  space: { marginBottom: moderateScale(30) },
  btnContainer: {
    padding: moderateScale(20),
  },

  profileContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    borderRadius: scale(10),
    padding: moderateScale(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,

    elevation: 2,
    backgroundColor: COLORS.white,
  },
  profileInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  farmerImage: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(50),
  },
  hr: {
    width: '100%',
    height: moderateVerticalScale(1),
    backgroundColor: COLORS.gray_5,
    marginVertical: moderateScale(15),
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(20),
    marginBottom: moderateScale(10),
  },
  progressTopContainer: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressBarContainer: {
    flexDirection: 'row',
    gap: scale(15),
    alignItems: 'center',
  },
  grayBarContainer: {
    flex: 1,
    height: moderateVerticalScale(6),
    width: '100%',
    backgroundColor: COLORS.gray_3,
    borderRadius: scale(15),
  },
  orangeBarContainer: {
    height: moderateVerticalScale(6),
    backgroundColor: COLORS.orange_5,
    borderRadius: scale(15),
  },
  phaseStyle: FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
  percentageStyle: FONTS.txtStyleFuturaMedium(10, COLORS.gray_6),
  farmerName: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
  farmerId: FONTS.txtStyleFuturaRegular(14, COLORS.gray_6),
  farmerUpload: {
    marginVertical: moderateScale(15),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
  },
  infoContainer_5: { flexDirection: 'row', alignItems: 'center', gap: scale(3) },
  buttonContainer_2: { marginTop: moderateScale(20) },
  labelStyle_1: {
    marginBottom: moderateScale(10),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
  },
  imageContainer: {
    marginVertical: moderateScale(10),
    marginTop: moderateScale(15),
  },
  editIconContainer: {
    position: 'absolute',
    top: moderateScale(65),
    left: moderateScale(55),
    width: scale(15.14),
    height: scale(15.14),
    borderRadius: scale(30),
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: scale(70),
    height: moderateVerticalScale(70),
    borderRadius: scale(100),
    backgroundColor: COLORS.gray_12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: moderateScale(10),
  },
  searchItemContainer: {
    borderBottomWidth: scale(1),
    borderBottomColor: COLORS.gray_9,
    gap: scale(16),
  },
  container_3: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(8),
    gap: scale(12),
  },
  searchFarmerImg: {
    width: scale(24),
    height: scale(24),
    borderRadius: scale(40),
  },
  farmerName_1: FONTS.txtStyleFuturaRegular(12, COLORS.black_1),
  statusContainer: {
    paddingVertical: moderateScale(1.44),
    paddingHorizontal: moderateScale(8.64),
    borderRadius: scale(8.64),
  },
  required: { color: COLORS.primary },
  radioBtnContainer: { flexDirection: 'row', gap: moderateScale(40) },
  labelStyle_2: {
    marginTop: moderateScale(10),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
  },
  header: {
    textAlign: 'center',
    marginBottom: moderateScale(15),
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
  supportFormat: FONTS.txtStyleFuturaRegular(12, COLORS.gray_2),
  uploadButton: { marginTop: moderateScale(15) },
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
  optionContainer: {
    position: 'absolute',
    top: verticalScale(40),
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: scale(5),
    zIndex: 999,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  option_1: {
    padding: moderateScale(10),
    gap: scale(24),
    marginHorizontal: moderateScale(15),
    borderBottomWidth: scale(0.2),
    borderColor: COLORS.gray_1,
  },
  optionTitle: FONTS.txtStyleFuturaRegular(12, COLORS.black_1),
  letterStyle: {
    borderRadius: 25,
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTxt: FONTS.txtStyleFuturaMedium(12, COLORS.black),
  letterTxt_1: FONTS.txtStyleFuturaMedium(15, COLORS.black),
  searchButton: {
    marginHorizontal: moderateScale(20),
    width: screenWidth - moderateScale(40)
  }
});
