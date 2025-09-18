// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS} from '../../../../../themes';

export const styles = StyleSheet.create({
  flex_1: {flex: 1},
  bodyContentContainer: {flexGrow: 1, paddingBottom: moderateScale(20)},
  inputContainer: {
    padding: moderateScale(20),
    paddingBottom: moderateScale(0),
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: moderateScale(20),
  },
  toggleOptionContainer: {
    paddingHorizontal: moderateScale(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: moderateScale(10),
  },
  btnContainer: {
    margin: moderateScale(20),
  },
});
