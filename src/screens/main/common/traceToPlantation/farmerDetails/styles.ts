// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../themes';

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
  formTitle: {
    ...FONTS.txtStyleFuturaSemiBold(18, COLORS.black_1),
    marginBottom: moderateScale(15),
  },
  header: {
    textAlign: 'center',
    marginBottom: moderateScale(15),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
  },
  uploadContainer_1: {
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
  chooseFile: {
    fontWeight: '700',
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black_4),
  },
  supportFormat: FONTS.txtStyleFuturaRegular(12, COLORS.gray_2),
  uploadButton: {marginTop: moderateScale(15)},
});
