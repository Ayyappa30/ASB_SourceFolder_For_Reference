import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';
import {COLORS, FONTS} from '../../../../../../themes';
import {screenWidth} from '../../../../../../utility/common';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: moderateScale(16),
  },
  addressContainer: {
    // flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
    marginTop: moderateScale(10),
    borderRadius: moderateScale(5),
    borderWidth: scale(1),
    padding: moderateScale(10),
    paddingHorizontal: moderateScale(15),
    backgroundColor: COLORS.gray_12,
    borderColor: COLORS.gray_2,
  },
  addressText: {
    ...FONTS.txtStyleFuturaRegular(14, COLORS.gray_1),
    // textAlign: 'center',
  },
  button: {
    position: 'absolute',
    bottom: 0,
    width: screenWidth - moderateScale(32),
    alignSelf: 'center',
  },
  buttonContainer: {
    backgroundColor: COLORS.white,
    padding: moderateScale(20),
    paddingHorizontal: 0,
    paddingBottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  workerContainer: {
    padding: moderateScale(10),
    borderColor: COLORS.gray_39,
    borderWidth: 1,
    borderRadius: 6,
    marginTop: 15,
  },
  labelStyle: {
    marginBottom: moderateScale(10),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
  },
});
