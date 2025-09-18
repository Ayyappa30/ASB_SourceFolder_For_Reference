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
  flex_1: { flex: 1 },
  container_1: { flex: 1, paddingHorizontal: moderateScale(20) },
  participantListContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(5),
    marginVertical: 5
  },
  btnContainer: {
    backgroundColor: COLORS.white,
    padding: moderateScale(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  approveContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
    marginLeft: moderateScale(5),
  },
  tick: {
    height: moderateVerticalScale(24),
    width: scale(26),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.green_8,
  },
  close: {
    height: moderateVerticalScale(24),
    width: scale(26),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.red_5,
  },
  dateFilterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: moderateScale(15),
  },
  headerHR: {
    height: moderateVerticalScale(1),
    width: '100%',
    backgroundColor: COLORS.gray_12,
  },
  title: {
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
    marginTop: moderateScale(15),
    marginBottom: moderateScale(10),
  },
  spacer15: { marginBottom: moderateScale(15) },
  dateHeading: { marginBottom: moderateScale(10) },
  dateBorder: {
    padding: moderateScale(10),
    borderRadius: scale(5),
    borderWidth: scale(0.5),
    borderColor: COLORS.gray_2,
  },
  searchButton: { marginTop: moderateScale(15) },
  customHeaderStyle: {
    borderBottomWidth: 0,
    paddingHorizontal: moderateScale(10)
  },

  filterButtonLabel: {
    ...FONTS.txtStyleFuturaRegular(16, COLORS.white),
  },
  customRightIcon: {
    right: scale(8)

  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: '25%',
  },

});
