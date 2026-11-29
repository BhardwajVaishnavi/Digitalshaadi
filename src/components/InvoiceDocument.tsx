import { rupeesInWords } from '@/lib/invoice-math';
import type { InvoiceRow } from '@/lib/invoices';
import { formatInr } from '@/lib/pricing';

const day = (iso: string) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(iso));
const money = (paise: number) => formatInr(paise).replace('₹', '₹ ');
/** Two decimals, as accounting documents show. */
const exact = (paise: number) => `₹ ${(paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** A4 invoice or receipt, drawn from the frozen invoice record only. Printed to PDF by the headless browser. */
export function InvoiceDocument({ invoice }: { invoice: InvoiceRow }) {
  const d = invoice.data;
  const tax = d.kind === 'TAX_INVOICE';
  const th = { textAlign: 'left' as const, padding: '8px 6px', borderBottom: '1.5px solid #2a2024', fontSize: 11, textTransform: 'uppercase' as const, letterSpacing: '0.04em' };
  const thR = { ...th, textAlign: 'right' as const };
  const td = { padding: '8px 6px', borderBottom: '1px solid #ddd', fontSize: 12, verticalAlign: 'top' as const };
  const tdR = { ...td, textAlign: 'right' as const, whiteSpace: 'nowrap' as const };

  return (
    <div style={{ fontFamily: 'Poppins, system-ui, sans-serif', color: '#2a2024', fontSize: 12, lineHeight: 1.5 }}>
      <style>{`@page { size: A4; } html, body { margin: 0; background: #fff; }`}</style>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24 }}>
        <div>
          <div style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: 26, fontWeight: 600, color: '#7a1f2b' }}>{d.seller.name}</div>
          <div style={{ maxWidth: 320 }}>{d.seller.address}</div>
          {d.seller.gstin && <div>GSTIN: <strong>{d.seller.gstin}</strong></div>}
          {d.seller.stateName && tax && <div>State: {d.seller.stateName} ({d.seller.stateCode})</div>}
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: '0.06em' }}>{tax ? 'TAX INVOICE' : 'PAYMENT RECEIPT'}</div>
          <div>No. <strong>{invoice.number}</strong></div>
          <div>Date: {day(invoice.issued_at)}</div>
          {d.placeOfSupply && <div>Place of supply: {d.placeOfSupply.name} ({d.placeOfSupply.code})</div>}
        </div>
      </div>

      <div style={{ marginTop: 22, padding: '10px 12px', background: '#f8f4f0', borderRadius: 6 }}>
        <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6b5a50' }}>Billed to</div>
        <div style={{ fontWeight: 600 }}>{d.buyer.name}</div>
        <div>+91 {d.buyer.phone}{d.buyer.email ? ` · ${d.buyer.email}` : ''}</div>
        {d.buyer.address && <div>{d.buyer.address}</div>}
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 18 }}>
        <thead>
          <tr>
            <th style={th}>Description</th>
            {tax && <th style={th}>SAC / HSN</th>}
            {tax && <th style={thR}>Taxable value</th>}
            {tax && d.intraState && <th style={thR}>CGST 9%</th>}
            {tax && d.intraState && <th style={thR}>SGST 9%</th>}
            {tax && !d.intraState && <th style={thR}>IGST 18%</th>}
            <th style={thR}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {d.lines.map((l, i) => (
            <tr key={i}>
              <td style={td}>{l.description}</td>
              {tax && <td style={td}>{l.code}</td>}
              {tax && <td style={tdR}>{exact(l.tax.taxablePaise)}</td>}
              {tax && d.intraState && <td style={tdR}>{exact(l.tax.cgstPaise)}</td>}
              {tax && d.intraState && <td style={tdR}>{exact(l.tax.sgstPaise)}</td>}
              {tax && !d.intraState && <td style={tdR}>{exact(l.tax.igstPaise)}</td>}
              <td style={tdR}>{exact(l.amountPaise)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <table style={{ marginLeft: 'auto', marginTop: 12, borderCollapse: 'collapse', minWidth: 280 }}>
        <tbody>
          {tax && (
            <>
              <tr><td style={{ padding: '3px 6px' }}>Taxable value</td><td style={{ padding: '3px 6px', textAlign: 'right' }}>{exact(d.totals.taxablePaise)}</td></tr>
              {d.intraState ? (
                <>
                  <tr><td style={{ padding: '3px 6px' }}>CGST @ 9%</td><td style={{ padding: '3px 6px', textAlign: 'right' }}>{exact(d.totals.cgstPaise)}</td></tr>
                  <tr><td style={{ padding: '3px 6px' }}>SGST @ 9%</td><td style={{ padding: '3px 6px', textAlign: 'right' }}>{exact(d.totals.sgstPaise)}</td></tr>
                </>
              ) : (
                <tr><td style={{ padding: '3px 6px' }}>IGST @ 18%</td><td style={{ padding: '3px 6px', textAlign: 'right' }}>{exact(d.totals.igstPaise)}</td></tr>
              )}
            </>
          )}
          <tr>
            <td style={{ padding: '6px', fontWeight: 600, borderTop: '1.5px solid #2a2024' }}>Total{tax ? ' (incl. GST)' : ''}</td>
            <td style={{ padding: '6px', fontWeight: 600, borderTop: '1.5px solid #2a2024', textAlign: 'right' }}>{money(d.totals.amountPaise)}</td>
          </tr>
        </tbody>
      </table>
      <div style={{ marginTop: 6, textAlign: 'right', fontStyle: 'italic' }}>{rupeesInWords(d.totals.amountPaise)}</div>

      <div style={{ marginTop: 26, fontSize: 11, color: '#6b5a50' }}>
        <div>Paid online through Cashfree Payments{d.order.paidAt ? ` on ${day(d.order.paidAt)}` : ''}. Order reference {d.order.cashfreeOrderId}{d.order.paymentReference ? `, payment ${d.order.paymentReference}` : ''}.</div>
        {tax && <div>Tax is not payable on reverse charge.</div>}
        <div style={{ marginTop: 10 }}>This is a computer-generated {tax ? 'invoice' : 'receipt'} and needs no signature.</div>
      </div>
    </div>
  );
}
