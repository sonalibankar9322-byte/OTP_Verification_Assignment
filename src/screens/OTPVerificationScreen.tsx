import { KeyboardAvoidingView, Text, StyleSheet, Platform, View } from 'react-native'
import React, { useEffect, useRef } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import AppTheme from '../configs/AppTheme';
import { OtpInputHandle, OtpVerificationScreenProps } from '../types/OTP_Verification_types';
import { OtpInput } from '../components/OtpInput';
import { OTP_LENGTH, RESEND_COOLDOWN_SECONDS } from '../configs/OtpConstant';
import { useOtpVerification } from '../hooks/useOtpVerification';
import { PrimaryButton } from '../components/ButtonComponent/PrimaryButton';
import { ResendCode } from '../components/ButtonComponent/ResendCode';

const OTPVerificationScreen: React.FC<OtpVerificationScreenProps> = ({
    destination,
    service,
    onVerified,
    length = OTP_LENGTH,
    resendCooldownSeconds = RESEND_COOLDOWN_SECONDS,
    title = 'OTP Verification',
}) => {
    const inputRef = useRef<OtpInputHandle>(null);

    const { code, error, secondsLeft, canSubmit, isVerifying, isBusy, updateCode, verify, resend } =
        useOtpVerification({ service, length, resendCooldownSeconds, onVerified });

    useEffect(() => {
        if (!isBusy && code === '') inputRef.current?.focus();
    }, [isBusy, code]);


    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.container}
            >
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.body}>Enter the verification code we just sent you on</Text>
                <Text style={styles.destination}>{destination}</Text>
                <View style={styles.inputWrapper}>
                    <OtpInput
                        ref={inputRef}
                        value={code}
                        onChange={updateCode}
                        length={length}
                        hasError={error !== null}
                        disabled={isBusy}
                        autoFocus
                    />
                    {error !== null && (
                        <Text style={styles.error}>{error}</Text>
                    )}
                </View>

                <PrimaryButton title="Verify" onPress={verify} disabled={!canSubmit} loading={isVerifying} />

                <View style={styles.resend}>
                    <ResendCode secondsLeft={secondsLeft} onResend={resend} disabled={isBusy} />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default OTPVerificationScreen

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: AppTheme.colors.background,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
    },
    content: {
        width: '100%',
        paddingHorizontal: AppTheme.deviceScale * 24,
    },
    title: {
        fontSize: AppTheme.fontSizes.extraLarge,
        fontFamily: AppTheme.fontFamilies.bold,
        color: AppTheme.colors.textPrimary,
        textAlign: 'center',
        marginBottom: AppTheme.deviceScale * 16,
    },
    body: {
        fontSize: AppTheme.fontSizes.medium,
        fontFamily: AppTheme.fontFamilies.regular,
        color: AppTheme.colors.textSecondary,
        lineHeight: AppTheme.deviceScale * 21,
    },
    destination: {
        fontSize: AppTheme.fontSizes.large,
        fontFamily: AppTheme.fontFamilies.semiBold,
        color: AppTheme.colors.textPrimary,
        marginTop: AppTheme.deviceScale * 8,
    },
    inputWrapper: {
        marginTop: AppTheme.deviceScale * 24,
        marginBottom: AppTheme.deviceScale * 24,
    },
    error: {
        fontSize: AppTheme.fontSizes.small,
        fontFamily: AppTheme.fontFamilies.regular,
        color: AppTheme.colors.error,
        marginTop: AppTheme.deviceScale * 8,
    },
    resend: {
        marginTop: AppTheme.deviceScale * 24,
    },
})