// core
import {StyleSheet} from 'react-native';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS} from '../../../../../../themes';

export const styles = StyleSheet.create({
  title: {
    padding: moderateScale(15),
    paddingTop: moderateScale(25),
    paddingBottom: 5,
  },
  statusContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    margin: moderateScale(10),
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    gap: 10,
    padding: 12,
  },
  statusTextContainer: {flex: 1, gap: 5},
  optionContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
    margin: moderateScale(10),
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    gap: 10,
    padding: 18,
    marginVertical:15

  },
  optionTextContainer: {
    flex: 1,
    gap: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
});
