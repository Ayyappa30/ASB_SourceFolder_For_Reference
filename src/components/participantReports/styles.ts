// core
import {StyleSheet} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

// Styles and themes
import {COLORS, FONTS} from '../../themes';

export const styles = StyleSheet.create({
  listContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_36,
    borderRadius: scale(6),
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(16),
    margin: moderateScale(10),
  },
  participantsApprovalListContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  participantsProfileImg: {
    height: scale(36),
    width: scale(36),
    borderRadius: 50,
  },
  farmerLetterStyle: {
    borderRadius: 25,
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  farmerLetterTxt: {...FONTS.txtStyleFuturaMedium(15, COLORS.black)},
  participantsNameContainer: {flex: 1, marginLeft: 13, rowGap: 5},
  participantsNameTxt: {
    flex: 1,
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
  },
  statusContainer: {
    borderRadius: scale(12),
    paddingVertical: moderateScale(2),
    paddingHorizontal: moderateScale(8),
    backgroundColor: COLORS.green_2,
  },
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    marginLeft: moderateScale(5),
  },
  optionContainer_1: {
    height: moderateVerticalScale(24),
    width: scale(26),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: scale(2),
    backgroundColor: COLORS.blue_18,
  },
  optionContainer_2: {
    height: moderateVerticalScale(24),
    width: scale(26),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: scale(2),
    backgroundColor: COLORS.orange_10,
  },
});
