import { ActivityIndicator, TouchableOpacity, StyleSheet, Text } from 'react-native';
import AppTheme from '../../configs/AppTheme';
import { PrimaryButtonProps } from '../../types/OTP_Verification_types';

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
    title,
    onPress,
    disabled = false,
    loading = false,
}) => {
    const isInactive = disabled || loading;

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={isInactive}
            activeOpacity={0.85}
            style={[
                styles.button,
                isInactive && !loading
                    ? styles.buttonDisabled
                    : styles.buttonEnabled,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={AppTheme.colors.buttonLabel} />
            ) : (
                <Text style={styles.label}>{title}</Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: AppTheme.deviceScale * 8,
    },
    buttonEnabled: {
        backgroundColor: AppTheme.colors.buttonEnabled,
    },
    buttonDisabled: {
        backgroundColor: AppTheme.colors.buttonDisabled,
    },
    buttonPressed: {
        opacity: 0.85,
    },
    label: {
        fontSize: AppTheme.fontSizes.large,
        fontFamily: AppTheme.fontFamilies.semiBold,
        color: AppTheme.colors.buttonLabel,
    },
});
