// core
import { StyleSheet } from 'react-native';


// themes
import { COLORS, FONTS } from '../../../../../../themes';

export const styles = StyleSheet.create({

    stepContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        marginBottom: 20,
    },
    stepWrapper: { alignItems: 'center', position: 'relative' },
    circle: {
        width: 16,
        height: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.gray_14,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2
    },
    inActiveLabel: {
        textAlign: 'center',
        marginTop: 5,
        // maxWidth: '50%',
        ...FONTS.txtStyleFuturaRegular(10, COLORS.gray_13),
    },
    activeLabel: {
        textAlign: 'center',
        marginTop: 5,
        // maxWidth: '50%',
        ...FONTS.txtStyleFuturaRegular(10, COLORS.primary),
    },
    line: {
        width: 90,
        height: 1,
        backgroundColor: COLORS.gray_14,
        position: 'absolute',
        top: 7,
        left: 25,
        zIndex: 1,
    },
    completedCircle: {
        borderColor: COLORS.primary,
        borderWidth: 1,
        backgroundColor: COLORS.primary,
    },
    currentCircle: {
        borderColor: COLORS.primary,
        borderWidth: 1,
        backgroundColor: COLORS.primary,
    },
});
