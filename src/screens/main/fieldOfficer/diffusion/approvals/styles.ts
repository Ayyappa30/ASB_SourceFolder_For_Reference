// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS} from '../../../../../themes';

export const styles = StyleSheet.create({
  bodyContainer: {flex: 1},
  headerText: {margin: moderateScale(20), marginBottom: moderateScale(15)},
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    justifyContent: 'space-around',
    paddingHorizontal: moderateScale(20),
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(2),
  },
  quantityContainer: {
    width: scale(15),
    height: scale(15),
    borderRadius: scale(30),
    borderWidth: scale(0.75),
    justifyContent: 'center',
    alignItems: 'center',
  },
  underline: {
    width: '120%',
    height: scale(2),
    backgroundColor: COLORS.primary,
    marginTop: scale(5),
  },
});
