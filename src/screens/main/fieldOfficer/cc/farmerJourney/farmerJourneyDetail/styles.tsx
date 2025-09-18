// core
import {StyleSheet} from 'react-native';
import {COLORS, FONTS} from '../../../../../../themes';
import {moderateVerticalScale, scale} from 'react-native-size-matters';

// styles and themes

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 20,
    marginBottom: 20,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  navContainer: {marginTop: 15},
  imageContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  farmerImage: {
    height: 60,
    width: 60,
    borderRadius: 30,
    backgroundColor: 'red',
  },
  participantImage: {
    width: scale(44),
    height: moderateVerticalScale(44),
    borderRadius: scale(50),
  },
  farmerLetterStyle: {
    borderRadius: 25,
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  farmerLetterTxt: {...FONTS.txtStyleFuturaMedium(15, COLORS.black)},
  farmerInfo: {
    flex: 1,
    height: 45,
    justifyContent: 'space-between',
  },
  farmerName: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
  farmerId: FONTS.txtStyleFuturaRegular(14, COLORS.gray_6),
  row: {
    marginLeft: 10,
    flexDirection: 'row',
    marginBottom: 30,
  },
  circleContainer: {
    alignItems: 'center',
    width: 30,
    position: 'relative',
  },
  textContainer: {
    marginLeft: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
  ongoingStatus: {
    backgroundColor: COLORS.green_21,
    paddingVertical: scale(2),
    paddingHorizontal: scale(8),
    borderRadius: scale(8),
  },
  line: {
    width: 1,
    height: 50,
    position: 'absolute',
    top: -50,
  },
  circle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    position: 'relative',
  },
  cardOutterContainer: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
    borderRadius: 10,
    marginBottom: 40,
    margin: 20,
  },
  cardInnerContainer: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 10,
    padding: 15,
    backgroundColor: '#fff',
  },
  hr: {
    height: 1,
    width: '100%',
    backgroundColor: COLORS.gray_5,
  },
  inticatorLabelContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10,
  },
  inticatorLabelLeftContainer: {flex: 0.8},
  inticatorLabelCenterContainer: {flex: 1, alignItems: 'flex-end'},
  inticatorLabelRightContainer: {flex: 0.2},
  inticatorContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    marginBottom: 5,
  },
  inticatorLeftContainer: {flex: 1},
  inticatorRightContainer: {flex: 0.13, alignItems: 'flex-end'},
  smallInticatorOutter: {
    width: '100%',
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    backgroundColor: COLORS.white,
  },
  scoreCardFooter: {flexDirection: 'row', justifyContent: 'space-between'},
  btn47: {width: '47%'},
  scoreCardTextContainer: {
    backgroundColor: COLORS.red_8,
    alignSelf: 'flex-start',
    padding: 3,
    paddingHorizontal: 8,
    borderRadius: 100,
  },
});
