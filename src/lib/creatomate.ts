import { env } from './env';

/**
 * Optional automatic video rendering through Creatomate.
 * Used only when CREATOMATE_API_KEY is set and the chosen template has a creatomateTemplateId;
 * otherwise video orders wait in the manual queue on /admin.
 */
export function creatomateEnabled(): boolean {
  return Boolean(env.creatomateKey() && env.creatomateWebhookSecret());
}

export async function startVideoRender(input: {
  templateId: string;
  variables: Record<string, string>;
  orderId: string;
}): Promise<void> {
  const res = await fetch('https://api.creatomate.com/v1/renders', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${env.creatomateKey()}` },
    body: JSON.stringify({
      template_id: input.templateId,
      modifications: input.variables,
      metadata: input.orderId,
      webhook_url: `${env.appUrl()}/api/webhooks/creatomate?secret=${encodeURIComponent(env.creatomateWebhookSecret()!)}`,
    }),
  });
  if (!res.ok) throw new Error(`Creatomate render request failed (${res.status}): ${await res.text()}`);
}
