// core
import {StyleSheet} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../themes';

export const styles = StyleSheet.create({
  listContainer: {
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(16),
    gap: scale(16),
    borderBottomWidth: scale(1),
    borderBottomColor: COLORS.gray_5,
  },
  listContainer_1: {flexDirection: 'row', alignItems: 'center', flex: 1},
  checkboxStyle: {marginRight: moderateScale(8)},
  profileImg: {
    height: scale(36),
    width: scale(36),
    borderRadius: 50,
    marginRight: moderateScale(8),
  },
  farmerDetailsContainer: {gap: moderateScale(5), flex: 1},
  farmerName: FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
  farmerId: FONTS.txtStyleFuturaRegular(12, COLORS.gray_1),
  reason: FONTS.txtStyleFuturaRegular(12, COLORS.primary),
  space: {gap: moderateScale(8), marginBottom: moderateScale(5)},
  approveContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginLeft: moderateScale(30),
  },
  approveTxt: FONTS.txtStyleFuturaRegular(12, COLORS.black),
  grayBarContainer: {
    flex: 1,
    height: moderateVerticalScale(6),
    width: '100%',
    backgroundColor: COLORS.gray_3,
    borderRadius: scale(10),
  },
  blueBarContainer: {
    height: moderateVerticalScale(6),
    backgroundColor: COLORS.orange_5,
    borderRadius: scale(10),
  },
  letterStyle: {
    borderRadius: 25,
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTxt: FONTS.txtStyleFuturaMedium(15, COLORS.black),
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
  icNumberText: {
    flex: 1,
    ...FONTS.txtStyleFuturaRegular(12, COLORS.gray_1),
  },
  scoresTextContainer: {
    rowGap: 10,
    marginBottom: 5,
  },
  scoresLabelTexts: {
    ...FONTS.txtStyleFuturaRegular(12, COLORS.black),
  },
  scoresValueTexts: {
    ...FONTS.txtStyleFuturaSemiBold(12, COLORS.green_7),
  },
  rejectedReasonText: {
    marginLeft: 30,
    ...FONTS.txtStyleFuturaMedium(12, COLORS.primary),
  },
  rejectedReasonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rejectedOfficerNameAndDate: {
    flex: 1,
    marginLeft: 25,
    ...FONTS.txtStyleFuturaRegular(12, COLORS.black),
  },
  rejectedDate: {
    ...FONTS.txtStyleFuturaRegular(12, COLORS.black),
    alignSelf: 'flex-end',
  },
  width_2: {
    width: 2,
  },
  rejectedContainer: {
    rowGap: 10,
    marginTop: 2,
  },
  approvalContainer: {
    rowGap: 10,
    marginTop: 5,
  },
  approvedByText: {flex: 1, ...FONTS.txtStyleFuturaRegular(12, COLORS.black)},
  approvedByDateText: {
    ...FONTS.txtStyleFuturaRegular(12, COLORS.black),
  },
  participantsListContainer: {
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(16),
    gap: scale(16),
    borderBottomColor: COLORS.gray_5,
  },

  participantCardStatusText: {
    borderRadius: 15,
    alignSelf: 'flex-start',
  },
});
