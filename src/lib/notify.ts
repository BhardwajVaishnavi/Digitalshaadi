import { env } from './env';

/**
 * Alert the team (Slack-compatible incoming webhook). Never throws: a failed alert
 * must not break a payment or a lead capture. Always logs, so alerts show in server logs too.
 */
export async function notifyTeam(title: string, lines: string[] = []): Promise<void> {
  const text = [`*${title}*`, ...lines].join('\n');
  console.log(`[notify] ${text.replace(/\n/g, ' | ')}`);
  const url = env.notifyWebhookUrl();
  if (!url) return;
  try {
    await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text }) });
  } catch (err) {
    console.error('[notify] webhook failed', err);
  }
}
