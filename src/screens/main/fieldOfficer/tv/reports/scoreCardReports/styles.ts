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
  headerContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: scale(10),
    borderTopRightRadius: scale(10),
  },
  row: {
    flexDirection: 'row',
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(4),
    alignItems: 'center',
  },
  header: {
    backgroundColor: COLORS.green_14,
  },
  seperator: {borderBottomWidth: scale(0.7), borderBottomColor: COLORS.gray_23},
  headerText: FONTS.txtStyleFuturaMedium(12.35, COLORS.black),
  valueText: FONTS.txtStyleFuturaMedium(13.8, COLORS.gray_22),
  cell: {
    flex: 1,
    textAlign: 'center',
  },
  container_1: {padding: moderateScale(20), flex: 1},
  bodyContentContainer: {flexGrow: 1, paddingBottom: moderateScale(20)},
  nameContainer: {
    borderRadius: scale(10),
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    flexDirection: 'row',
    padding: moderateScale(16),
    gap: scale(10),
    alignItems: 'center',
  },
  participantImage: {
    width: scale(44),
    height: moderateVerticalScale(44),
    borderRadius: scale(50),
  },
  participantDetailsContainer: {gap: moderateScale(6), flex: 1},
  participantName: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
  participantId: FONTS.txtStyleFuturaRegular(14, COLORS.gray_6),
  scoreContainer: {
    paddingVertical: moderateScale(1.44),
    paddingHorizontal: moderateScale(8.64),
    backgroundColor: COLORS.green_11,
    borderRadius: scale(8.64),
  },
  scorePoint: FONTS.txtStyleFuturaSemiBold(10, COLORS.green_7),
  space: {marginBottom: moderateScale(30)},
  infoContainer: {
    borderRadius: scale(10),
    paddingVertical: moderateScale(16),
    paddingHorizontal: moderateScale(20),
    gap: scale(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6.65,
    elevation: 8,
    backgroundColor: COLORS.white,
  },
  infoContainer_1: {flexDirection: 'row', gap: scale(10), alignItems: 'center'},
  infoText: FONTS.txtStyleFuturaMedium(14, COLORS.gray_1),
  infoContainer_2: {
    // flex: 1,
    flexDirection: 'row',
  },
  infoContainer_3: {flex: 0.5},
  infoContainer_4: {gap: scale(2)},
  infoContainer_5: {flexDirection: 'row', alignItems: 'center'},
  labelStyle: FONTS.txtStyleFuturaMedium(12, COLORS.gray_8),
  valueStyle: FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
  statusContainer_1: {
    borderRadius: scale(12),
    paddingVertical: moderateScale(2),
    paddingHorizontal: moderateScale(8),
    backgroundColor: COLORS.green_2,
  },
});
