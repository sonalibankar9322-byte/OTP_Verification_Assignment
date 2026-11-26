import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ResendCodeProps } from '../../types/OTP_Verification_types';
import AppTheme from '../../configs/AppTheme';
import { formatTime } from '../../utils/Utils';


export const ResendCode: React.FC<ResendCodeProps> = ({
    secondsLeft,
    onResend,
    disabled = false,
}) => {
    const isWaiting = secondsLeft > 0;

    return (
        <View style={styles.row}>
            <Text style={styles.text}>Didn't receive the code? </Text>

            {isWaiting ? (
                <Text style={[styles.text, styles.timer]}>
                    Resend in {formatTime(secondsLeft)}
                </Text>
            ) : (
                <TouchableOpacity
                    onPress={onResend}
                    disabled={disabled}
                    hitSlop={8}
                >
                    <Text style={[styles.text, styles.action, disabled && styles.actionDisabled]}>Resend</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontSize: AppTheme.fontSizes.small,
        fontFamily: AppTheme.fontFamilies.regular,
        color: AppTheme.colors.textSecondary,
    },
    timer: {
        fontVariant: ['tabular-nums'],
        color: AppTheme.colors.textPrimary,
    },
    action: {
        color: AppTheme.colors.textPrimary,
        fontFamily: AppTheme.fontFamilies.bold,
        textDecorationLine: 'underline',
    },
    actionDisabled: {
        opacity: 0.5,
    },
});
