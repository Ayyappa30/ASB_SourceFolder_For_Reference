import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';
import {COLORS, FONTS} from '../../../../../../themes';
export const styles = StyleSheet.create({
  flex_1: {flex: 1, paddingTop: moderateScale(20)},
  container: {
    marginHorizontal: moderateScale(20),
  },
  container_1: {
    flex: 1,
    paddingHorizontal: moderateScale(20),
  },
  bodyContentContainer: {
    flexGrow: 1,
  },
  buttonContainer: {
    backgroundColor: COLORS.white,
    padding: moderateScale(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  labelStyle: {
    marginTop: moderateScale(10),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
  },
  radioBtn: {flexDirection: 'row', gap: moderateScale(40)},
  coordinatesRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    // width: '100%',
    justifyContent: 'space-between',
    gap: 10,
    alignSelf: 'flex-start',
  },
  addAnotherCoordinateButton: {
    height: moderateScale(40),
    backgroundColor: COLORS.white,
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    borderRadius: scale(4),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: moderateScale(20),
    marginTop: 10,
  },
});
