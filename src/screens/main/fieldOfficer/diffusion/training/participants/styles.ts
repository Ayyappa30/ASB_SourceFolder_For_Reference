// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: {padding: moderateScale(20), flex: 1},
  contentContainer: {
    flexGrow: 1,
    paddingBottom: moderateScale(40),
  },
  flex1: {flex: 1},

  buttonContainer: {
    backgroundColor: COLORS.white,
    padding: 10,
    paddingBottom: 15,

    flexDirection: 'row',
    gap: 15,
    marginTop: 20,
  },

  farmerImage: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(50),
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,

    elevation: 2,
    backgroundColor: COLORS.white,
    marginBottom: 25,
  },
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
  space: {marginBottom: moderateScale(30)},

  navContainer: {marginTop: 15},
  container_1: {
    flex: 1,
  },

  buttonContainer_1: {
    backgroundColor: COLORS.white,
    gap: moderateScale(15),
    padding: moderateScale(20),
  },
  width45: {width: '100%'},
  profileContainer_1: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,

    elevation: 2,
    backgroundColor: COLORS.white,
  },
  profileInnerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  infoContainer_1: {
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.36,
    shadowRadius: 6.68,

    elevation: 11,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  hr: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.gray_5,
    marginVertical: 20,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginBottom: 10,
  },
  progressTopContainer: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressBarContainer: {
    flexDirection: 'row',
    gap: 15,
    alignItems: 'center',
  },
  grayBarContainer: {
    flex: 1,
    height: 6,
    width: '100%',
    backgroundColor: COLORS.gray_3,
    borderRadius: 15,
  },
  orangeBarContainer: {
    height: 6,
    backgroundColor: COLORS.orange_5,
    borderRadius: 15,
  },

  container_2: {
    marginBottom: 10,
  },

  listContainer: {
    borderWidth: 1,
    borderRadius: 10,
    marginHorizontal: 20,
    marginBottom: 20,
    borderColor: COLORS.gray_4,
  },
  listItem: {
    borderTopWidth: 1,
    borderColor: COLORS.gray_4,
    paddingVertical: 20,
    padding: 18,
    flex: 1,
  },
  listItemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
    marginBottom: 20,
  },
  imageContainer: {
    flexDirection: 'row',
    gap: 15,
    flex: 1,
    alignItems: 'center',
  },
  farmerImage_1: {
    height: 50,
    width: 50,
    borderRadius: 25,
  },
  farmerInfo: {
    flex: 1,
  },
  farmerName: FONTS.txtStyleFuturaSemiBold(14, COLORS.black),
  farmerId: {
    ...FONTS.txtStyleFuturaMedium(12, COLORS.gray_1),
  },
  statusBox: {
    backgroundColor: COLORS.red_4,
    // padding: 10,
    gap: scale(5),
  },
  statusText: FONTS.txtStyleFuturaRegular(12, COLORS.gray_1),
  listHeader: {
    flexDirection: 'row',
    padding: 18,
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
  },
  listHeaderText: {
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black_1),
  },

  buttonContainer_2: {
    backgroundColor: COLORS.white,
    padding: 10,
    paddingBottom: 15,

    flexDirection: 'row',
    gap: 15,
    marginTop: 20,
  },
  farmerListContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(10),
  },
  farmerDetailsContainer: {gap: 5, flex: 1},
  blueBarContainer: {
    height: 10,
    backgroundColor: COLORS.blue_9,
    borderRadius: 15,
  },
  statusContainer: {
    paddingVertical: moderateScale(1.44),
    paddingHorizontal: moderateScale(8.64),
    borderRadius: scale(8.64),
  },
  infoContainer_2: {
    // flex: 1,
    flexDirection: 'row',
  },
  infoContainer_3: {flex: 0.5},
  infoContainer_4: {gap: scale(2)},
  labelStyle: FONTS.txtStyleFuturaMedium(12, COLORS.gray_8),
  valueStyle: FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
  letterStyle: {
    borderRadius: 25,
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTxt: FONTS.txtStyleFuturaMedium(15, COLORS.black),
  dropdownContainer: {
    borderWidth: scale(1),
    borderRadius: scale(4),
    borderColor: COLORS.primary,
  },
});
