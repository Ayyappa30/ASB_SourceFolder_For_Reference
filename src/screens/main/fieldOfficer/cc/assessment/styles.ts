// core
import {StyleSheet} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';

export const styles = StyleSheet.create({
  flex_1: {flex: 1},
  headerContainer: {
    padding: moderateScale(20),
    paddingBottom: moderateScale(5),
  },
  headerTxt: FONTS.txtStyleFuturaSemiBold(22, COLORS.primary),
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: moderateScale(20),
  },
  groupContainer: {
    height: moderateVerticalScale(115),
    borderRadius: scale(10),
    overflow: 'hidden',
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  groupContainer_1: {
    margin: moderateScale(17),
    flex: 1,
    marginTop: moderateScale(10),
  },
  seperator1: {
    height: scale(1),
    backgroundColor: COLORS.primary,
    marginVertical: moderateScale(15),
    marginTop: moderateScale(10),
  },
  detailsContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  detailsContainer_1: {flexDirection: 'row', alignItems: 'center'},
  createdStyle: {
    gap: scale(4),
    flexDirection: 'row',
    alignItems: 'center',
  },
  createdText: {
    ...FONTS.txtStyleFuturaRegular(12, COLORS.gray_31),
    maxWidth: '45%',
  },
  seperator2: {
    width: scale(1),
    height: scale(13),
    backgroundColor: COLORS.gray_31,
    borderRadius: scale(1),
    marginHorizontal: moderateScale(5),
  },
  avatarcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: scale(19.38),
    height: moderateVerticalScale(19.38),
    borderRadius: scale(30),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(-6),
    borderWidth: scale(0.81),
    borderColor: COLORS.white,
  },
  extraCountTxt: {
    marginLeft: moderateScale(10),
    ...FONTS.txtStyleFuturaRegular(10, COLORS.gray_31),
  },
});
