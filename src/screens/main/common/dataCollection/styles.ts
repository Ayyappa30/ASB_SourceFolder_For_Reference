

import { StyleSheet } from 'react-native';
import { moderateScale, moderateVerticalScale, scale, verticalScale } from 'react-native-size-matters';
import { COLORS, FONTS } from '../../../../themes';

// styles and themes

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: moderateScale(16),
        gap: verticalScale(16),
        // backgroundColor: COLORS.white,
    },
    appLogoContainer: { alignItems: 'center' },
    nameContainer: {
        // justifyContent: 'space-between',
        // flex: 1,
        // gap: scale(8),
        // borderRightWidth: 1, borderLeftWidth: 1,
        // borderColor: COLORS.gray_9,
    },
    header: {
        ...FONTS.txtStyleFuturaSemiBold(18, COLORS.primary),
        marginLeft: moderateScale(8),
        marginTop: moderateScale(8),
    },
    emptyListContainer: {
        alignItems: 'center',
        gap: scale(24),
        paddingVertical: moderateScale(30),
        // borderWidth: 1,
        // borderColor: COLORS.gray_9,
        // borderBottomRightRadius: 10,
        // borderBottomLeftRadius: 10
    },
    noFarmerText: FONTS.txtStyleFuturaSemiBold(18, COLORS.black_1),
    listHeader: {
        // borderWidth: 1,
        borderColor: COLORS.gray_9,
        paddingHorizontal: moderateScale(10),
    },
    listEmpty: {
        borderBottomRightRadius: 10,
        borderBottomLeftRadius: 10,

    },
    farmerImage: {
        width: scale(36),
        height: moderateVerticalScale(36),
        borderRadius: scale(50),
    },
    farmerDetailsContainer: {
        marginLeft: moderateScale(10),
        gap: scale(5),
    },
    farmerName: FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
    farmerId: FONTS.txtStyleFuturaRegular(12, COLORS.gray_1),
    letterStyle: {
        backgroundColor: COLORS.red_11,
        alignItems: 'center',
        justifyContent: 'center',
    },
    letterTxt: FONTS.txtStyleFuturaMedium(15, COLORS.black),
    space: { marginTop: moderateScale(15), width: '100%', height: 1, backgroundColor: COLORS.gray_9 },

    listItemContainer: {
        flexDirection: 'row',
        marginTop: moderateScale(15),
        paddingHorizontal: moderateScale(15),
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    farmerDetails: {
        flexDirection: 'row',
        alignItems: 'center',
        // gap: scale(10),
    },
    farmerStatus: {
        ...FONTS.txtStyleFuturaRegular(12, COLORS.black_3),
        // padding: moderateScale(5),
        borderRadius: moderateScale(15),
        paddingHorizontal: moderateScale(3),
    },
    farmerStatusContainer: {
        paddingHorizontal: moderateScale(10),
        paddingVertical: moderateScale(4),

        // backgroundColor: COLORS.gray_2,
    },
    borderRadious: {
        borderBottomRightRadius: moderateScale(10),
        borderBottomLeftRadius: moderateScale(10),
    },
    flatList: {
        borderColor: COLORS.gray_9,
        overflow: "hidden",
        borderWidth: 1,
        borderRadius: moderateScale(10),

    },
})