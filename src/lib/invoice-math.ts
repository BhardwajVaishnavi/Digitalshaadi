/**
 * Invoice arithmetic, kept free of the database so it can be unit-tested.
 * Prices on the site include GST, so each line's tax is taken out of its price.
 */

export const GST_RATE_PERCENT = 18;

export type TaxSplit = { taxablePaise: number; cgstPaise: number; sgstPaise: number; igstPaise: number };

/**
 * Split a GST-inclusive amount into its taxable value and tax.
 * Within the seller's own state the tax is shared equally between CGST and SGST;
 * across states it is all IGST. The parts always add up to the amount exactly.
 */
export function splitInclusive(amountPaise: number, intraState: boolean, ratePercent = GST_RATE_PERCENT): TaxSplit {
  const taxablePaise = Math.round((amountPaise * 100) / (100 + ratePercent));
  const tax = amountPaise - taxablePaise;
  if (!intraState) return { taxablePaise, cgstPaise: 0, sgstPaise: 0, igstPaise: tax };
  const cgstPaise = Math.floor(tax / 2);
  return { taxablePaise, cgstPaise, sgstPaise: tax - cgstPaise, igstPaise: 0 };
}

export function sumSplits(splits: TaxSplit[]): TaxSplit {
  return splits.reduce(
    (t, s) => ({ taxablePaise: t.taxablePaise + s.taxablePaise, cgstPaise: t.cgstPaise + s.cgstPaise, sgstPaise: t.sgstPaise + s.sgstPaise, igstPaise: t.igstPaise + s.igstPaise }),
    { taxablePaise: 0, cgstPaise: 0, sgstPaise: 0, igstPaise: 0 },
  );
}

/**
 * Indian financial year (April to March) of a moment, in India time, as "26-27".
 * Invoice numbers restart each financial year.
 */
export function financialYear(at: Date): string {
  const ist = new Date(at.getTime() + 5.5 * 3_600_000);
  const year = ist.getUTCFullYear();
  const start = ist.getUTCMonth() >= 3 ? year : year - 1;
  return `${String(start % 100).padStart(2, '0')}-${String((start + 1) % 100).padStart(2, '0')}`;
}

/** e.g. DSC/26-27/00042: at most 16 characters, as GST rules require. */
export function invoiceNumber(prefix: string, fy: string, seq: number): string {
  const number = `${prefix}/${fy}/${String(seq).padStart(5, '0')}`;
  if (number.length > 16) throw new Error(`Invoice number ${number} is longer than 16 characters; use a shorter INVOICE_PREFIX`);
  return number;
}

const ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function belowHundred(n: number): string {
  if (n < 20) return ONES[n];
  return TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : '');
}

function belowThousand(n: number): string {
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  return [hundreds ? `${ONES[hundreds]} Hundred` : '', rest ? belowHundred(rest) : ''].filter(Boolean).join(' ');
}

/** Whole rupees in words, Indian style (lakh, crore): 139700 paise → "Rupees One Thousand Three Hundred Ninety-Seven Only". */
export function rupeesInWords(paise: number): string {
  let rupees = Math.floor(paise / 100);
  const remainder = paise % 100;
  if (rupees === 0 && remainder === 0) return 'Rupees Zero Only';
  const parts: string[] = [];
  const crore = Math.floor(rupees / 1_00_00_000);
  rupees %= 1_00_00_000;
  const lakh = Math.floor(rupees / 1_00_000);
  rupees %= 1_00_000;
  const thousand = Math.floor(rupees / 1000);
  rupees %= 1000;
  if (crore) parts.push(`${belowThousand(crore)} Crore`);
  if (lakh) parts.push(`${belowHundred(lakh)} Lakh`);
  if (thousand) parts.push(`${belowHundred(thousand)} Thousand`);
  if (rupees) parts.push(belowThousand(rupees));
  const words = parts.join(' ') || 'Zero';
  return remainder ? `Rupees ${words} and ${belowHundred(remainder)} Paise Only` : `Rupees ${words} Only`;
}
