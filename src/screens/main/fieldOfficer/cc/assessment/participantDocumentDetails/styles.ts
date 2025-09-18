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
  container: {padding: moderateScale(20), flex: 1},
  bodyContentContainer: {
    flexGrow: 1,
    paddingBottom: moderateScale(20),
  },
  nameContainer: {
    borderRadius: scale(10),
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    flexDirection: 'row',
    padding: moderateScale(16),
    gap: scale(10),
    alignItems: 'center',
    marginBottom: moderateScale(15),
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
  infoContainer_1: {
    // flex: 1,
    flexDirection: 'row',
  },
  infoContainer_2: {flex: 0.5},
  infoContainer_3: {gap: scale(5)},
  infoContainer_4: {gap: scale(3), flexDirection: 'row', alignItems: 'center'},
  labelStyle: FONTS.txtStyleFuturaMedium(12, COLORS.gray_8),
  valueStyle: FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
  space: {marginBottom: moderateScale(30)},
  infoContainer: {
    borderRadius: scale(10),
    paddingVertical: moderateScale(16),
    paddingHorizontal: moderateScale(20),
    gap: scale(20),
    // shadowColor: '#000',
    // shadowOffset: {
    //   width: 0,
    //   height: 5,
    // },
    // shadowOpacity: 0.36,
    // shadowRadius: 6.68,

    // elevation: 11,
    // backgroundColor: COLORS.white,
  },
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    justifyContent: 'space-between',
    marginBottom: moderateScale(10),
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(2),
  },
  underline: {
    width: '120%',
    height: scale(1),
    backgroundColor: COLORS.primary,
    marginTop: scale(5),
  },
  underline_1: {
    width: '120%',
    height: scale(1),
    backgroundColor: COLORS.gray_17,
    marginTop: scale(5),
  },
  addImgContainer: {
    width: scale(72),
    height: scale(60),
    borderRadius: scale(8),
    borderWidth: scale(1),
    gap: scale(8),
    borderColor: COLORS.gray_15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(15),
    marginBottom: moderateScale(10),
  },
  imgContainer: {
    width: scale(72),
    height: scale(60),
    borderRadius: scale(8),
    borderWidth: scale(1),
    borderColor: COLORS.gray_15,
    marginRight: moderateScale(15),
    marginBottom: moderateScale(10),
  },
  imgStyle: {
    width: '100%',
    height: '100%',
    borderRadius: scale(8),
  },
  infoContainer_5: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_15,
    borderRadius: scale(12),
    padding: moderateScale(12),
    gap: scale(16),
  },
  infoContainer_6: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_15,
    borderRadius: scale(8),
    padding: moderateScale(12),
    gap: scale(16),
  },
  infoContainer_7: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_15,
    borderRadius: scale(4),
    paddingVertical: moderateScale(8),
    paddingHorizontal: moderateScale(12),
    gap: scale(16),
  },
  infoContainer_8: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  noContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_39,
    borderRadius: scale(6),
    paddingVertical: moderateScale(2),
    paddingHorizontal: moderateScale(16),
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: scale(1),
    borderColor: COLORS.gray_23,
  },
  header: {
    backgroundColor: COLORS.green_22,
    borderTopLeftRadius: scale(10),
    borderTopRightRadius: scale(10),
  },
  cell: {
    padding: moderateScale(8),
    ...FONTS.txtStyleFuturaRegular(12, COLORS.gray_22),
  },
  headerCell: {
    padding: moderateScale(8),
    textAlign: 'center',
    ...FONTS.txtStyleFuturaRegular(12, COLORS.black),
  },
});
