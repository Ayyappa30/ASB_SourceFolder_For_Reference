// core
import { StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  container_2: { margin: moderateScale(20) },
  searchItemContainer: {
    borderBottomWidth: scale(1),
    borderBottomColor: COLORS.gray_9,
    gap: scale(16),
  },
  contentContainer: {
    paddingBottom: moderateScale(20),
    paddingHorizontal: moderateScale(20),
  },
  container_3: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(8),
    gap: scale(12),
  },
  searchParticipantImg: {
    width: scale(24),
    height: scale(24),
    borderRadius: scale(40),
  },
  ParticipantName_1: FONTS.txtStyleFuturaRegular(12, COLORS.black_1),
  letterStyle: {
    borderRadius: 25,
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTxt: FONTS.txtStyleFuturaMedium(12, COLORS.black),
  button: {
    borderWidth: 1,
    height: 30,
    width: '25%',
    alignItems: 'center',
    justifyContent: 'center',
  }
});
