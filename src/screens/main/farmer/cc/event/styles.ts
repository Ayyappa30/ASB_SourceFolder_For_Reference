// core
import { StyleSheet } from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../themes';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  container_1: { padding: moderateScale(20), paddingBottom: moderateScale(10) },
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eventTxt: FONTS.txtStyleFuturaSemiBold(22, COLORS.primary),
  addBtnContainer: {
    backgroundColor: COLORS.primary,
    paddingVertical: moderateScale(6),
    paddingHorizontal: moderateScale(12),
    flexDirection: 'row',
    gap: scale(4),
    borderRadius: scale(4),
    alignItems: 'center',
  },
  contentContainer: {
    paddingBottom: moderateScale(80),
    paddingHorizontal: moderateScale(20),
  },
  btnContainer: {
    width: scale(70),
    height: scale(70),
    borderRadius: scale(100),
    position: 'absolute',
    bottom: moderateScale(20),
    right: moderateScale(20),
    justifyContent: 'center',
    alignItems: 'center',
  },

  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    justifyContent: 'space-between',
    marginBottom: moderateScale(20),
    // paddingHorizontal: moderateScale(20),
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(2),
  },
  quantityContainer: {
    width: scale(15),
    height: scale(15),
    borderRadius: scale(30),
    borderWidth: scale(0.75),
    justifyContent: 'center',
    alignItems: 'center',
  },
  underline: {
    width: '120%',
    height: scale(2),
    backgroundColor: COLORS.primary,
    marginTop: scale(5),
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
  title: {
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
    marginTop: moderateScale(15),
    marginBottom: moderateScale(10),
  },
  searchButton: { marginTop: moderateScale(15) },
  checkboxcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: moderateScale(5),
  },
  labelStyle: {
    marginLeft: moderateScale(10),
    ...FONTS.txtStyleFuturaRegular(14, COLORS.black_1),
  },
  calendarHeaderContainer: {
    paddingHorizontal: moderateScale(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  monthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(5),
  },
  rightSideContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
  },
  space: { marginTop: moderateScale(4) },
  verticalLine: {
    width: moderateScale(4),
    backgroundColor: COLORS.orange_5,
    borderRadius: scale(10),
    marginRight: moderateScale(2),
  },
  eventContainer: {
    flexDirection: 'row',
    marginBottom: moderateScale(5),
  },
  statusContainer: {
    paddingVertical: moderateScale(0.63),
    paddingHorizontal: moderateScale(3.81),
    borderRadius: scale(3.81),
    justifyContent: 'center',
    alignItems: 'center',
  },
  seperator: {
    position: 'absolute',
    right: 0,
    height: 1,
    backgroundColor: COLORS.gray_1,
  },
  dayContainer: {
    alignItems: 'center',
    padding: moderateScale(5),
    paddingTop: moderateScale(8),
    height: moderateVerticalScale(95),
  },
  moreEvents: {
    ...FONTS.txtStyleFuturaRegular(9, COLORS.black),
  },
  moreEventContainer: { flexDirection: 'row' },
  eventCardContainer: {
    height: verticalScale(76),
    borderRadius: scale(10),
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    marginBottom: moderateScale(15),
    flexDirection: 'row',
  },
  detailsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: moderateScale(10),
  },
  textContainer: { flex: 1, justifyContent: 'space-between' },
  statusContainer_1: {
    paddingVertical: moderateScale(3),
    paddingHorizontal: moderateScale(10),
    borderRadius: scale(30),
    gap: scale(1),
    marginLeft: moderateScale(5),
  },
  imgStyle: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: scale(10),
    borderBottomLeftRadius: scale(10),
  },
  imgContainer: {
    width: scale(40),
  },
  eventListContainer: {
    maxHeight: moderateScale(340),
    paddingTop: moderateScale(15),
  },
  dateStyle: {
    borderRadius: scale(4),
    borderColor: COLORS.primary,
    paddingVertical: moderateScale(4),
    paddingHorizontal: moderateScale(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  shadowContainer: {
    elevation: 10,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  calenderView: {
    height: 74,
    width: 74,
    borderRadius: 37,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {alignItems: 'center', marginVertical: moderateScale(5)},
  titleStyle: {
    ...FONTS.txtStyleFuturaSemiBold(22, COLORS.white)
  },
  calenderEventName: {
    ...FONTS.txtStyleFuturaRegular(10.5, COLORS.blue_11),
    maxWidth: scale(45)
  },
  headerContainer_1: {
    paddingHorizontal: moderateScale(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: moderateScale(10),
  },
  contentContainer_1: {
    flexGrow: 1,
    paddingHorizontal: moderateScale(20),
  },
  statusHeader: FONTS.txtStyleFuturaSemiBold(18, COLORS.gray_30),
  seeAll: FONTS.txtStyleFuturaRegular(12, COLORS.primary),
  bodyContentContainer: {flexGrow: 1, paddingBottom: moderateScale(80)},
});
