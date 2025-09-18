// core
import { StyleSheet } from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: { padding: moderateScale(20), flex: 1 },
  bodyContentContainer: { flexGrow: 1, paddingBottom: moderateScale(20) },
  descriptionText: {
    textAlign: 'justify',
    ...FONTS.txtStyleFuturaRegular(12, COLORS.gray_2),
  },
  buttonContainer: { gap: scale(14), marginVertical: moderateScale(15) },
  buttonContainer_1: { flexDirection: 'row', justifyContent: 'space-between' },
  farmerListContainer: {
    borderWidth: scale(1),
    borderColor: COLORS.gray_5,
    borderRadius: scale(10),
    marginTop: moderateScale(8),
    maxHeight: moderateVerticalScale(518),
    marginBottom: moderateScale(20),
  },
  container_2: { marginBottom: moderateScale(10), gap: scale(3) },
  attachmentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(5),
  },
  optionContainer: {
    position: 'absolute',
    top: verticalScale(40),
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: scale(5),
    zIndex: 999,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  option_1: {
    padding: moderateScale(10),
    gap: scale(24),
    marginHorizontal: moderateScale(15),
    borderBottomWidth: scale(0.2),
    borderColor: COLORS.gray_1,
  },
  optionTitle: FONTS.txtStyleFuturaRegular(12, COLORS.black_1),
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: moderateScale(15),
  },
  headerHR: {
    height: moderateVerticalScale(1),
    width: '100%',
    backgroundColor: COLORS.gray_12,
  },
  posterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // margin: moderateScale(15),
    marginVertical: moderateScale(15)
  },
  header: {
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black_1),
    width: '80%',
    textAlign: 'center'
  },
  posterContainer_1: {
    height: scale(200),
    width: scale(230),
    // height:scale(300),
    marginVertical: moderateScale(10),
  },
  participantCardStatusText: {
    padding: 7,
    paddingHorizontal: 12,
    borderRadius: 15,
  }
});
