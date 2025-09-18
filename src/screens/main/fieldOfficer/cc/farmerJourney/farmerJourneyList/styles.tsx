// core
import {StyleSheet} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {COLORS, FONTS} from '../../../../../../themes';

// Styles and themes

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray_21,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  flex_1: {flex: 1},
  titlecontainer: {padding: moderateScale(20)},
  participantJourneyTxt: FONTS.txtStyleFuturaSemiBold(22, COLORS.primary),
  container_1: {flex: 1, paddingHorizontal: moderateScale(20)},
  contentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(15),
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScale(15),
  },
  searchInput: {
    backgroundColor: COLORS.white,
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

  detailsContainer: {flexDirection: 'row'},
  detailsRightContainer: {flex: 2.5},
  participantsRootContainer: {
    backgroundColor: COLORS.white,
    width: '90%',
    alignSelf: 'center',
    borderRadius: scale(10),
    marginBottom: moderateScale(20),
    padding: moderateScale(15),
  },
  participantHeaderContainer: {
    flex: 1,
    flexDirection: 'row',
    gap: scale(15),
    alignItems: 'center',
  },
  participantHeaderLeftContainer: {flex: 2, flexDirection: 'row'},
  letterProfile: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(25),
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profile: {width: scale(40), height: scale(40), borderRadius: scale(25)},
  nameContainer: {
    flex: 1,
    marginLeft: moderateScale(15),
    marginRight: moderateScale(5),
    gap: scale(7),
  },
  participantStatusContainer: {flex: 1, alignItems: 'flex-end'},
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
  status: {textAlign: 'center'},
  detailsRootContainer: {flex: 1, marginTop: moderateScale(20), gap: scale(15)},
  showTextContainer: {alignSelf: 'flex-start', marginTop: moderateScale(20)},
  showText: {textDecorationLine: 'underline'},
  statusContainer: {
    width: scale(62),
    height: verticalScale(28),
    borderRadius: scale(8),
    backgroundColor: COLORS.sandle_1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: moderateScale(15),
  },
  headerHR: {
    height: verticalScale(1),
    width: '100%',
    backgroundColor: COLORS.gray_12,
  },
  searchButton: {marginTop: moderateScale(15)},
  space: {marginVertical: moderateScale(10)},
  header: {
    alignItems: 'center',
  },
  buttonContainer: {flexDirection: 'row', justifyContent: 'space-between'},
});
