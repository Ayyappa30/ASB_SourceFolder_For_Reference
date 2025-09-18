import { StyleSheet } from "react-native";
import { COLORS, FONTS } from "../../../../../../themes";
import { moderateScale, moderateVerticalScale, scale } from "react-native-size-matters";
import { screenHeight } from "../../../../../../utility/common";


export const styles = StyleSheet.create({
    eventDetailsContainer: {
        paddingHorizontal: 30,
        marginBottom: 280,
    },
    line: {
        width: '100%',
        height: 1,
        backgroundColor: '#E0E0E0',
        marginVertical: 20,
    },
    title: {
        ...FONTS.txtStyleFuturaSemiBold(26, COLORS.black_1),
        marginTop: 30,
    },
    description: {
        ...FONTS.txtStyleFuturaRegular(12, COLORS.gray_29),
        marginTop: 10,
        lineHeight: 15,
    },
    createdStyle: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    createdText: {
        ...FONTS.txtStyleFuturaRegular(14, COLORS.gray_1),
        marginLeft: 10,
        // marginTop: 5
    },
    seperator2: {
        width: scale(1),
        height: scale(13),
        backgroundColor: COLORS.white,
        borderRadius: scale(1),
        marginHorizontal: moderateScale(5),
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        // gap: scale(4),
        marginTop: 10,
    },
    eventDetails: {
        ...FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
        marginTop: 10,
    },
    eventDetailsSubText: {
        ...FONTS.txtStyleFuturaRegular(14, COLORS.gray_1),
        marginLeft: 10,
    },
    link: {
        ...FONTS.txtStyleFuturaRegular(12, COLORS.blue_14),
        textDecorationLine: "underline"
    },
    searchButton: {
        height: 40
    },
    registerButton: {
        marginTop: 20,
    },
    statusContainer: {
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 15,
        alignSelf: 'flex-start',
        position: 'absolute',
        top: 20,
        left: 20,
    },
    attachement: {
        flexDirection: 'row',
        marginTop: 10
    },
    url: {
        ...FONTS.txtStyleFuturaSemiBold(14, COLORS.black),
        marginLeft: 5,
    },
    dateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    disabledViewSurveyButton: {
        borderColor: COLORS.gray_1,
    },
    disabledText: {
        color: COLORS.gray_1,
    },
    eventStatus: {
        ...FONTS.txtStyleFuturaSemiBold(12, COLORS.blue_11),
        paddingVertical: 5,
        paddingHorizontal: 10,
        backgroundColor: COLORS.white,
        marginTop: -20,
        alignSelf: "flex-end",
        marginRight: 20,
        borderRadius: 3,
        bottom: 4
    },
    buttonView: {
        position: "absolute",
        width: "100%",
        bottom: 0,
        paddingBottom: screenHeight * 0.09,
        paddingHorizontal: 20,
        backgroundColor: COLORS.white
    },
    imageArea: {
        height: 12,
        width: 12,
        alignItems: "center",
    },
    registeredView: {
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        backgroundColor: COLORS.white
    },
    titleStyle: {
        ...FONTS.txtStyleFuturaSemiBold(22, COLORS.white)
    },
    filterHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: moderateScale(15),
    },
    headerHR: {
        height: moderateVerticalScale(1),
        width: '100%',
        backgroundColor: COLORS.gray_12,
    },
    posterContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // margin: moderateScale(15),
        marginVertical: moderateScale(15)
    },
    header: {
        ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black_1),
        width: '80%',
        textAlign: 'center'
    },
    posterContainer_1: {
        height: scale(200),
        width: scale(230),
        marginVertical: moderateScale(10),
    },
    paginationContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: moderateScale(10),
    },
    dot: {
        width: scale(6),
        height: scale(6),
        borderRadius: scale(20),
        marginHorizontal: moderateScale(4),
    },
    activeDot: {
        backgroundColor: COLORS.primary,
        width: scale(8),
        height: scale(8),
        borderRadius: scale(20),
    },
    inactiveDot: {
        backgroundColor: COLORS.gray_3,
    },

})