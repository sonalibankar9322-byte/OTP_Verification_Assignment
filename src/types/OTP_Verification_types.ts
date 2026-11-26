export interface OtpService {
  verify(code: string): Promise<void>;
  resend(): Promise<void>;
}

export type OtpVerificationScreenProps = {
  destination: string;
  service: OtpService;
  onVerified: () => void;
  length?: number;
  resendCooldownSeconds?: number;
  title?: string;
};

export type OtpInputHandle = {
  focus: () => void;
};

export type OtpInputProps = {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  hasError?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
};

export type Countdown = {
  secondsLeft: number;
  isRunning: boolean;
  restart: () => void;
};

export type Options = {
  service: OtpService;
  length: number;
  resendCooldownSeconds: number;
  onVerified: () => void;
};

export type Status = 'idle' | 'verifying' | 'resending';

export interface OtpService {
  verify(code: string): Promise<void>;
  resend(): Promise<void>;
}

export type PrimaryButtonProps = {
    title: string;
    onPress: () => void;
    disabled?: boolean;
    loading?: boolean;
};

export type ResendCodeProps = {
    secondsLeft: number;
    onResend: () => void;
    disabled?: boolean;
};