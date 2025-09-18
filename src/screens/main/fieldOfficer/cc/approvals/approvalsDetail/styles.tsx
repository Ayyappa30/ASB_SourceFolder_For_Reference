import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
import {COLORS, FONTS} from '../../../../../../themes';
import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {padding: 20, flex: 1},
  bodyContentContainer: {flexGrow: 1, paddingBottom: 40},
  profileContainerMain: {
    borderRadius: scale(10),
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    padding: moderateScale(16),
    gap: scale(15),
  },
  nameContainer: {
    flexDirection: 'row',
    gap: scale(10),
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  profileInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
  },
  farmerImage: {
    width: scale(44),
    height: moderateVerticalScale(44),
    borderRadius: scale(50),
  },
  farmerDetailsContainer: {gap: moderateScale(6)},
  farmerName: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
  farmerId: FONTS.txtStyleFuturaRegular(14, COLORS.gray_6),
  infoContainer: {
    borderRadius: scale(10),
    paddingVertical: moderateScale(16),
    paddingHorizontal: moderateScale(20),
    gap: scale(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.36,
    shadowRadius: 3,

    elevation: 11,
    backgroundColor: COLORS.white,
  },
  infoContainer_1: {
    // flex: 1,
    flexDirection: 'row',
  },
  infoContainer_2: {flex: 0.5},
  infoContainer_3: {gap: scale(2), rowGap: scale(10)},
  labelStyle: FONTS.txtStyleFuturaMedium(12, COLORS.gray_8),
  valueStyle: FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
  space: {marginBottom: moderateScale(30)},
  letterStyle: {
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileContainer: {
    marginTop: moderateScale(10),
  },
  letterTxt: FONTS.txtStyleFuturaMedium(15, COLORS.black),
  status: {
    backgroundColor: COLORS.green_20,
    paddingVertical: scale(2),
    paddingHorizontal: scale(12),
    borderRadius: scale(12),
  },
  hr: {
    height: 1,
    width: '100%',
    backgroundColor: COLORS.gray_5,
  },
  percentageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
  },
  phasePercentageContainer: {
    flex: 0.9,
    gap: scale(8),
  },
  percentageTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  liPercentageContainer: {
    flex: 0.1,
    gap: scale(8),
  },
});
