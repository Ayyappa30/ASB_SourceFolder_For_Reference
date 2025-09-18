// core
import {Dimensions, StyleSheet} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../../../themes';

const {width} = Dimensions.get('window');

export const styles = StyleSheet.create({
  flex_1: {flex: 1},

  container: {
    flex: 1,
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(20),
  },
  participantListContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(10),
    marginBottom: moderateScale(20),
  },
  container_1: {padding: moderateScale(20), flex: 1},
  bodyContentContainer: {flexGrow: 1, paddingBottom: moderateScale(20)},
  infoContainer: {
    borderRadius: scale(10),
    paddingVertical: moderateScale(16),
    paddingHorizontal: moderateScale(20),
    gap: scale(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.36,
    shadowRadius: 6.68,

    elevation: 11,
    backgroundColor: COLORS.white,
  },
  infoContainer_1: {
    // flex: 1,
    flexDirection: 'row',
  },
  infoContainer_2: {flex: 0.5},
  infoContainer_3: {gap: scale(2)},
  infoContainer_4: {flexDirection: 'row', alignItems: 'center'},
  labelStyle: FONTS.txtStyleFuturaMedium(12, COLORS.gray_8),
  valueStyle: FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
  space: {marginBottom: moderateScale(30)},
  statusContainer_1: {
    borderRadius: scale(12),
    paddingVertical: moderateScale(2),
    paddingHorizontal: moderateScale(8),
    backgroundColor: COLORS.green_2,
  },
});
