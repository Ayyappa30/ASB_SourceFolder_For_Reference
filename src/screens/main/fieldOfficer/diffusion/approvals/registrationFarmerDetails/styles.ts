// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  navContainer: {marginTop: 15},
  container: {padding: moderateScale(20), flex: 1},
  flex1: {flex: 1},
  bodyContentContainer: {flexGrow: 1, paddingBottom: moderateScale(40)},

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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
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
  infoContainer: {
    borderRadius: scale(10),
    paddingVertical: moderateScale(16),
    paddingHorizontal: moderateScale(20),
    gap: scale(20),
  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: 0,
  },
  shadowOpacity: 0.1,
  shadowRadius: 23,
  elevation: 10,
    backgroundColor: COLORS.white,
  },

  infoContainer_1: {
    // flex: 1,
    flexDirection: 'row',
  },
  infoContainer_2: {flex: 0.5},
  infoContainer_3: {gap: scale(2)},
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
