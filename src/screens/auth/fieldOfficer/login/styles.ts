import { scale } from 'react-native-size-matters';
// core
import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../../../../themes';

export const styles = StyleSheet.create({
  appLogoContainer: { alignItems: 'center' },
  bodyContainer: { flex: 1, padding: 20 },
  bodyContentContainer: { flexGrow: 1, paddingBottom: 20 },
  subHeading: {
    marginTop: 10,
    marginBottom: 35,
  },
  spacer_1: { marginTop: 10 },
  spacer_2: { marginTop: scale(20) },
  forgotPasswordContainer: {
    marginTop: 15,
    marginBottom: 40,
    alignSelf: 'flex-start',
  },
  continueAsParticipantContainer: {
    flex: 1,
    justifyContent: "flex-end"
  },
  continueAsParticipantTxt: {
    marginTop: 5,
    marginBottom: 20,
    alignSelf: 'center',
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.primary),
  },
  passErrContainer: {
    marginBottom: 8
  }
});
