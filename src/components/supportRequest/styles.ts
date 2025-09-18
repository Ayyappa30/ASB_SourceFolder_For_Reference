// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';

// styles and themes
import {COLORS} from '../../themes';

export const styles = StyleSheet.create({
  container: {
    height: verticalScale(76),
    borderRadius: scale(10),
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    marginBottom: moderateScale(15),
    flexDirection: 'row',
  },
  detailsContainer: {
    flex: 0.85,
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: moderateScale(10),
  },
  textContainer: {flex: 1, justifyContent: 'space-between'},
  statusContainer: {
    paddingVertical: moderateScale(3),
    paddingHorizontal: moderateScale(10),
    borderRadius: scale(30),
    gap: scale(1),
  },
});
