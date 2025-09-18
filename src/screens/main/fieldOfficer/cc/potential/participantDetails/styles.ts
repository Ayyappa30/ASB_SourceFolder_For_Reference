import { StyleSheet } from 'react-native';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';

// styles and themes
import { COLORS, FONTS } from '../../../../../../themes';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        margin: moderateScale(16),
        gap: verticalScale(16),
    },
    farmerImage: {
        width: scale(44),
        height: scale(44),
        borderRadius: scale(50),
    },
    farmerDetailsContainer: {
        gap: scale(5),
        marginLeft: moderateScale(10),
        width: "68%",
    },
    farmerName: {
        ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
        width: '100%',
    },
    farmerId: FONTS.txtStyleFuturaRegular(14, COLORS.gray_6),
    letterStyle: {
        borderRadius: 25,
        backgroundColor: COLORS.red_11,
        alignItems: 'center',
        justifyContent: 'center',
    },
    letterTxt: FONTS.txtStyleFuturaMedium(15, COLORS.black),

    listItemContainer: {
        flexDirection: 'row',
        marginTop: moderateScale(15),
        paddingHorizontal: moderateScale(15),
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.primary,
        padding: moderateScale(15),
        borderRadius: moderateScale(10),
    },
    farmerDetails: {
        flexDirection: 'row',
        width: '68%',
        // alignItems: 'center',
        // gap: scale(10),
        // backgroundColor: "red"
    },
    farmerStatus: {
        ...FONTS.txtStyleFuturaRegular(12, COLORS.black_3),
    },
    farmerStatusContainer: {
        paddingHorizontal: moderateScale(10),
        paddingVertical: moderateScale(4),
        alignItems: "center",
        justifyContent: "center",
    },
    infoContainer: {
        borderRadius: scale(10),
        paddingVertical: moderateScale(16),
        paddingHorizontal: moderateScale(20),
        gap: scale(20),
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.36,
        shadowRadius: 6.68,

        elevation: 11,
        backgroundColor: COLORS.white,
    },
})