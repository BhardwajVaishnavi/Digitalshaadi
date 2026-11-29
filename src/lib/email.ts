import { env } from './env';

/**
 * Transactional email through Resend. Used for login codes and the "your invitations are
 * ready" message. Never throws: callers decide what a failed send means for them.
 * @returns true when the provider accepted the message.
 */
export async function sendEmail(message: { to: string; subject: string; text: string }): Promise<boolean> {
  const key = env.resendKey();
  if (!key) {
    // Local development without an email account: show the message in the server log.
    // Never in production, where it would put login codes in the logs.
    if (process.env.NODE_ENV !== 'production') console.log(`[email → ${message.to}] ${message.subject}\n${message.text}`);
    else console.error('[email] RESEND_API_KEY is not set; email was not sent');
    return process.env.NODE_ENV !== 'production';
  }
  try {
    const res = await fetch(`${env.emailApiBase()}/emails`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
      body: JSON.stringify({ from: env.emailFrom(), to: [message.to], subject: message.subject, text: message.text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error('[email] provider rejected message', res.status, (await res.text()).slice(0, 300));
    return res.ok;
  } catch (err) {
    console.error('[email] send failed', err);
    return false;
  }
}

export function loginCodeEmail(code: string, minutes: number) {
  return {
    subject: `${code} is your Digital Shaadi Cards login code`,
    text: [
      `Your login code is ${code}`,
      '',
      `Enter it on the login page to see your invitations. It works once and expires in ${minutes} minutes.`,
      '',
      'If you did not ask for this code, you can ignore this email.',
    ].join('\n'),
  };
}

export function orderReadyEmail(input: { couple: string; orderLink: string; accountLink: string; days: number; hasVideo: boolean }) {
  return {
    subject: `Your invitations for ${input.couple} are ready`,
    text: [
      `Thank you! Your payment is received and your invitations for ${input.couple} are being prepared.`,
      '',
      'Download them here (private link, keep it safe):',
      input.orderLink,
      '',
      input.hasVideo ? 'Images and the PDF are ready within a few minutes; your video follows on the same page.' : 'Your files are ready within a few minutes.',
      '',
      `You can also log in any time with this email address to see everything you have made: ${input.accountLink}`,
      `Your files and earlier versions are kept for ${input.days} days.`,
      '',
      'Need a correction? You can edit your details yourself from the order page.',
    ].join('\n'),
  };
}
