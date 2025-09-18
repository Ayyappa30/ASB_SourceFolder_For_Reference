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
  container: {padding: moderateScale(20)},
  contentContainer: {flexGrow: 1, paddingHorizontal: moderateScale(20)},
  space: {marginBottom: moderateScale(30)},
  buttonContainer: {
    backgroundColor: COLORS.white,
    padding: moderateScale(20),
    flexDirection: 'row',
    // justifyContent: 'space-between',
  },
  profileContainer: {
    borderWidth: scale(1.5),
    borderColor: COLORS.primary,
    borderRadius: scale(10),
    padding: moderateScale(20),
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
    gap: scale(15),
  },
  farmerImage: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(50),
  },
  farmerDetailsContainer: {gap: scale(5), flex: 1},
  farmerName: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
  farmerId: FONTS.txtStyleFuturaRegular(14, COLORS.gray_6),
  scoreContainer: {
    paddingVertical: moderateScale(1.44),
    paddingHorizontal: moderateScale(8.64),
    backgroundColor: COLORS.green_11,
    borderRadius: scale(8.64),
  },
  scorePoint: FONTS.txtStyleFuturaSemiBold(10, COLORS.green_7),
  hr: {
    width: '100%',
    height: moderateVerticalScale(1),
    backgroundColor: COLORS.gray_5,
    marginVertical: moderateScale(20),
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(20),
    marginBottom: moderateScale(10),
  },
  progressTopContainer: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressBarContainer: {
    flexDirection: 'row',
    gap: scale(15),
    alignItems: 'center',
  },
  grayBarContainer: {
    flex: 1,
    height: moderateVerticalScale(6),
    width: '100%',
    backgroundColor: COLORS.gray_3,
    borderRadius: scale(15),
  },
  blueBarContainer: {
    height: moderateVerticalScale(6),
    backgroundColor: COLORS.blue_9,
    borderRadius: scale(15),
  },
  statusContainer: {
    paddingVertical: moderateScale(1.44),
    paddingHorizontal: moderateScale(8.64),
    borderRadius: scale(8.64),
  },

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
  letterProfile: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
