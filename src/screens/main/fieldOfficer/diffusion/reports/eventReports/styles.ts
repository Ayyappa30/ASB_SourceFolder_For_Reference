// core
import {Dimensions, StyleSheet} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

const {width} = Dimensions.get('window');

export const styles = StyleSheet.create({
  flex_1: {flex: 1},
  statusContainer: {
    backgroundColor: COLORS.white,
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    borderRadius: scale(10),
    width: width > 400 ? scale(145) : scale(135),
    padding: moderateScale(12),
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
  },
  statusContainer_1: {
    paddingVertical: moderateScale(1.44),
    paddingHorizontal: moderateScale(8.64),
    borderRadius: scale(8.64),
  },
  statusTextContainer: {flex: 1, gap: scale(5)},
  overViewContentContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(15),
    justifyContent: 'space-between',
    marginHorizontal: moderateScale(20),
  },
  container: {
    flex: 1,
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(20),
  },
  participantListContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(10),
    marginBottom: moderateScale(20),
  },
  container_1: {padding: moderateScale(20), flex: 1},
  bodyContentContainer: {
    flexGrow: 1,
    paddingBottom: moderateScale(20),
    paddingTop: moderateScale(20),
  },
  nameContainer: {
    borderRadius: scale(10),
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    flexDirection: 'row',
    padding: moderateScale(16),
    gap: scale(10),
    alignItems: 'center',
  },
  participantDetailsContainer: {gap: moderateScale(6), flex: 1},
  participantName: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
  participantId: FONTS.txtStyleFuturaRegular(14, COLORS.gray_6),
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
  infoContainer_1: {
    // flex: 1,
    flexDirection: 'row',
  },
  infoContainer_2: {flex: 0.5},
  infoContainer_3: {gap: scale(5)},
  labelStyle: FONTS.txtStyleFuturaMedium(12, COLORS.gray_8),
  valueStyle: FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
  space: {marginBottom: moderateScale(30)},
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    marginLeft: moderateScale(5),
  },
  optionContainer_1: {
    height: moderateVerticalScale(24),
    width: scale(26),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: scale(2),
    backgroundColor: COLORS.blue_18,
  },
  optionContainer_2: {
    height: moderateVerticalScale(24),
    width: scale(26),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: scale(2),
    backgroundColor: COLORS.orange_10,
  },
  loadingContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
});
