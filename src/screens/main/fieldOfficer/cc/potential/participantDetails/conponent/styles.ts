
import { StyleSheet } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../../themes';

export const styles = StyleSheet.create({
    infoContainer_1: {
        // flex: 1,
        flexDirection: 'row',
    },
    infoContainer_2: { flex: 0.5 },
    infoContainer_3: { gap: scale(5) },
    labelStyle: FONTS.txtStyleFuturaMedium(12, COLORS.gray_8),
    valueStyle: FONTS.txtStyleFuturaSemiBold(12, COLORS.black_3),
    space: { marginBottom: moderateScale(30) },
    letterStyle: {
        borderRadius: 25,
        backgroundColor: COLORS.red_11,
        alignItems: 'center',
        justifyContent: 'center',
    },
    letterTxt: FONTS.txtStyleFuturaMedium(15, COLORS.black),
    farmerStatusContainer: {
        paddingHorizontal: moderateScale(7),
        paddingVertical: moderateScale(3),
        marginLeft: moderateScale(10),
    },
    farmerStatus: {
        ...FONTS.txtStyleFuturaRegular(8, COLORS.black_3),
    }
})