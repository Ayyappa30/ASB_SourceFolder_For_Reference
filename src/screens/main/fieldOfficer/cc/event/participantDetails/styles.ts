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
  flex1: {flex: 1},
  container: {padding: moderateScale(20), flex: 1},
  contentContainer: {
    flexGrow: 1,
    paddingBottom: moderateScale(40),
  },
  space: {marginBottom: moderateScale(30)},
  infoContainer: {
    borderRadius: scale(10),
    paddingVertical: moderateScale(16),
    paddingHorizontal: moderateScale(20),

    gap: scale(20),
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
  buttonContainer: {
    padding: moderateScale(20),
  },
  profileContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    borderRadius: scale(10),
    padding: moderateScale(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,

    elevation: 2,
    backgroundColor: COLORS.white,
  },
  profileInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  farmerImage: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(50),
  },
  letterStyle: {
    borderRadius: 25,
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTxt: FONTS.txtStyleFuturaMedium(15, COLORS.black),
  statusContainer: {
    paddingVertical: moderateScale(1.44),
    paddingHorizontal: moderateScale(8.64),
    borderRadius: scale(8.64),
  },
  hr: {
    width: '100%',
    height: moderateVerticalScale(1),
    backgroundColor: COLORS.gray_5,
    marginVertical: moderateScale(15),
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(20),
    marginBottom: moderateScale(10),
  },
  progressTopContainer: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressBarContainer: {
    flexDirection: 'row',
    gap: scale(15),
    alignItems: 'center',
  },
  grayBarContainer: {
    flex: 1,
    height: moderateVerticalScale(6),
    width: '100%',
    backgroundColor: COLORS.gray_3,
    borderRadius: scale(15),
  },
  greenBarContainer: {
    height: moderateVerticalScale(6),
    backgroundColor: COLORS.green_7,
    borderRadius: scale(15),
  },
  phaseStyle: FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
  percentageStyle: FONTS.txtStyleFuturaMedium(10, COLORS.gray_6),
  farmerName: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
  farmerId: FONTS.txtStyleFuturaRegular(14, COLORS.gray_6),
  farmerUpload: {
    marginVertical: moderateScale(15),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
  },
  infoContainer_5: {flexDirection: 'row', alignItems: 'center', gap: scale(3)},
  buttonContainer_2: {marginTop: moderateScale(20)},
  labelStyle_1: {
    marginBottom: moderateScale(10),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
  },
  imageContainer: {
    marginVertical: moderateScale(10),
    marginTop: moderateScale(15),
  },
  infoContainer_2: {
    // flex: 1,
    flexDirection: 'row',
  },
  infoContainer_3: {flex: 0.5},
  infoContainer_4: {gap: scale(2)},
  labelStyle: FONTS.txtStyleFuturaMedium(12, COLORS.gray_8),
  valueStyle: FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
  buttonContainer_1: {
    padding: moderateScale(20),
    gap: moderateScale(15),
  },
  closeIconContainer: {alignSelf: 'flex-end', marginBottom: 20},
  modalContentContainer: {alignItems: 'center', gap: 25},
  promptContainer: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(15, COLORS.gray_16),
  },
  modalFooter: {flexDirection: 'row', gap: 20},
  modalFooterBtn: {width: '45%', height: 40},
  promptContainer_1: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
  },
});
