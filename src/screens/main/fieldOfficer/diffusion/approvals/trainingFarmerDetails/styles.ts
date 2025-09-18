// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  navContainer: {marginTop: 15},
  container: {
    flex: 1,
    padding: moderateScale(20),
  },
  bodyContentContainer: {flexGrow: 1, paddingBottom: moderateScale(40)},
  flex1: {flex: 1},

  buttonContainer: {
    backgroundColor: COLORS.white,
    padding: moderateScale(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  width45: {width: '48%'},
  farmerImage: {
    height: 55,
    width: 55,
    borderRadius: 30,
  },
  profileContainer: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: 10,
    padding: 20,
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
  hr: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.gray_5,
    marginVertical: 20,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginBottom: 10,
  },
  progressTopContainer: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressBarContainer: {
    flexDirection: 'row',
    gap: 15,
    alignItems: 'center',
  },
  grayBarContainer: {
    flex: 1,
    height: 6,
    width: '100%',
    backgroundColor: COLORS.gray_3,
    borderRadius: 15,
  },
  orangeBarContainer: {
    height: 6,
    backgroundColor: COLORS.orange_5,
    borderRadius: 15,
  },

  infoContainer_1: {
    // flex: 1,
    flexDirection: 'row',
  },
  infoContainer_2: {flex: 0.5},
  infoContainer_3: {gap: scale(5)},
  labelStyle: FONTS.txtStyleFuturaMedium(12, COLORS.gray_8),
  valueStyle: FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
  space: {marginBottom: moderateScale(30)},
  letterStyle: {
    borderRadius: 25,
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTxt: FONTS.txtStyleFuturaMedium(15, COLORS.black),
});
