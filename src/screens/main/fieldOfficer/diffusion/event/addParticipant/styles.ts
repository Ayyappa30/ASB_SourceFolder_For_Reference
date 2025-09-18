// core
import { StyleSheet } from 'react-native';
import {
  moderateScale,
  scale
} from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../themes';

export const styles = StyleSheet.create({
  container: {flex: 1, padding: moderateScale(20)},
  bodyContentContainer: {flexGrow: 1, paddingBottom: moderateScale(20)},
  infoContainer: {flexDirection: 'row', alignItems: 'center', gap: scale(3)},
  buttonContainer: {
    backgroundColor: COLORS.white,
    padding: moderateScale(20),
  },
  labelStyle: {
    marginTop: moderateScale(10),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
  },
  imageContainer: {
    marginVertical: moderateScale(10),
    marginTop: moderateScale(0),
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
    height: scale(70),
    borderRadius: scale(100),
    backgroundColor: COLORS.gray_12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: moderateScale(10),
  },
  required: {color: COLORS.primary},
  radioBtnContainer: {flexDirection: 'row', gap: moderateScale(40)},
  closeIconContainer: {alignSelf: 'flex-end', marginBottom: 20},
  modalContentContainer: {alignItems: 'center', gap: 25},
  promptContainer: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaRegular(18, COLORS.blue_11),
  },
  promptContainer_1: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
  },
  modalFooter: {flexDirection: 'row', gap: 20},
  modalFooterBtn: {width: '45%'},
  closeLabelStyle:{
    ...FONTS.txtStyleFuturaRegular(16,COLORS.white)

  }
});
