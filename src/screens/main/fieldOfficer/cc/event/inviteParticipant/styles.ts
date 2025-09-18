// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  flex_1: {flex: 1},
  container: {
    padding: moderateScale(20),
    flex: 1,
    marginBottom: moderateScale(40),
  },
  farmerListContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(10),
  },
  buttonContainer: {
    padding: moderateScale(20),
  },
  closeIconContainer: {alignSelf: 'flex-end', marginBottom: 20},
  modalContentContainer: {alignItems: 'center', gap: 25},
  promptContainer: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaRegular(19, COLORS.blue_11),
  },
  promptContainer_1: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
  },
  modalFooter: {flexDirection: 'row', gap: 20},
});
