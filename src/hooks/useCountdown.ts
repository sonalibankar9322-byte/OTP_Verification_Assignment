import { useCallback, useEffect, useState } from 'react';
import { Countdown } from '../types/OTP_Verification_types';
import { TICK_MS } from '../configs/AppConstant';

export function useCountdown(durationSeconds: number): Countdown {
  const [endsAt, setEndsAt] = useState(() => Date.now() + durationSeconds * 1000);
  const [secondsLeft, setSecondsLeft] = useState(durationSeconds);

  useEffect(() => {
    const update = () => {
      const left = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setSecondsLeft(left);
      return left;
    };

    if (update() === 0) return;

    const id = setInterval(() => {
      if (update() === 0) clearInterval(id);
    }, TICK_MS);

    return () => clearInterval(id);
  }, [endsAt]);

  const restart = useCallback(() => {
    setEndsAt(Date.now() + durationSeconds * 1000);
  }, [durationSeconds]);

  return { secondsLeft, isRunning: secondsLeft > 0, restart };
}
