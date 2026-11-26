import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { OtpInputHandle, OtpInputProps } from "../types/OTP_Verification_types";
import { sanitizeOtp } from "./sanitizeOtp";
import AppTheme from "../configs/AppTheme";
import { BOX_SIZE } from "../configs/AppConstant";

export const OtpInput = forwardRef<OtpInputHandle, OtpInputProps>(function OtpInput(
    { value, onChange, length = 4, hasError = false, disabled = false, autoFocus = false },
    ref,
) {
    const inputRef = useRef<TextInput>(null);
    const [isFocused, setIsFocused] = useState(false);

    useImperativeHandle(ref, () => ({
        focus: () => inputRef.current?.focus(),
    }));

    const activeIndex = Math.min(value.length, length - 1);

    return (
        <TouchableOpacity
            onPress={() => inputRef.current?.focus()}
            disabled={disabled}
            accessible={false}
            style={styles.row}
        >
            {Array.from({ length }, (_, index) => {
                const isActive = isFocused && index === activeIndex && !disabled;

                return (
                    <View
                        key={index}
                        style={[
                            styles.box,
                            isActive && styles.boxActive,
                            hasError && styles.boxError,
                            disabled && styles.boxDisabled,
                        ]}
                    >
                        <Text style={styles.digit}>{value[index] ?? ''}</Text>
                    </View>
                );
            })}

            <TextInput
                ref={inputRef}
                value={value}
                onChangeText={(text) => onChange(sanitizeOtp(text, length))}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                editable={!disabled}
                autoFocus={autoFocus}
                maxLength={length}
                keyboardType="number-pad"
                textContentType="oneTimeCode"
                style={styles.hiddenInput}
            />
        </TouchableOpacity>
    );
});

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    box: {
        width: BOX_SIZE,
        height: BOX_SIZE,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: AppTheme.colors.border,
        borderRadius: AppTheme.deviceScale * 8,
        backgroundColor: AppTheme.colors.background,
    },
    boxActive: {
        borderColor: AppTheme.colors.borderActive,
        borderWidth: 2,
    },
    boxError: {
        borderColor: AppTheme.colors.error,
    },
    boxDisabled: {
        opacity: 0.5,
    },
    digit: {
        fontSize: AppTheme.fontSizes.large,
        fontFamily: AppTheme.fontFamilies.semiBold,
        color: AppTheme.colors.textPrimary,
    },
    hiddenInput: {
        ...StyleSheet.absoluteFill,
        opacity: 0,
    },
});