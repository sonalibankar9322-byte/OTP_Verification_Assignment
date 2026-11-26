import { MOCK_LATENCY_MS, MOCK_REJECTED_CODE } from "../configs/OtpConstant";
import { OtpService } from "../types/OTP_Verification_types";

export class OtpError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'OtpError';
  }
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const mockOtpService: OtpService = {
  async verify(code) {
    console.log(`[OTP] verifying code: ${code}`);
    await wait(MOCK_LATENCY_MS);

    if (code === MOCK_REJECTED_CODE) {
      throw new OtpError('That code is incorrect. Please try again.');
    }
  },

  async resend() {
    console.log('[OTP] resend requested');
    await wait(MOCK_LATENCY_MS / 2);
  },
};
