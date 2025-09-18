// core
import {StyleSheet} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: {flex: 1},
  contentContainer: {
    padding: moderateScale(20),
  },
  title: {
    ...FONTS.txtStyleFuturaMedium(22, COLORS.primary),
    marginBottom: moderateScale(10),
  },
});
