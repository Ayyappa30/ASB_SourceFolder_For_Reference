import { StyleSheet } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { COLORS, FONTS } from "../../../../../../themes";
import { screenHeight, screenWidth } from "../../../../../../utility/common";


const CIRCLE_SIZE = 24
export const styles = StyleSheet.create({
    container: {
        // height: 100,
        marginBottom: moderateScale(80),
        paddingHorizontal: scale(20),
    },
    scrollContainer: {
        marginTop: moderateScale(20)
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: "center",
        marginVertical: 15
    },
    label: {
        width: 60,
        textAlign: 'center',
        ...FONTS.txtStyleFuturaSemiBold(12, COLORS.gray_1)
    },
    scale: {
        flexDirection: 'row',
        width: screenWidth * 0.55,
        marginHorizontal: "2%"
    },
    circle: {
        width: CIRCLE_SIZE,
        height: CIRCLE_SIZE,
        borderRadius: CIRCLE_SIZE / 2,
        borderWidth: 2,
        borderColor: '#ddd',
    },
    selectedCircle: {
        borderColor: '#a3283f',
        borderWidth: 5
    },
    innerCircle: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#a3283f',
    },
    line: {
        height: 2,
        backgroundColor: COLORS.gray_1,
        width: "90%",
        top: 10,
    },
    labelStyle: {
        marginTop: moderateScale(10),
        ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
        lineHeight: 20
    },
    required: { color: COLORS.primary },
    radioBtnContainer: { gap: moderateScale(0) },
    radioView: {
        marginTop: 10
    },
    daysContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: moderateScale(5),

    },
    daysText: {
        flexShrink: 1,
        //   marginHorizontal:15,
        ...FONTS.txtStyleFuturaMedium(14, COLORS.gray_1)
    },
    daysMainContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '90%',
        marginVertical: moderateScale(10),

    },
    educationView: {
        flexWrap: "wrap"
    },
    topSpace: {
        marginTop: moderateScale(20)
    },
    bottomSpace: {
        height: 50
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
    btnStyle: {
        position: "absolute",
        top: screenHeight * 0.77,
        marginHorizontal: 20
    },
    noDataText: {
        alignSelf: "center",
        ...FONTS.txtStyleFuturaRegular(14, COLORS.gray_1),
        marginTop: 100
    },
    loadingContainer: {
        position: "absolute",
        alignItems: 'center',
        justifyContent: 'center',
        width: "100%",
        height: "100%",
    },
    trainingPopup: {
        ...FONTS.txtStyleFuturaSemiBold(15, COLORS.gray_1),
        lineHeight: 20,
        textAlign: "center",
        marginBottom: 15,
        marginTop: 5
    },
    trainingButton: {
        height: 40,
        marginTop: moderateScale(20),
        width: 160,
        alignSelf: "center"
    }

})