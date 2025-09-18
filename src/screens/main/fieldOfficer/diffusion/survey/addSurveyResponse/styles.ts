// core
import {
  moderateScale,
  scale
} from 'react-native-size-matters';

// styles and themes
import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../../../../../../themes';

// utility
import { screenWidth } from '../../../../../../utility/common';

const CIRCLE_SIZE = 24;
export const styles = StyleSheet.create({
  container: { padding: moderateScale(20), flex: 1 },
  bodyContentContainer: { flexGrow: 1, paddingBottom: moderateScale(20) },
  title: {
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
    marginVertical: moderateScale(10),
  },
  required: { color: COLORS.primary },
  radioBtnContainer: { gap: moderateScale(5) },
  checkboxContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  checkboxcontainer_1: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: moderateScale(5),
    marginRight: moderateScale(15),
  },
  labelStyle: {
    marginLeft: moderateScale(10),
    ...FONTS.txtStyleFuturaRegular(14, COLORS.black_1),
  },

  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginVertical: 5,
  },
  label: {
    width: 60,
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(12, COLORS.gray_1),
  },
  scale: {
    flexDirection: 'row',
    width: screenWidth * 0.55,
    marginHorizontal: '2%',
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    borderWidth: 2,
    borderColor: '#ddd',
  },
  selectedCircle: {
    borderColor: '#a3283f',
    borderWidth: 5,
  },
  innerCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#a3283f',
  },
  line: {
    height: 2,
    backgroundColor: COLORS.gray_1,
    width: '90%',
    top: 10,
  },
  buttonContainer: {
    margin: moderateScale(20),
  },
  fileContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addBtnContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginVertical: moderateScale(10),
  },
  addBtn: {
    paddingVertical: moderateScale(9),
    paddingHorizontal: moderateScale(17),
    flexDirection: 'row',
    gap: scale(8),
    borderRadius: scale(6),
    alignItems: 'center',
    borderWidth: scale(1),
    borderColor: COLORS.primary,
  },
  header: {
    textAlign: 'center',
    marginBottom: moderateScale(15),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
  },
  uploadContainer: {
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
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black_4),
  },
  supportFormat: FONTS.txtStyleFuturaRegular(12, COLORS.gray_2),
  uploadButton: { marginTop: moderateScale(15) },
  closeIconContainer: { alignSelf: 'flex-end', marginBottom: 20 },
  modalContentContainer: { alignItems: 'center', gap: 25 },
  promptContainer: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaRegular(19, COLORS.blue_11),
  },
  promptContainer_1: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
  },
  modalFooter: { flexDirection: 'row', gap: 20 },
  modalFooterBtn: { width: '45%' },
  header_1: {
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black),
    marginBottom: moderateScale(20),
    alignSelf: "center",
    marginTop: moderateScale(20)
},
subHeader: {
    ...FONTS.txtStyleFuturaSemiBold(15, COLORS.black),
    marginBottom: moderateScale(10),
},
text: {
    ...FONTS.txtStyleFuturaRegular(15, COLORS.black),
    marginBottom: moderateScale(10),
    lineHeight: 20,
},
inFo: {
    ...FONTS.txtStyleFuturaRegular(13, COLORS.black),
    marginBottom: moderateScale(10),
},
points: {
    lineHeight: 25,
    marginLeft: scale(10)
},

});
