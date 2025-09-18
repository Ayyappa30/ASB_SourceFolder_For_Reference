// core
import { StyleSheet } from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer_1: { flexGrow: 1, paddingBottom: moderateScale(20) },
  lessonContainer: {
    borderTopLeftRadius: scale(25),
    borderTopRightRadius: scale(25),
    overflow: 'hidden',
  },
  lessonStyle: FONTS.txtStyleFuturaRegular(14, COLORS.white),
  videoContainer: { width: '100%', height: moderateVerticalScale(219) },
  imageContainer: { width: '100%', height: moderateVerticalScale(219) },
  title_3Container: { padding: moderateScale(20), gap: scale(10) },
  title_3: FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
  description: FONTS.txtStyleFuturaRegular(10, COLORS.gray_1),
  otherLesson: {
    paddingHorizontal: moderateScale(20),
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black_1),
  },
  contentContainer_2: {
    paddingVertical: moderateScale(20),
    paddingLeft: moderateScale(20),
    paddingRight: moderateScale(5),
  },
  otherLessonContainer: {
    width: scale(90),
    height: moderateVerticalScale(60),
    borderRadius: scale(5.36),
    backgroundColor: COLORS.primary,
    marginRight: moderateScale(15),
    justifyContent: 'center',
    alignItems: 'center',
  },
  otherLessonTitle: {
    maxWidth: moderateScale(90),
    ...FONTS.txtStyleFuturaRegular(14, COLORS.black_3),
  },
  duration: FONTS.txtStyleFuturaRegular(12, COLORS.gray_1),
  space_1: { gap: scale(7) },
  header: {
    alignItems: 'center',
  },
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-evenly' },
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
  uploadButton: { marginTop: moderateScale(15) },
  fileContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addBtnContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginVertical: moderateScale(10),
  },
  addBtn_1: {
    paddingVertical: moderateScale(9),
    paddingHorizontal: moderateScale(17),
    flexDirection: 'row',
    gap: scale(8),
    borderRadius: scale(6),
    alignItems: 'center',
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
  },
  header_2: {
    textAlign: 'center',
    marginBottom: moderateScale(15),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
  },
  container_2: { flex: 1, padding: moderateScale(20) },
  labelStyle_1: {
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
    marginVertical: moderateScale(10),
  },
  buttonContainer_1: { padding: moderateScale(20), paddingTop: 0 },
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
  readMore: FONTS.txtStyleFuturaRegular(10, COLORS.primary)
});
