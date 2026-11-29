import { businessDetails, canIssueTaxInvoices, GST_STATES, stateCodeFor, type BusinessDetails } from './business';
import { db, getProject, type OrderRow } from './db';
import { financialYear, invoiceNumber, splitInclusive, sumSplits, type TaxSplit } from './invoice-math';
import { BUMPS, PRINT_SAMPLE_KIT, TIERS, type BumpId, type TierId } from './pricing';

/**
 * One invoice per paid order, issued when payment is confirmed. Everything printed on it is
 * frozen at that moment (prices, seller and buyer details, tax), so later changes to prices or
 * business details never alter an invoice already issued.
 *
 * With a GSTIN and item codes configured it is a GST tax invoice; otherwise a payment receipt.
 */

export type InvoiceLine = { description: string; code?: string; amountPaise: number; tax: TaxSplit };

export type InvoiceData = {
  kind: 'TAX_INVOICE' | 'RECEIPT';
  seller: Pick<BusinessDetails, 'name' | 'address' | 'gstin' | 'stateCode' | 'stateName'>;
  buyer: { name: string; phone: string; email: string | null; address?: string };
  placeOfSupply?: { code: string; name: string };
  /** Same state as the seller: CGST + SGST. Otherwise IGST. */
  intraState: boolean;
  lines: InvoiceLine[];
  totals: TaxSplit & { amountPaise: number };
  order: { id: string; product: string; paidAt: string | null; paymentReference: string | null; cashfreeOrderId: string };
};

export type InvoiceRow = { id: string; order_id: string; number: string; financial_year: string; kind: InvoiceData['kind']; issued_at: string; data: InvoiceData };

function itemsFor(order: OrderRow): Array<{ description: string; amountPaise: number; print: boolean }> {
  if (order.product === 'PRINT_SAMPLE_KIT') return [{ description: PRINT_SAMPLE_KIT.label, amountPaise: order.amount_paise, print: true }];
  const tier = TIERS[order.product as TierId];
  const items = [
    { description: `${tier.label}: digital wedding invitations (images, PDF${tier.includesVideo ? ', video' : ''})`, amountPaise: tier.pricePaise, print: false },
    ...Array.from(new Set(order.bumps)).map((b) => ({ description: BUMPS[b as BumpId].label, amountPaise: BUMPS[b as BumpId].pricePaise, print: false })),
  ];
  // Prices may have changed since the order was placed: the invoice must show what was paid.
  const sum = items.reduce((s, i) => s + i.amountPaise, 0);
  return sum === order.amount_paise ? items : [{ description: `${tier.label}: digital wedding invitations`, amountPaise: order.amount_paise, print: false }];
}

/** Build what an invoice for this order says. Pure apart from its inputs. */
export function buildInvoiceData(order: OrderRow, buyer: InvoiceData['buyer'], business: BusinessDetails): InvoiceData {
  const taxInvoice = canIssueTaxInvoices(business);
  const items = itemsFor(order);
  const address = order.meta.address as { line1?: string; line2?: string; city?: string; state?: string; pincode?: string } | undefined;

  // Place of supply: the delivery state for printed goods; for digital services to a customer
  // whose address we do not hold, the seller's own state.
  const deliveryCode = order.product === 'PRINT_SAMPLE_KIT' ? stateCodeFor(address?.state) : undefined;
  const placeCode = deliveryCode ?? business.stateCode;
  const intraState = !placeCode || placeCode === business.stateCode;

  const lines: InvoiceLine[] = items.map((i) => ({
    description: i.description,
    code: taxInvoice ? (i.print ? business.hsnPrint : business.sacDigital) : undefined,
    amountPaise: i.amountPaise,
    tax: taxInvoice ? splitInclusive(i.amountPaise, intraState) : { taxablePaise: i.amountPaise, cgstPaise: 0, sgstPaise: 0, igstPaise: 0 },
  }));

  return {
    kind: taxInvoice ? 'TAX_INVOICE' : 'RECEIPT',
    seller: { name: business.name, address: business.address, gstin: taxInvoice ? business.gstin : undefined, stateCode: business.stateCode, stateName: business.stateName },
    buyer: {
      ...buyer,
      address: address ? [address.line1, address.line2, address.city, address.state, address.pincode].filter(Boolean).join(', ') : undefined,
    },
    placeOfSupply: taxInvoice && placeCode ? { code: placeCode, name: GST_STATES[placeCode] } : undefined,
    intraState,
    lines,
    totals: { ...sumSplits(lines.map((l) => l.tax)), amountPaise: order.amount_paise },
    order: { id: order.id, product: order.product, paidAt: order.paid_at, paymentReference: order.cf_payment_id, cashfreeOrderId: order.cashfree_order_id },
  };
}

export async function getInvoice(orderId: string): Promise<InvoiceRow | null> {
  const { data, error } = await db().from('invoices').select('*').eq('order_id', orderId).maybeSingle();
  if (error) throw new Error(`getInvoice: ${error.message}`);
  return (data as InvoiceRow | null) ?? null;
}

/**
 * The order's invoice, issuing it if it does not exist yet. Safe to call repeatedly and
 * concurrently: the unique order_id means only one is ever stored.
 * A number lost to a race is the only way a gap can appear, and the losing call reports it.
 */
export async function ensureInvoice(order: OrderRow): Promise<InvoiceRow | null> {
  if (order.status !== 'PAID') return null;
  const existing = await getInvoice(order.id);
  if (existing) return existing;

  const project = await getProject(order.project_id);
  if (!project) return null;
  const data = buildInvoiceData(order, { name: project.contact_name, phone: project.phone, email: project.email }, businessDetails());

  const issuedAt = new Date(order.paid_at ?? Date.now());
  const fy = financialYear(issuedAt);
  const { data: seq, error: seqError } = await db().rpc('next_invoice_number', { p_financial_year: fy });
  if (seqError || typeof seq !== 'number') throw new Error(`ensureInvoice number: ${seqError?.message ?? 'no number returned'}`);

  const row = { order_id: order.id, number: invoiceNumber(process.env.INVOICE_PREFIX || 'DSC', fy, seq), financial_year: fy, kind: data.kind, issued_at: issuedAt.toISOString(), data };
  const { data: inserted, error } = await db().from('invoices').insert(row).select('*').maybeSingle();
  if (inserted) return inserted as InvoiceRow;

  // Another request issued it first: use theirs. The number reserved here goes unused.
  const raced = await getInvoice(order.id);
  if (raced) {
    console.error(`[invoices] number ${row.number} was reserved but not used (order ${order.id} was invoiced concurrently); note the gap for the accountant`);
    return raced;
  }
  throw new Error(`ensureInvoice: ${error?.message ?? 'insert failed'}`);
}
