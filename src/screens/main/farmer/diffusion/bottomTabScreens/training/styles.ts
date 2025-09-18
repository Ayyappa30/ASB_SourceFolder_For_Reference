import { StyleSheet } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { COLORS, FONTS } from "../../../../../../themes";


export const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: scale(20),
        marginTop: 50,
    },
    headerText: {
        marginTop: moderateScale(5),
        ...FONTS.txtStyleFuturaSemiBold(18, COLORS.black)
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
        padding: scale(20),
        borderWidth: 1,
        borderColor: COLORS.primary,
        margin: scale(20),
        borderRadius: 10,
        backgroundColor: COLORS.orange_12,
        width: '90%',
    },
    emptyDataContainer: {
        width: '90%',
        height: moderateScale(200),
        margin: scale(10),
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
    },
    cardContainer: {
        height: moderateScale(76),
        borderRadius: scale(10),
        borderWidth: scale(1),
        borderColor: COLORS.orange_5,
        flexDirection: 'row',
        marginBottom: moderateScale(15),
    },
    imgContainer: {
        width: scale(99),
    },
    imageStyle: {
        width: '100%',
        height: '100%',
        borderTopLeftRadius: scale(10),
        borderBottomLeftRadius: scale(10),
    },
    //   imgContainer_1: {
    //     width: scale(99),
    //     backgroundColor: COLORS.primary,
    //     margin: moderateScale(5),
    //     marginRight: moderateScale(0),
    //     borderRadius: scale(10),
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //   },
    detailsContainer: {
        flex: 1,
        marginHorizontal: moderateScale(10),
    },
    title: { ...FONTS.txtStyleFuturaSemiBold(15, COLORS.black_3), marginVertical: moderateScale(8) },
    detailsContainer_1: { flexDirection: 'row', justifyContent: 'space-between' },
    space: { gap: scale(6) },
    labelStyle: FONTS.txtStyleFuturaRegular(12, COLORS.gray_7),
    contentContainer: { paddingHorizontal: moderateScale(20) },
    titleStyle:{
        ...FONTS.txtStyleFuturaSemiBold(22,COLORS.white)
    }
})