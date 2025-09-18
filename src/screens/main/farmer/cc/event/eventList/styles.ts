// core
import {StyleSheet} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

export const styles = StyleSheet.create({
  container: {flex: 1},
  contentContainer: {
    paddingBottom: moderateScale(80),
    paddingHorizontal: moderateScale(20),
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop:'50%',
  },
});
