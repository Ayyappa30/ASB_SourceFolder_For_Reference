// core
import { StyleSheet } from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: { flex: 1, padding: moderateScale(20) },
  bodyContentContainer: { flexGrow: 1, paddingBottom: moderateScale(20) },
  infoContainer: { flexDirection: 'row', alignItems: 'center', gap: scale(3) },
  buttonContainer: {
    backgroundColor: COLORS.white,
    paddingHorizontal: moderateScale(20),
  },
  labelStyle: {
    marginTop: moderateScale(10),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
  },
  imageContainer: {
    marginVertical: moderateScale(10),
    marginTop: moderateScale(1),
  },
  editIconContainer: {
    position: 'absolute',
    top: moderateScale(65),
    left: moderateScale(55),
    width: scale(15.14),
    height: scale(15.14),
    borderRadius: scale(30),
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: scale(70),
    height: moderateVerticalScale(70),
    borderRadius: scale(100),
    backgroundColor: COLORS.gray_12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: moderateScale(10),
  },
  required: { color: COLORS.primary },
  radioBtnContainer: { flexDirection: 'row', gap: moderateScale(40) },
  modalContainer: {
    alignItems: "center",
    borderRadius: 14
  },
  closeContainer: {
    position: "absolute",
    top: 15,
    right: 15
  },
  successHeader: {
    ...FONTS.txtStyleFuturaSemiBold(24, COLORS.black_1),
    lineHeight: 30,
    textAlign: "center",
    marginBottom: 10
  },
  successContent: {
    ...FONTS.txtStyleFuturaRegular(14, COLORS.gray_2),
    lineHeight: 20,
    textAlign: "center",
    marginBottom: 15,
    marginTop: 5
  },
  SuccessButton: {
    height: 40,
    marginTop: moderateScale(20)
  },
  loadingContainer: {
    position: "absolute",
    justifyContent: 'center',
    alignItems: 'center',
    height: "100%",
    width: "100%",
  }
});
