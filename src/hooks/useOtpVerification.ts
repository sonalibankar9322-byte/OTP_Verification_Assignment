import { useCallback, useState } from 'react';
import { useCountdown } from './useCountdown';
import { FALLBACK_ERROR } from '../configs/AppConstant';
import { Options, Status } from '../types/OTP_Verification_types';

const toMessage = (error: unknown) => (error instanceof Error ? error.message : FALLBACK_ERROR);

export function useOtpVerification({ service, length, resendCooldownSeconds, onVerified }: Options) {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const { secondsLeft, restart } = useCountdown(resendCooldownSeconds);

  const isBusy = status !== 'idle';
  const canSubmit = code.length === length && !isBusy;

  const updateCode = useCallback((next: string) => {
    setCode(next);
    setError(null);
  }, []);

  const verify = useCallback(async () => {
    if (!canSubmit) return;

    setStatus('verifying');
    setError(null);

    try {
      await service.verify(code);
      onVerified();
    } catch (e) {
      setError(toMessage(e));
      setCode('');
    } finally {
      setStatus('idle');
    }
  }, [canSubmit, code, onVerified, service]);

  const resend = useCallback(async () => {
    if (secondsLeft > 0 || isBusy) return;

    setStatus('resending');
    setError(null);

    try {
      await service.resend();
      setCode('');
      restart();
    } catch (e) {
      setError(toMessage(e));
    } finally {
      setStatus('idle');
    }
  }, [isBusy, restart, secondsLeft, service]);

  return {
    code,
    error,
    secondsLeft,
    canSubmit,
    isVerifying: status === 'verifying',
    isBusy,
    updateCode,
    verify,
    resend,
  };
}
