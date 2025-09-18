// core
import {StyleSheet} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  flex_1: {flex: 1},
  container: {flex: 1, padding: moderateScale(20)},
  bodyContentContainer: {flexGrow: 1, paddingBottom: moderateScale(40)},
  nameContainer: {
    borderRadius: scale(10),
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    flexDirection: 'row',
    padding: moderateScale(16),
    gap: scale(10),
    alignItems: 'center',
  },
  farmerImage: {
    width: scale(44),
    height: moderateVerticalScale(44),
    borderRadius: scale(50),
  },
  farmerDetailsContainer: {gap: moderateScale(6), flex: 1},
  farmerName: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
  farmerId: FONTS.txtStyleFuturaRegular(14, COLORS.gray_6),
  letterStyle: {
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTxt: FONTS.txtStyleFuturaMedium(15, COLORS.black),
  statusContainer: {
    paddingVertical: moderateScale(2),
    paddingHorizontal: moderateScale(12),
    gap: scale(10),
    backgroundColor: COLORS.green_20,
    borderRadius: scale(12),
  },
  farmButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: moderateScale(9),
    marginTop: moderateScale(10),
    marginBottom: moderateVerticalScale(20),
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
  detailsTxt: {
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black),
    marginTop: moderateScale(15),
  },
  formDetailsContainer: {
    height: verticalScale(56),
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    borderRadius: scale(10),
    overflow: 'hidden',
    marginBottom: moderateScale(15),
  },
  formDetailsContainer_1: {
    flex: 1,
    marginHorizontal: moderateScale(15),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressBar: {
    backgroundColor: COLORS.orange_5,
    height: verticalScale(9),
    width: '80%',
  },
  progressBar_1: {
    backgroundColor: COLORS.green_7,
    height: verticalScale(9),
    width: '80%',
  },
});
