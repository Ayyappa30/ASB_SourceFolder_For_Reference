import { StyleSheet } from "react-native";
import { COLORS, FONTS } from "../../../../../../themes";

export const styles = StyleSheet.create({
    emptyEventContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        // borderWidth: 1,
        // borderColor: '#ccc',
        margin: 20,
        borderRadius: 10,
    },
    emptyEventText: {
        ...FONTS.txtStyleFuturaSemiBold(21, COLORS.black),
        textAlign: 'center',
        marginTop: 10,
    },
    emptyEventmessage: {
        ...FONTS.txtStyleFuturaRegular(13, COLORS.gray_1),
        marginTop: 5,
        textAlign: 'center',
    }

})