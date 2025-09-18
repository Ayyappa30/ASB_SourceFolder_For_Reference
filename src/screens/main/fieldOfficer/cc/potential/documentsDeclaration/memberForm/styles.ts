import { StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../../themes';

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
  },
  heading: {
    marginTop:scale(10),
    marginBottom: 4,
    ...FONTS.txtStyleFuturaMedium(16, COLORS.black_1),
  },
  inputFieldContainer1: {
    paddingVertical: moderateScale(20),
  },
  inputFieldHeader1: {
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black_1),
  },
  table: {
    marginVertical: 16,
    // borderWidth: 1,
    // borderColor: '#ccc',
  },
  tableHeaderText: {
    ...FONTS.txtStyleFuturaMedium(12, COLORS.black),
    width: 50,
    textAlign: 'center',
  },
  tableBodyText: {
    ...FONTS.txtStyleFuturaRegular(14, COLORS.black),
  },
  tableInputField: {
    width: 120,
    alignItems: 'center',
  },
  tableInputFieldstyle: {
    backgroundColor: '#eee',
    borderRadius: 4,
    width: 100,
    height: 36,
    paddingHorizontal: 8,
    ...FONTS.txtStyleFuturaRegular(14, COLORS.gray_1),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerRow: {
    backgroundColor: '#4D858D33',
  },
  cell: {
    borderWidth: 0.5,
    borderColor: '#999',
    padding: 8,
    fontSize: 12,
    color: '#000',
  },
  headerCell: {
    color: '#fff',
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#eee',
    borderRadius: 4,
    paddingHorizontal: 6,
    height: 36,
  },
  buttonContainer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonContainer_1: {width: '48%', height: 40},
  BSECcontainer: {
    //  padding: 16,
  },
  checkbox: {
    width: scale(24),
    height: scale(24),
    borderWidth: 2,
    borderColor: COLORS.black || '#000',
    marginRight: 10,
    marginTop: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: COLORS.primary || '#4CAF50',
  },
  innerCheck: {
    width: 10,
    height: 10,
    backgroundColor: '#fff',
  },
  text: {
    ...FONTS.txtStyleFuturaMedium(14, COLORS.black_1),
    flexShrink: 1,
  },
  itemContainerRow: {
    // paddingHorizontal: moderateScale(15),

    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingVertical: moderateScale(10),
  },
  checkboxIcon: {
    paddingRight: 20,
  },
    loader:{
              position: 'absolute',
              zIndex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              height: '100%',
              width: '100%',
              backgroundColor: 'rgba(0,0,0,.1)',
            }
});
