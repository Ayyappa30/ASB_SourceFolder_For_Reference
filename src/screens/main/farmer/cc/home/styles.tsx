import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';
import {COLORS, FONTS} from '../../../../../themes';

export const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 50,
  },
  container_1: {
    width: '80%',
  },
  welcomeText: {
    marginTop: 5,
    lineHeight: 20,
  },
  container: {
    alignItems: 'center',
    // justifyContent: 'center',
  },
  bodyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.primary,
    margin: 20,
    borderRadius: 10,
    backgroundColor: COLORS.orange_12,
    width: '90%',
  },
  emptyDataContainer: {
    width: '90%',
    height: 200,
    margin: 10,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    elevation: 10,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  progressCard: {
    backgroundColor: COLORS.white,
    padding: 10,
    paddingVertical: 20,
    paddingBottom: 25,
    elevation: 10,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 10,
    borderRadius: 15,
  },

  cardContainer: {
    backgroundColor: COLORS.white,
    padding: 10,
    elevation: 10,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 10,
    borderRadius: 15,
  },

  shadowContainer: {
    elevation: 10,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  percentageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
    paddingHorizontal: 10,
  },
  phasePercentageContainer: {
    flex: 0.7,
    gap: scale(8),
  },
  percentageTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  liPercentageContainer: {
    flex: 0.3,
    gap: scale(8),
  },
  successFullIconMainContainer: {
    backgroundColor: '#11BB3045',
    height: 40,
    width: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successFullIconInsideContainer: {
    backgroundColor: COLORS.green_16,
    height: 30,
    width: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successFullCard: {
    backgroundColor: COLORS.green_15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
    padding: 10,
    borderRadius: 15,
  },
  eventsListHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: scale(15),
    marginTop: scale(10),
  },
  //training card
  trainingcardContainer: {
    height: moderateScale(76),
    borderRadius: scale(10),
    borderWidth: scale(1),
    borderColor: COLORS.green_7,
    flexDirection: 'row',
    marginBottom: moderateScale(15),
  },
  imgContainer: {
    width: scale(99),
  },
  imageStyle: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: scale(10),
    borderBottomLeftRadius: scale(10),
  },
  detailsContainer: {
    flex: 1,
    marginHorizontal: moderateScale(10),
  },
  title: {
    ...FONTS.txtStyleFuturaSemiBold(15, COLORS.black_3),
    marginVertical: moderateScale(8),
  },
  detailsContainer_1: {flexDirection: 'row', justifyContent: 'space-between'},
  space: {gap: scale(6)},
  labelStyle: FONTS.txtStyleFuturaRegular(12, COLORS.gray_7),
  contentContainer: {paddingHorizontal: moderateScale(20)},
  titleStyle: {
    ...FONTS.txtStyleFuturaSemiBold(22, COLORS.white),
  },
});
