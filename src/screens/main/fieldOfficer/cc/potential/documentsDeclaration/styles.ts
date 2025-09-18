import { Dimensions, StyleSheet } from 'react-native';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../themes';

const screenHeight = Dimensions.get('window').height;

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        margin: moderateScale(16),
        marginTop: moderateScale(20),
        gap: verticalScale(16),
        // alignItems: "center"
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
        ...FONTS.txtStyleFuturaMedium(16, COLORS.black_4),
    },
    supportFormat: FONTS.txtStyleFuturaMedium(12, COLORS.gray_2),
    uploadButton: { marginTop: moderateScale(15) },
    Header: {
        ...FONTS.txtStyleFuturaSemiBold(18, COLORS.black_1),
        width: "100%"
    },
    declarationContainer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
    },
    eSignButton: {
        position: 'absolute',
        right: 0,
        bottom: moderateScale(13),
        width: 100,
    },
    headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#C70039',
  },
  subheading: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
  },
  pdfContainer: {
    height: screenHeight * 0.65,
    borderRadius: 8,
    overflow: 'hidden',
  },
  pdf: {
    flex: 1,
    width: '100%',
  },
  statusBackgroundColor:{
                    backgroundColor: COLORS.green_20,
                    alignSelf: 'flex-start',
                    paddingHorizontal: scale(10),
                    paddingVertical: scale(5),
                    borderRadius: 10,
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