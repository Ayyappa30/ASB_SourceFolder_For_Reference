// core
import { StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../themes';
import { screenWidth } from '../../../../../../utility/common';

export const styles = StyleSheet.create({
  flex_1: { flex: 1 },
  container: { margin: moderateScale(20) },
  contentContainer: {
    paddingBottom: moderateScale(50),
    paddingHorizontal: moderateScale(20),
  },
  searchItemContainer: {
    borderBottomWidth: scale(1),
    borderBottomColor: COLORS.gray_9,
    gap: scale(16),
  },
  container_1: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(8),
    gap: scale(12),
  },
  searchParticipantImg: {
    width: scale(24),
    height: scale(24),
    borderRadius: scale(40),
  },
  participantName: FONTS.txtStyleFuturaRegular(12, COLORS.black_1),
  container_2: {
    padding: moderateScale(20),
    flex: 1,
    paddingBottom: moderateScale(0),
  },
  farmerListContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(10),
  },
  buttonContainer: {
    padding: moderateScale(20),
  },
  emptyListContainer: {
    alignItems: 'center',
    gap: scale(24),
    paddingVertical: moderateScale(30),
  },
  noFarmerText: FONTS.txtStyleFuturaSemiBold(18, COLORS.black_1),
  closeIconContainer: { alignSelf: 'flex-end', marginBottom: 20 },
  modalContentContainer: { alignItems: 'center', gap: 25 },
  promptContainer: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaRegular(19, COLORS.blue_11),
  },
  promptContainer_1: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
  },
  modalFooter: { flexDirection: 'row', gap: 20 },
  modalFooterBtn: { width: '45%' },
  letterStyle: {
    borderRadius: 25,
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTxt: FONTS.txtStyleFuturaMedium(12, COLORS.black),
  checkboxStyle: { marginRight: moderateScale(8) },
  searchButton: {
    marginHorizontal: moderateScale(20),
    width: screenWidth - moderateScale(40)
  }
});
