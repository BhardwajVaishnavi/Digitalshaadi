import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { financialYear } from '@/lib/invoice-math';
import type { InvoiceRow } from '@/lib/invoices';

export const runtime = 'nodejs';

const rupees = (paise: number) => (paise / 100).toFixed(2);
const cell = (v: string | number | null | undefined) => {
  const s = v == null ? '' : String(v);
  // Quote everything; neutralise leading characters spreadsheets would run as formulas.
  return `"${(/^[=+\-@]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
};

/** Invoice register for the accountant: every invoice of a financial year (default: the current one). Behind admin auth. */
export async function GET(req: NextRequest) {
  const fy = req.nextUrl.searchParams.get('fy') ?? financialYear(new Date());
  if (!/^\d{2}-\d{2}$/.test(fy)) return new NextResponse('fy must look like 26-27', { status: 400 });

  const rows: InvoiceRow[] = [];
  for (let from = 0; from < 50_000; from += 1000) {
    const { data, error } = await db().from('invoices').select('*').eq('financial_year', fy).order('number', { ascending: true }).range(from, from + 999);
    if (error) return new NextResponse(error.message, { status: 500 });
    rows.push(...((data ?? []) as InvoiceRow[]));
    if (!data || data.length < 1000) break;
  }

  const header = ['Invoice number', 'Date', 'Type', 'Customer', 'Phone', 'Email', 'Place of supply', 'Taxable value', 'CGST', 'SGST', 'IGST', 'Total', 'Items', 'Order', 'Payment reference'];
  const lines = rows.map((r) => {
    const d = r.data;
    const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date(r.issued_at));
    return [
      r.number, date, r.kind === 'TAX_INVOICE' ? 'Tax invoice' : 'Receipt', d.buyer.name, d.buyer.phone, d.buyer.email,
      d.placeOfSupply ? `${d.placeOfSupply.name} (${d.placeOfSupply.code})` : '',
      rupees(d.totals.taxablePaise), rupees(d.totals.cgstPaise), rupees(d.totals.sgstPaise), rupees(d.totals.igstPaise), rupees(d.totals.amountPaise),
      d.lines.map((l) => l.description).join('; '), d.order.cashfreeOrderId, d.order.paymentReference,
    ].map(cell).join(',');
  });
  return new NextResponse([header.map(cell).join(','), ...lines].join('\r\n') + '\r\n', {
    headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="invoices-${fy}.csv"` },
  });
}
