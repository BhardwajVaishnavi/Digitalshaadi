declare module '@cashfreepayments/cashfree-js' {
  export type CashfreeCheckoutResult = { error?: { message?: string }; redirect?: boolean; paymentDetails?: unknown };
  export type Cashfree = {
    checkout(options: { paymentSessionId: string; redirectTarget?: '_self' | '_blank' | '_modal' | '_top' }): Promise<CashfreeCheckoutResult>;
  };
  export function load(options: { mode: 'sandbox' | 'production' }): Promise<Cashfree | null>;
}
