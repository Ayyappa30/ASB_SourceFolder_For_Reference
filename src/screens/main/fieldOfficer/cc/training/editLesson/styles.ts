// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: {flex: 1},
  contentContainer_1: {flexGrow: 1, paddingBottom: moderateScale(20)},
  uploadContainer: {
    padding: moderateScale(20),
    borderRadius: scale(4),
    borderWidth: scale(1),
    borderStyle: 'dashed',
    borderColor: '#0885864D',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scale(8),
    marginVertical: moderateScale(10),
  },
  chooseFile: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_4),
  supportFormat: {
    ...FONTS.txtStyleFuturaRegular(12, COLORS.gray_2),
    textAlign: 'center',
  },
  uploadButton: {marginTop: moderateScale(15)},
  fileContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  header_2: {
    textAlign: 'center',
    marginBottom: moderateScale(15),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
  },
  container_2: {flex: 1, padding: moderateScale(20)},
  labelStyle_1: {
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
    marginVertical: moderateScale(10),
  },
  buttonContainer_1: {padding: moderateScale(20)},
  closeIconContainer: {alignSelf: 'flex-end', marginBottom: 20},
  modalContentContainer: {alignItems: 'center', gap: 25},
  modalFooter: {flexDirection: 'row', gap: 20},
  required: {color: COLORS.primary},
  promptContainer_1: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaRegular(19, COLORS.blue_11),
  },
  promptContainer_2: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
  },
});
