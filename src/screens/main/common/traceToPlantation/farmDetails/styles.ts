// core
import { StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../themes';

export const styles = StyleSheet.create({
  flex_1: {flex: 1, paddingTop: moderateScale(20),},
  container: {
    marginHorizontal: moderateScale(20),
  },
  container_1: {
    flex: 1,
    paddingHorizontal: moderateScale(20),
  },
  bodyContentContainer: {
    flexGrow: 1,
  },
  formTitle: {
    ...FONTS.txtStyleFuturaSemiBold(18, COLORS.black_1),
    marginBottom: moderateScale(15),
  },
  header: {
    textAlign: 'center',
    marginBottom: moderateScale(15),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
  },
  uploadContainer_1: {
    padding: moderateScale(20),
    borderRadius: scale(4),
    borderWidth: scale(1),
    borderStyle: 'dashed',
    borderColor: '#0885864D',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scale(8),
    marginVertical: moderateScale(10),
  },
  chooseFile: {
    fontWeight: '700',
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black_4),
  },
  supportFormat: FONTS.txtStyleFuturaRegular(12, COLORS.gray_2),
  uploadButton: {marginTop: moderateScale(15)},
  labelStyle: {
    marginTop: moderateScale(10),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
  },
  required: {color: COLORS.primary},
  addBtnContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginVertical: moderateScale(10),
  },
  addBtn: {
    paddingVertical: moderateScale(9),
    paddingHorizontal: moderateScale(17),
    flexDirection: 'row',
    gap: scale(12),
    borderRadius: scale(6),
    alignItems: 'center',
    borderWidth: scale(1),
    borderColor: COLORS.primary,
  },
  radioBtn: {flexDirection: 'row', gap: moderateScale(40)},
  space: {marginRight: moderateScale(40)},
  multipileFarmContainer: {
    paddingBottom: scale(15),
    flexDirection: 'row',
    alignItems: 'center',
  },
  farmSelectionRow: {
    flex: 1,
    flexWrap: 'wrap',
    flexDirection: 'row',
    rowGap: scale(11),
  },
  farmTitleContainer: {
    borderBottomColor: COLORS.primary,
    borderBottomWidth: 1,
    alignSelf: 'flex-start',
    paddingHorizontal: scale(10),
    paddingBottom: scale(11),
    flexDirection:'row',
    alignItems:'center',
    gap:scale(10)
  },
  addAnotherFarmButton: {
    borderColor: COLORS.primary,
    borderWidth: 1,
    borderRadius: scale(5),
    paddingVertical: scale(2.5),
    paddingHorizontal: scale(5),
    borderStyle: 'dashed',
    flexDirection: 'row',
    alignItems: 'center',
  },
  fetchGPSButton: {
    borderColor: COLORS.primary,
    borderWidth: 1,
    alignSelf: 'flex-end',
    height: moderateScale(40),
    width: moderateScale(124),
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: moderateScale(10),
    marginTop: moderateScale(5),
  },
  fetchButtonLabel: {
    ...FONTS.txtStyleFuturaRegular(16, COLORS.primary),
    marginLeft: moderateScale(5),
  },
  //
  //
  centeredView: {
    alignItems: 'center',
    position: 'absolute',
    zIndex: 2,
    height: '190%',
    width: '100%',
    backgroundColor: 'rgba(0,0,0,.1)',
  },
  modalView: {
    margin: '35%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 15,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});
