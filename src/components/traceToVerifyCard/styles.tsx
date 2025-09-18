import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';
import {COLORS} from '../../themes';

export const styles = StyleSheet.create({
  participantsRootContainer: {
    backgroundColor: COLORS.white,
    width: '90%',
    alignSelf: 'center',
    borderRadius: scale(10),
    marginBottom: moderateScale(20),
    padding: moderateScale(15),
    gap: moderateScale(16),
  },
  cardHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: moderateScale(8),
  },
  cardHeaderLeftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: moderateScale(8),
  },
  profileImg: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
  },
  letterProfile: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameContainer: {
    justifyContent: 'space-between',
    flex: 1,
    gap: scale(8),
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailLeftContainer: {
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: COLORS.gray_12,
    gap: scale(8),
  },
  detailRightContainer: {
    flex: 1,
    alignItems: 'flex-end',
    gap: scale(8),
  },

  statusEyeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
  },
  statusContainer: {
    paddingVertical: scale(6),
    paddingHorizontal: scale(12),
    backgroundColor: COLORS.green_8,
    borderRadius: scale(12),
    alignSelf: 'flex-start',
  },
  farmHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.red_16,
    paddingVertical: scale(10),
    paddingHorizontal: scale(12),
    borderTopLeftRadius: scale(6),
    borderTopRightRadius: scale(6),
  },
  farmDetailContainer: {
    borderWidth: 1,
    borderColor: COLORS.gray_12,
    paddingVertical: scale(15),
    paddingHorizontal: scale(12),
    borderBottomLeftRadius: scale(6),
    borderBottomRightRadius: scale(6),
    gap: scale(15),
  },
});
