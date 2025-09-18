import { StyleSheet } from "react-native";
import { COLORS } from "../../../../../../themes";


export const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginTop: 50
    },
    container_1: {
        width: '80%',
    },
    welcomeText: {
        marginTop: 5,
        lineHeight: 20
    },
    bodyContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        borderWidth: 1,
        borderColor: COLORS.primary,
        margin: 20,
        borderRadius: 10,
        backgroundColor: COLORS.orange_12,
        width: '90%',
    },
    emptyDataContainer: {
        width: '90%',
        height: 200,
        margin: 10,
        borderRadius: 10,
        backgroundColor: COLORS.white,
        elevation: 10,
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    bodyContainer_1: {
        alignItems: 'center',
        backgroundColor: COLORS.white,
    }

})