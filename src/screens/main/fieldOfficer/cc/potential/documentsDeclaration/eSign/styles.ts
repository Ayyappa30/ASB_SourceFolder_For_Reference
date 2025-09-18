import { StyleSheet } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { screenWidth } from "../../../../../../../utility/common";
import { COLORS, FONTS } from "../../../../../../../themes";

export const styles = StyleSheet.create({
    posterContainer_1: {
        height: scale(450),
        width: screenWidth - moderateScale(32),
        marginVertical: moderateScale(10),
    },
    container: {
        padding: moderateScale(16),
    },
    checkboxStyle: { marginRight: moderateScale(8), marginTop: 3 },
    checkBox: {
        flexDirection: "row",
        paddingBottom: moderateScale(100),
        marginTop: moderateScale(10)
    },
    buttonContainer: {
        position: "absolute",
        bottom: 0,
        width: screenWidth - moderateScale(32),
        alignSelf: "center"
    },
    checkBoxText: {
        ...FONTS.txtStyleFuturaRegular(12, COLORS.black),
        width: "90%"
    }
})