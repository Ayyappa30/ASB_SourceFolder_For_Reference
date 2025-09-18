import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 20,
    backgroundColor: COLORS.white,
    flex: 1,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  header: {flex: 0.1},
  bodyChildren: {flex: 0.86, backgroundColor: COLORS.gray_21},
  contentHeader: {flexDirection: 'row', gap: 15},
  flex1: {flex: 1},
  filterContainer: {
    backgroundColor: COLORS.white,
    marginVertical: 12,
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.gray_2,
    borderRadius: scale(4),
  },
  listHeaderText: {
    ...FONTS.txtStyleFuturaSemiBold(22, COLORS.primary),
  },
  farmerListContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(10),
    marginBottom: 40,
  },
  listContainer: {
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(16),
    gap: scale(16),
  },
  profileImg: {
    height: scale(36),
    width: scale(36),
    borderRadius: 50,
    marginRight: moderateScale(8),
  },
  letterStyle: {
    borderRadius: 25,
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTxt: FONTS.txtStyleFuturaMedium(15, COLORS.black),
  farmerDetailsContainer: {gap: moderateScale(5)},
  cardInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  farmerName: FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
  farmerId: FONTS.txtStyleFuturaRegular(12, COLORS.gray_1),
  status: {
    backgroundColor: COLORS.green_20,
    paddingVertical: scale(2),
    paddingHorizontal: scale(12),
    borderRadius: scale(12),
  },
  sperator: {
    borderBottomWidth: scale(1),
    borderBottomColor: COLORS.gray_5,
  },
});
