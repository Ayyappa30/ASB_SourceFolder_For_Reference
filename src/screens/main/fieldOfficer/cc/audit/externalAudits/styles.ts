// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  flex_1: {flex: 1},
  container: {
    padding: moderateScale(20),
    flex: 1,
    marginBottom: moderateScale(40),
  },
  headerTxt: {
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
    marginBottom: moderateScale(20),
  },
  farmerListContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(10),
    marginBottom: moderateScale(40),
  },
  statusContainer: {
    paddingVertical: moderateScale(2),
    paddingHorizontal: moderateScale(12),
    gap: scale(10),
    backgroundColor: COLORS.green_20,
    borderRadius: scale(12),
  },
  formDetailsContainer: {
      height: verticalScale(56),
      borderWidth: scale(1),
      borderColor: COLORS.primary,
      borderRadius: scale(10),
      overflow: 'hidden',
      marginBottom: moderateScale(15),
    },
     formDetailsContainer_1: {
    flex: 1,
    marginHorizontal: moderateScale(15),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressBar: {
    backgroundColor: COLORS.orange_5,
    height: verticalScale(9),
    width: '80%',
  },
  progressBar_1: {
    backgroundColor: COLORS.green_7,
    height: verticalScale(9),
    width: '80%',
  },
});
