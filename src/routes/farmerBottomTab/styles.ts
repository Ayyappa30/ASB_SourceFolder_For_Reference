// core
import { StyleSheet } from 'react-native';
import {
    moderateVerticalScale
} from 'react-native-size-matters';

// styles and themes
import { COLORS } from '../../themes';

export const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.white,
        height: moderateVerticalScale(90),
        width: '100%',
        paddingTop: 10
    },
    container_1: {
        paddingTop: 5
    },
    indicatorLine: {

    },
});
