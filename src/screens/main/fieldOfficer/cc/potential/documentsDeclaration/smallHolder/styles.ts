import { StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../../themes';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: moderateScale(16),
  },
  title: {
    ...FONTS.txtStyleFuturaSemiBold(16,COLORS.black_1),
    marginBottom: scale(12),
  },
  section: {
    ...FONTS.txtStyleFuturaRegular(13,COLORS.black_1),
    marginBottom:scale(2)
  },
  bulletList: {
    paddingLeft: scale(16),
    marginBottom: scale(10),
  },
  bullet: {
    ...FONTS.txtStyleFuturaRegular(13,COLORS.black_1),
    marginBottom: scale(4),
  },
  subheading: {
     ...FONTS.txtStyleFuturaSemiBold(14,COLORS.black_1),
    marginTop: scale(10),
    marginBottom: scale(2),
  },
  paragraph: {
    ...FONTS.txtStyleFuturaRegular(13,COLORS.black_1),
    marginTop: scale(10),
    lineHeight: scale(18),
  },
  inputFieldContainer1:{
    paddingVertical:moderateScale(20),
  },
  inputFieldHeader1: {
    ...FONTS.txtStyleFuturaSemiBold(20,COLORS.black_1)
  },
   buttonContainer: {
    marginTop:20,
    flexDirection: 'row', 
    justifyContent: 'space-between',
  },
  buttonContainer_1:
  {width: '48%',
     height: 40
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
})