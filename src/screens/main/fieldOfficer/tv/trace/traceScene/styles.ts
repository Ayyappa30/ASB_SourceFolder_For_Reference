// core
import { StyleSheet } from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../themes';

export const styles = StyleSheet.create({
  flex_1: { flex: 1 },
  container_1: { flex: 1, paddingHorizontal: moderateScale(20) },
  contentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(15),
    paddingHorizontal: moderateScale(20),
  },
  searchInput: {
    backgroundColor: COLORS.white,
    // ...FONTS.txtStyleFuturaMedium(16, COLORS.gray_37)
  },
  inputStyle: {
    ...FONTS.txtStyleFuturaMedium(16, COLORS.gray_37)
  },
  filterContainer: {
    backgroundColor: COLORS.white,
    width: scale(42),
    height: verticalScale(40),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: scale(0.6),
    borderColor: COLORS.gray_2,
    borderRadius: scale(4),
  },

  detailsContainer: { flexDirection: 'row' },
  detailsRightContainer: { flex: 2.5 },
  participantsRootContainer: {
    backgroundColor: COLORS.white,
    width: '90%',
    alignSelf: 'center',
    borderRadius: scale(10),
    marginBottom: moderateScale(20),
    padding: moderateScale(15),
    gap: moderateScale(16),
  },
  cardHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: moderateScale(8),
  },
  cardHeaderLeftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: moderateScale(8),
  },
  nameContainer: {
    justifyContent: 'space-between',
    flex: 1,
    gap: scale(8),
  },
  statusContainer: {
    backgroundColor: COLORS.blue_21,
    paddingVertical: moderateVerticalScale(4),
    paddingTop: moderateVerticalScale(6),
    paddingHorizontal: moderateScale(12),
    borderRadius: moderateScale(12),
  },
  detailLeftContainer: {
    gap: scale(4),
    alignItems: 'flex-start',
    flex: 2,
  },
  detailRightContainer: {
    gap: scale(4),
    alignItems: 'flex-start',
    flex: 1,
  },
  detailsRightButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(4),
  },
  cardFooterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusUpdateButton: {
    borderColor: COLORS.green_7,
    borderWidth: 1,
    borderRadius: scale(3),
    paddingVertical: moderateScale(9),
    paddingHorizontal: moderateScale(30),
  },
  participantHeaderContainer: {
    flex: 1,
    flexDirection: 'row',
    gap: scale(15),
    alignItems: 'center',
  },
  participantHeaderLeftContainer: { flex: 2, flexDirection: 'row' },
  letterProfile: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profile: { width: scale(40), height: scale(40), borderRadius: scale(25) },

  participantStatusContainer: { flex: 1, alignItems: 'flex-end' },
  approveContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
  },
  tick: {
    height: moderateVerticalScale(28),
    width: scale(30),
    borderRadius: scale(3),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.green_8,
  },
  close: {
    height: moderateVerticalScale(28),
    width: scale(30),
    borderRadius: scale(3),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.red_5,
  },
  status: { textAlign: 'center' },
  detailsRootContainer: { flex: 1, marginTop: moderateScale(20), gap: scale(15) },
  showTextContainer: { alignSelf: 'flex-start', marginTop: moderateScale(20) },
  showText: { textDecorationLine: 'underline' },
  viewDocument: {
    width: scale(65),
    height: verticalScale(35),
    borderRadius: scale(3),
    backgroundColor: COLORS.blue_16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: moderateScale(20),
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
  searchButton: { marginTop: moderateScale(25) },
  space: { marginTop: scale(10) },
  header: {
    alignItems: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: scale(30),
  },
});
