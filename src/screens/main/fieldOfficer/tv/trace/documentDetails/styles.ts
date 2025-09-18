// core
import { StyleSheet } from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../themes';
import { screenHeight, screenWidth } from '../../../../../../utility/common';

export const styles = StyleSheet.create({
  bodyContainer: { paddingTop: moderateScale(10) },
  Header: {
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
    marginBottom: moderateScale(20),
    marginTop: moderateScale(15),
  },
  subHeading: {
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
    // marginTop: moderateScale(10)
  },
  addBtnContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginVertical: moderateScale(10),
  },
  addBtn: {
    paddingVertical: moderateScale(9),
    paddingHorizontal: moderateScale(17),
    flexDirection: 'row',
    gap: scale(12),
    borderRadius: scale(6),
    alignItems: 'center',
    borderWidth: scale(1),
    borderColor: COLORS.primary,
  },
  padding: {
    marginTop: 10,
  },
  scrollView: {
    height: '90%',
    paddingHorizontal: moderateScale(20)
  },
  header: {
    textAlign: 'center',
    marginBottom: moderateScale(15),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
  },
  uploadContainer_1: {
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
  chooseFile: {
    fontWeight: '700',
    ...FONTS.txtStyleFuturaMedium(16, COLORS.black_4),
  },
  supportFormat: FONTS.txtStyleFuturaMedium(12, COLORS.gray_2),
  uploadButton: { marginTop: moderateScale(15) },
  modalContainerStyle: {
    width: '100%',
    height: screenHeight * 0.85,
    borderRadius: 0,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: screenHeight * 0.15

  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: moderateScale(20),
  },
  imageContainer: { width: '100%', height: moderateVerticalScale(539) },
  farmButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: moderateScale(9),
    marginTop: moderateScale(10),
    marginBottom: moderateVerticalScale(20)
  },
  inActiveFarmButton: {
    borderColor: COLORS.primary,
    borderWidth: 1,
    height: moderateScale(26),
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(16),
    borderRadius: moderateScale(4),
  },
  activeFarmButton: {
    height: moderateScale(26),
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(16),
    borderRadius: moderateScale(4),
    backgroundColor: COLORS.primary,
  },
  documentView: {
    ...FONTS.txtStyleFuturaMedium(20, COLORS.black),
    marginTop: moderateScale(20),
    marginBottom: 10,
    marginLeft: "7.5%"
  },
  pdfView: {
    marginBottom: 100,
    height: screenHeight * 0.7,
    width: screenWidth - 40,
    backgroundColor: '#C3C3C366',
    borderRadius: 8,
  },
  pdf: {
    backgroundColor: 'white',
    height: screenHeight * 0.6,
    width: screenWidth * 0.8,
    alignSelf: 'center',
  },
  addAnotherFarmButton: {
    borderColor: COLORS.primary,
    borderWidth: 1,
    borderRadius: scale(5),
    paddingVertical: scale(2.5),
    paddingHorizontal: scale(5),
    borderStyle: 'dashed',
    flexDirection: 'row',
    alignItems: 'center',
  },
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
