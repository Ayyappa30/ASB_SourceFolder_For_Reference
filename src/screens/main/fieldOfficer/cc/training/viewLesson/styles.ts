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
  contentContainer_1: {flexGrow: 1, paddingBottom: moderateScale(20)},
  lessonContainer: {
    width: scale(140),
    paddingVertical: moderateScale(9),
    borderBottomRightRadius: scale(10),
    borderTopRightRadius: scale(10),
    backgroundColor: COLORS.green_7,
    marginVertical: moderateScale(20),
    marginTop: moderateScale(40),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: scale(16),
  },
  lessonStyle: FONTS.txtStyleFuturaRegular(14, COLORS.white),
  videoContainer: {width: '100%', height: moderateVerticalScale(219)},
  imageContainer: {width: '100%', height: moderateVerticalScale(539)},
  title_3Container: {padding: moderateScale(20), gap: scale(10)},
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
  space_1: {gap: scale(7)},
  readMore: FONTS.txtStyleFuturaRegular(10, COLORS.primary),
});
