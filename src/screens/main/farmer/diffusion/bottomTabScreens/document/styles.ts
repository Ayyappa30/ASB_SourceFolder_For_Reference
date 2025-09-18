// core
import { StyleSheet } from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';

// styles and themes

import { COLORS, FONTS } from '../../../../../../themes';

export const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 50,
  },
  container_1: {
    width: '80%',
  },
  welcomeText: {
    marginTop: 5,
    lineHeight: 20,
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
    paddingLeft: scale(45),
  },
  leftLabel: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: scale(35),
    backgroundColor: COLORS.orange_6,
    justifyContent: 'center',
    alignItems: "center",
    borderTopLeftRadius: scale(10),
    borderBottomLeftRadius: scale(10),
    zIndex: 1,
  },
  leftLabelText: {
    ...FONTS.txtStyleFuturaSemiBold(8, COLORS.white),
  },
  farmerName: FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
  farmerId: FONTS.txtStyleFuturaRegular(12, COLORS.gray_1),
  profileInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  phaseStyle: FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
  percentageStyle: FONTS.txtStyleFuturaMedium(10, COLORS.gray_6),
  farmerImage: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(50),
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
  blueBarContainer: {
    height: moderateVerticalScale(6),
    backgroundColor: COLORS.blue_9,
    borderRadius: scale(15),
  },
  btnContainer: { padding: moderateScale(20) },
  headerTxt: {
    ...FONTS.txtStyleFuturaSemiBold(17, COLORS.black),
    marginLeft: moderateScale(20),
    marginBottom: moderateScale(10),
    fontWeight: '800'
  },
  formDetailsContainer: {
    height: verticalScale(56),
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    borderRadius: scale(10),
    overflow: 'hidden',
    marginHorizontal: moderateScale(20),
    marginBottom: moderateScale(15),
  },
  formDetailsContainer_1: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: moderateScale(15),
  },
  progressBar: {
    backgroundColor: COLORS.orange_5,
    height: verticalScale(9),
    width: '80%',
  },
  letterProfile: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusView: {
    transform: [{ rotate: '-90deg' }],
    width: moderateScale(50),
    alignItems: "center",
    justifyContent: "center"
  }
});
