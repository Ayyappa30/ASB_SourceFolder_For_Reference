import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../../themes';

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
  },
  heading: {
    ...FONTS?.txtStyleFuturaSemiBold(16,COLORS?.black_1),
    marginBottom: 4,
  },
  subheading: {
    ...FONTS?.txtStyleFuturaMedium(14,COLORS?.grey_41),
    marginTop:10,
    marginBottom: 20,
  },
  paragraph: {
    ...FONTS?.txtStyleFuturaMedium(14,COLORS?.gray_22),
   
    lineHeight: 20,
    textAlign: 'justify',
    marginBottom: 12,
  },
  label: {
    fontWeight: '500',
    fontSize: 14,
    marginTop: 10,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
  },
  buttonContainer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonContainer_1: {width: '48%', height: 40},
  inputFieldContainer1: {
    paddingVertical: moderateScale(20),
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
