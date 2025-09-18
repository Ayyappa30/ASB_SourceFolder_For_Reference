// core
import { StyleSheet } from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../themes';
import { screenWidth } from '../../../utility/common';

export const styles = StyleSheet.create({
  flex_1: {
    flex: 1,
  },
  container: { padding: moderateScale(20) },
  title: {
    ...FONTS.txtStyleFuturaMedium(20, COLORS.black),
    textAlign: 'center',
  },
  contentContainer: {
    paddingBottom: moderateScale(15),
    paddingLeft: moderateScale(20),
    paddingRight: moderateScale(5),
  },
  questionAbtContainer: {
    width: scale(144),
    height: moderateVerticalScale(116),
    borderRadius: scale(8),
    padding: moderateScale(15),
    justifyContent: 'space-between',
    marginRight: moderateScale(15),
  },
  space: { gap: scale(5) },
  questionAbt: FONTS.txtStyleFuturaRegular(14, COLORS.gray_14),
  title_1: FONTS.txtStyleFuturaMedium(14, COLORS.black),
  space_1: { marginTop: moderateScale(10) },
  faq: {
    padding: moderateScale(20),
    ...FONTS.txtStyleFuturaMedium(16, COLORS.black),
  },
  contentContainer_1: {
    flexGrow: 1,
    paddingHorizontal: moderateScale(20),
  },
  faqContainer: {
    marginBottom: moderateScale(15),
    padding: moderateScale(20),
    borderWidth: scale(0.3),
    borderColor: COLORS.gray_2,
    borderRadius: scale(4),
  },
  questionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  question: {
    maxWidth: '80%',
    ...FONTS.txtStyleFuturaMedium(14, COLORS.black),
  },
  answerContainer: { marginTop: moderateScale(15) },
  answer: FONTS.txtStyleFuturaRegular(14, COLORS.gray_2),
  modalContainer: {
    alignItems: "center",
    borderRadius: 14,
    paddingTop: moderateScale(60),
    width: screenWidth * 0.8
  },
  closeContainer: {
    position: "absolute",
    top: moderateScale(15),
    right: scale(15)
  },
  successHeader: {
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
    lineHeight: 30,
    textAlign: "center",
    marginBottom: 10,
  },
  successContent: {
    ...FONTS.txtStyleFuturaRegular(14, COLORS.gray_2),
    lineHeight: 20,
    textAlign: "center",
    marginBottom: moderateScale(10),
    marginTop: moderateScale(25)
  },
  SuccessButton: {
    height: moderateScale(40),
    width: "90%"
  },
  modalContentContainer: {
    marginVertical: moderateScale(25),
    alignItems: 'center'
  }
});
