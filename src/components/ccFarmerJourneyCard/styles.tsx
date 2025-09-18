import {StyleSheet} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';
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
  nameContainer: {
    justifyContent: 'space-between',
    flex: 1,
    gap: scale(8),
  },
  statusContainer: {
    backgroundColor: COLORS.blue_21,
    paddingVertical: moderateVerticalScale(2),
    paddingHorizontal: moderateScale(12),
    borderRadius: moderateScale(12),
  },
  detailLeftContainer: {
    gap: scale(8),
    alignItems: 'flex-start',
    flex: 2,
  },
  detailRightContainer: {
    gap: scale(8),
    alignItems: 'flex-start',
    flex: 1,
  },
  detailsRightButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(4),
  },
  cardFooterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  approvedContainer: {
    borderTopColor: COLORS.gray_12,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: scale(12),
    paddingBottom: scale(5),
  },
  statusUpdateButton: {
    borderColor: COLORS.green_7,
    borderWidth: 1,
    borderRadius: scale(3),
    paddingVertical: moderateScale(9),
    paddingHorizontal: moderateScale(30),
  },
  letterProfile: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(20),
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  traceToPlantationButtonFooter: {
    width: '48%',
    backgroundColor: COLORS.red_16,
    borderWidth: 0,
  },
});
