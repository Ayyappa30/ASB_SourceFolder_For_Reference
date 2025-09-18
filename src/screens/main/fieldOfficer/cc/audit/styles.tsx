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
  bodyContainer: {flex: 1},
  headerText: {margin: moderateScale(20), marginBottom: moderateScale(15)},
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    justifyContent: 'space-around',
    paddingHorizontal: moderateScale(20),
  },
  headerContainer: {
    alignItems: 'center',
    gap: scale(2),
  },
  underline: {
    width: '120%',
    height: scale(1),
    backgroundColor: COLORS.primary,
    marginTop: scale(5),
  },
  flatListStyle: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(10),
    marginBottom: 40,
    margin: 20,
  },
  // data collection card
  dataCollectionCardContainer: {
    paddingVertical: moderateScale(16),
    paddingHorizontal: moderateScale(16),
    gap: scale(15),
  },
  rowWithjustifySpaceBtwn_AlignCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowWithAlignCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImg: {
    height: scale(36),
    width: scale(36),
    borderRadius: 50,
    marginRight: moderateScale(8),
  },
  letterStyle: {
    borderRadius: 25,
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTxt: FONTS.txtStyleFuturaMedium(15, COLORS.black),

  // auditCard

  auditCardContainer: {
    paddingVertical: moderateScale(16),
    paddingHorizontal: moderateScale(16),
    gap: scale(15),
  },

  // Internal Audit Card
   internalAuditCardContainer: {
    paddingVertical: moderateScale(16),
    paddingHorizontal: moderateScale(16),
    gap: scale(15),
    borderWidth:scale(1),
    borderColor:COLORS.gray_5,
    margin:7,
    borderRadius:10
  },

  // filterModal
  dateFilterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: moderateScale(15),
  },
  headerHR: {
    height: moderateVerticalScale(1),
    width: '100%',
    backgroundColor: COLORS.gray_12,
  },
  title: {
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
    marginTop: moderateScale(15),
    marginBottom: moderateScale(10),
  },
  spacer15: {marginBottom: moderateScale(15)},
  dateHeading: {marginBottom: moderateScale(10)},
  dateBorder: {
    padding: moderateScale(10),
    borderRadius: scale(5),
    borderWidth: scale(0.5),
    borderColor: COLORS.gray_2,
  },
  searchButton: {marginTop: moderateScale(15)},
  customHeaderStyle: {
    borderBottomWidth: 0,
    paddingHorizontal: moderateScale(10),
  },

  filterButtonLabel: {
    ...FONTS.txtStyleFuturaRegular(16, COLORS.white),
  },
  customRightIcon: {
    right: scale(8),
  },
  statusContainer: {
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(2),
    borderRadius: scale(12),
    backgroundColor: COLORS.green_2,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nameContainer: {
    justifyContent: 'space-between',
    flex: 1,
    gap: scale(8),
  },
  detailLeftContainer: {
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: COLORS.gray_12,
    gap: scale(8),
  },
  detailRightContainer: {
    flex: 1,
    alignItems: 'flex-end',
    gap: scale(8),
  },
  statusEyeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
  },
  avatarcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: scale(20),
    height: scale(20),
    borderRadius: scale(30),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(-7),
    borderWidth: scale(0.81),
    borderColor: COLORS.white,
  },
  extraCountTxt: {
    marginLeft: moderateScale(10),
    ...FONTS.txtStyleFuturaMedium(12, COLORS.gray_22),
  },
  separator: {height: scale(1), backgroundColor: COLORS.gray_12}
});
