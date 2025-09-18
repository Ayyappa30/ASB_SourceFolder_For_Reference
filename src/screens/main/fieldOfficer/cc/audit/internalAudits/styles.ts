// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  flex_1: {flex: 1},
  container: {
    padding: moderateScale(20),
    flex: 1,
    marginBottom: moderateScale(1),
  },
  headerTxt: {
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
    marginBottom: moderateScale(20),
  },
  farmerListContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(10),
    marginBottom: moderateScale(40),
  },
  statusContainer: {
    paddingVertical: moderateScale(2),
    paddingHorizontal: moderateScale(12),
    gap: scale(10),
    backgroundColor: COLORS.green_20,
    borderRadius: scale(12),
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
  bodyContentContainer: {
    flexGrow: 1,
    paddingBottom: moderateScale(40),
  },
  container_1: {
    padding: moderateScale(20),
    marginTop: moderateScale(25),
    borderRadius: scale(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.36,
    shadowRadius: 6.68,

    elevation: 11,
    backgroundColor: COLORS.white,
  },
  container_2: {alignItems: 'center', gap: moderateScale(20)},
  profileImage: {
    width: scale(102),
    height: scale(102),
    borderRadius: scale(500),
  },
  letterStyle: {
    borderRadius: scale(300),
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTxt: FONTS.txtStyleFuturaMedium(15, COLORS.black),
  editIconContainer: {
    position: 'absolute',
    bottom: moderateScale(5),
    right: moderateScale(15),
    width: scale(18),
    height: scale(18),
    borderRadius: scale(30),
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nameContainer: {gap: moderateScale(10), alignItems: 'center'},
  name: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
  pillar: FONTS.txtStyleFuturaRegular(14, COLORS.gray_13),
  separator: {
    height: moderateScale(1.2),
    width: '100%',
    backgroundColor: COLORS.gray_9,
  },
  detailsContainer: {gap: scale(20), marginTop: moderateScale(15)},
  detailsContainer_1: {gap: scale(3)},
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(5),
  },
  label: FONTS.txtStyleFuturaSemiBold(12, COLORS.gray_13),
  value: FONTS.txtStyleFuturaRegular(14, COLORS.black_3),
  btnContainer: {
    padding: moderateScale(20),
    gap: scale(15),
  },
  labelStyle: {
    marginTop: moderateScale(10),
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
  },
  imageContainer: {
    marginVertical: moderateScale(10),
    marginTop: moderateScale(1),
  },
  editIconContainer_1: {
    position: 'absolute',
    top: moderateScale(65),
    left: moderateScale(55),
    width: scale(15.14),
    height: scale(15.14),
    borderRadius: scale(30),
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage_1: {
    width: scale(70),
    height: scale(70),
    borderRadius: scale(100),
    backgroundColor: COLORS.gray_12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: moderateScale(10),
  },
});
