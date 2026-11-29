'use client';

/** Open Cashfree's hosted checkout for a payment session created on the server. */
export async function openCashfreeCheckout(paymentSessionId: string): Promise<string | null> {
  const { load } = await import('@cashfreepayments/cashfree-js');
  const mode = process.env.NEXT_PUBLIC_CASHFREE_MODE === 'production' ? 'production' : 'sandbox';
  const cashfree = await load({ mode });
  if (!cashfree) return 'Could not load the payment page. Please check your connection and try again.';
  const result = await cashfree.checkout({ paymentSessionId, redirectTarget: '_self' });
  return result?.error?.message ?? null;
}
