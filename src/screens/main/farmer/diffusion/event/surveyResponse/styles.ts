import { Dimensions, StyleSheet } from "react-native";
import { COLORS } from "../../../../../../themes";


export const styles = StyleSheet.create({
    container: {
        paddingTop: 30
    },
    flatListItemContainer: {
        marginLeft: 20
    },
    underline: {
        width: '100%',
        height: 2,
        backgroundColor: COLORS.primary,
        marginTop: 10,
    },
    flatlistContainer: {
        paddingRight: 25
    },
    pdf: {
        width: Dimensions.get('window').width - 40,
        height: Dimensions.get('window').height * 0.65,
        marginVertical: 20,
    },
    bottomContainer: {
        alignItems: "center",
        paddingHorizontal: 20
    }
})