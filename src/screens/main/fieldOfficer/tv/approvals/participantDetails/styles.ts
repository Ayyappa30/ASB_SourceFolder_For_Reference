// core
import { StyleSheet } from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: { padding: moderateScale(20), flex: 1, marginBottom: 10 },
  bodyContentContainer: { flexGrow: 1, paddingBottom: moderateScale(40) },
  infoContainer: {
    borderRadius: scale(10),
    paddingVertical: moderateScale(16),
    paddingHorizontal: moderateScale(20),
    gap: scale(20),
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 6,
  },

  infoContainer_1: {
    // flex: 1,
    flexDirection: 'row',

  },
  infoContainer_2: { flex: 0.5, marginVertical: 5 },
  infoContainer_3: { gap: scale(2), rowGap: 10 },
  labelStyle: FONTS.txtStyleFuturaMedium(12, COLORS.gray_8),
  valueStyle: FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
  space: { marginBottom: moderateScale(30) },
  buttonContainer: {
    backgroundColor: COLORS.white,
    padding: moderateScale(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  profileContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    borderRadius: scale(10),
    padding: moderateScale(20),
    shadowColor: '#FFF',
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
    gap: scale(15),
  },
  farmerImage: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(50),
  },
  farmerDetailsContainer: { gap: scale(5), flex: 1 },
  farmerName: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
  farmerId: FONTS.txtStyleFuturaRegular(14, COLORS.gray_6),
  hr: {
    width: '100%',
    height: moderateVerticalScale(1),
    backgroundColor: COLORS.gray_5,
    marginVertical: moderateScale(20),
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
  blueBarContainer: {
    height: moderateVerticalScale(6),
    backgroundColor: COLORS.blue_9,
    borderRadius: scale(15),
  }, grayBarContainer2: {
    flex: 1,
    height: moderateVerticalScale(6),
    width: '100%',
    backgroundColor: COLORS.gray_3,
    borderRadius: scale(15),
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0
  },
  blueBarContainer2: {
    height: moderateVerticalScale(6),
    backgroundColor: COLORS.blue_9,
    borderRadius: scale(15),
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0
  },
  statusContainer: {
    paddingVertical: moderateScale(1.44),
    paddingHorizontal: moderateScale(8.64),
    borderRadius: scale(8.64),
  },
  titleStyle: {
    ...FONTS.txtStyleFuturaSemiBold(22, COLORS.white),
    maxWidth: "85%",
  },
  letterStyle: {
    borderRadius: 25,
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTxt: FONTS.txtStyleFuturaMedium(15, COLORS.black),
});
