import { StyleSheet } from "react-native";
import { COLORS, FONTS } from "../../../../../../themes";

export const styles = StyleSheet.create({
    centeredText: {
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    percentageText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    shadowContainer: {
        elevation: 10,
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    profileStatusContainer: {
        height: 84,
        backgroundColor: COLORS.white,
        marginHorizontal: 20,
        borderRadius: 10,
        marginTop: 20,
        flexDirection: "row",
        alignItems: "center",
        padding: 20,
    },
    profileStatusTextContainer: {
        marginLeft: 20,
    },
    profileText: {
        ...FONTS.txtStyleFuturaRegular(16, COLORS.gray_1),
    },
    profilePercentage: {
        ...FONTS.txtStyleFuturaRegular(14, COLORS.red_12),
        marginTop: 10,
    },
});