import {StyleSheet} from 'react-native';
import {scale} from 'react-native-size-matters';
import {COLORS} from '../../../../themes';

export const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    alignItems: 'center',
    gap: scale(7),
    marginTop: scale(20),
  },
  tryAgainButton: {
    backgroundColor: COLORS.red_24,
    paddingVertical: scale(8),
    paddingHorizontal: scale(25),
    borderRadius: scale(6),
    marginTop: '20%',
    flexDirection: 'row',
    gap: scale(7),
    alignItems: 'center',
  },
});
