/** Verify on the server; a missing key or unavailable service is not verification. */
export async function verifyTurnstileToken(
  token: string,
  remoteip?: string
): Promise<{ success: boolean; errorCodes?: string[] }> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;
  if (!secretKey || !token) {
    return { success: false, errorCodes: ['missing-configuration-or-token'] };
  }
  if (
    process.env.NODE_ENV === 'production' &&
    secretKey === '1x0000000000000000000000000000000AA'
  ) {
    return { success: false, errorCodes: ['test-key-in-production'] };
  }
  try {
    const formData = new URLSearchParams({
      secret: secretKey,
      response: token,
    });
    if (remoteip) formData.append('remoteip', remoteip);
    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
        signal: AbortSignal.timeout(10000),
      }
    );
    if (!response.ok)
      return { success: false, errorCodes: ['verification-http-failed'] };
    const outcome = await response.json();
    return {
      success: outcome.success === true,
      errorCodes: outcome['error-codes'],
    };
  } catch {
    return { success: false, errorCodes: ['verification-fetch-failed'] };
  }
}
