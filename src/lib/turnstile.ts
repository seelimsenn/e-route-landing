/**
 * Cloudflare Turnstile Token Verification Utility
 */
export async function verifyTurnstileToken(
  token: string,
  remoteip?: string
): Promise<{ success: boolean; errorCodes?: string[] }> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;

  // Development bypass if using standard test secret or missing key in dev
  if (!secretKey || secretKey === '1x0000000000000000000000000000000AA') {
    if (token === 'XXXX.DUMMY.TOKEN.XXXX' || token.startsWith('1x') || !secretKey) {
      return { success: true };
    }
  }

  try {
    const formData = new URLSearchParams();
    formData.append('secret', secretKey || '1x0000000000000000000000000000000AA');
    formData.append('response', token);
    if (remoteip) {
      formData.append('remoteip', remoteip);
    }

    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString(),
      }
    );

    const outcome = await response.json();
    return {
      success: outcome.success === true,
      errorCodes: outcome['error-codes'],
    };
  } catch (error) {
    console.error('Turnstile verification failed to execute:', error);
    // In local non-production environment, allow pass-through if Cloudflare unreachable
    if (process.env.NODE_ENV !== 'production') {
      return { success: true };
    }
    return { success: false, errorCodes: ['verification-fetch-failed'] };
  }
}
