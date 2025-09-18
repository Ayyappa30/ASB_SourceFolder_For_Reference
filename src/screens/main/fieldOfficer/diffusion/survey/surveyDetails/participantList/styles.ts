// styles
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// themes
import {COLORS, FONTS} from '../../../../../../../themes';

export const styles = StyleSheet.create({
  flex1: {flex: 1},
  flatListContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(10),
    margin: moderateScale(20),
    marginBottom: moderateScale(20),
    marginTop: moderateScale(10),
  },
  headerContainer: {
    borderBottomWidth: 1,
    padding: 15,
    borderBottomColor: COLORS.gray_5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  headerTextContainer: {flexDirection: 'row', alignItems: 'center', gap: 15},
  approvalItemContainer: {
    borderBottomColor: COLORS.gray_5,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  approvalItemLeftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  profile: {height: 40, width: 40, borderRadius: 20},
  gap5: {gap: 5},
  approveContainer: {flexDirection: 'row', alignItems: 'center', gap: 10},
  tick: {
    height: 30,
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.green_8,
  },
  close: {
    height: 30,
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.red_5,
  },
  dateFilterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerHR: {height: 1, width: '100%', backgroundColor: COLORS.gray_12},
  title: {
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
    marginTop: 15,
    marginBottom: 10,
  },
  spacer15: {marginBottom: moderateScale(15)},
  dateHeading: {marginBottom: 10},
  dateBorder: {
    padding: 10,
    borderRadius: 5,
    borderWidth: 0.5,
    borderColor: COLORS.gray_2,
  },
  searchButton: {marginTop: 15},
  emptyListContainer: {
    alignItems: 'center',
    gap: scale(24),
    paddingVertical: moderateScale(30),
  },
  noFarmerText: FONTS.txtStyleFuturaSemiBold(18, COLORS.black_1),
});
