import { moderateScale, scale } from 'react-native-size-matters';
// core
import { StyleSheet } from "react-native";

// themes
import { COLORS, FONTS } from "../../../../../../themes";
import { screenWidth } from '../../../../../../utility/common';

export const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: moderateScale(20),
    },
    header: {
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
    button: {
        // padding: moderateScale(20)
        marginHorizontal: moderateScale(20),
        width: screenWidth - moderateScale(40),
    },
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
        height: 40
    },
    loadingContainer: {
        position: "absolute",
        justifyContent: 'center',
        alignItems: 'center',
        height: "100%",
        width: "100%",
    }
})