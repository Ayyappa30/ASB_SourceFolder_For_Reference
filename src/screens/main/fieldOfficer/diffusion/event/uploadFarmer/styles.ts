// core
import {StyleSheet} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: {padding: moderateScale(20), flex: 1},
  farmerListContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(10),
  },
  listHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: moderateScale(15),
    borderBottomWidth: scale(1),
    borderBottomColor: COLORS.gray_5,
    paddingHorizontal: moderateScale(16),
  },
  listContainer: {
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(16),
    gap: scale(16),
    borderBottomWidth: scale(1),
    borderBottomColor: COLORS.gray_5,
  },
  listContainer_1: {flexDirection: 'row', alignItems: 'center', flex: 1},
  profileImg: {
    height: scale(36),
    width: moderateVerticalScale(36),
    borderRadius: 50,
    marginRight: moderateScale(10),
  },
  farmerDetailsContainer: {gap: moderateScale(3), flex: 1},
  emptyListContainer: {
    alignItems: 'center',
    gap: scale(24),
    paddingVertical: moderateScale(30),
  },
  noFarmerText: FONTS.txtStyleFuturaMedium(18, COLORS.black_1),
  header: {
    textAlign: 'center',
    marginBottom: moderateScale(15),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
  },
  uploadContainer: {
    padding: moderateScale(20),
    borderRadius: scale(4),
    borderWidth: scale(1),
    borderStyle: 'dashed',
    borderColor: '#0885864D',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scale(8),
    marginVertical: moderateScale(10),
  },
  chooseFile: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_4),
  supportFormat: FONTS.txtStyleFuturaRegular(12, COLORS.gray_2),
  uploadButton: {marginTop: moderateScale(15)},
  title: {
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
    marginTop: moderateScale(15),
    marginBottom: moderateScale(10),
  },
  filterHeader: {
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
  searchButton: {marginTop: moderateScale(15)},
  container_1: {flex: 1},
  closeIconContainer: {alignSelf: 'flex-end', marginBottom: 20},
  modalContentContainer: {alignItems: 'center', gap: 25},
  promptContainer: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaRegular(19, COLORS.blue_11),
  },
  promptContainer_1: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
  },
  modalFooter: {flexDirection: 'row', gap: 20},
  modalFooterBtn: {width: '45%'},
});
