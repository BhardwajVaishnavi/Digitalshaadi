/**
 * The business behind the site: who is selling, and its GST registration.
 * Read from environment variables so the policy pages and invoices fill themselves in
 * once the details are known. Until then the policy pages show placeholders and orders
 * get a plain payment receipt instead of a tax invoice.
 */

/** GST state and union territory codes (the first two digits of a GSTIN). */
export const GST_STATES: Record<string, string> = {
  '01': 'Jammu and Kashmir',
  '02': 'Himachal Pradesh',
  '03': 'Punjab',
  '04': 'Chandigarh',
  '05': 'Uttarakhand',
  '06': 'Haryana',
  '07': 'Delhi',
  '08': 'Rajasthan',
  '09': 'Uttar Pradesh',
  '10': 'Bihar',
  '11': 'Sikkim',
  '12': 'Arunachal Pradesh',
  '13': 'Nagaland',
  '14': 'Manipur',
  '15': 'Mizoram',
  '16': 'Tripura',
  '17': 'Meghalaya',
  '18': 'Assam',
  '19': 'West Bengal',
  '20': 'Jharkhand',
  '21': 'Odisha',
  '22': 'Chhattisgarh',
  '23': 'Madhya Pradesh',
  '24': 'Gujarat',
  '26': 'Dadra and Nagar Haveli and Daman and Diu',
  '27': 'Maharashtra',
  '29': 'Karnataka',
  '30': 'Goa',
  '31': 'Lakshadweep',
  '32': 'Kerala',
  '33': 'Tamil Nadu',
  '34': 'Puducherry',
  '35': 'Andaman and Nicobar Islands',
  '36': 'Telangana',
  '37': 'Andhra Pradesh',
  '38': 'Ladakh',
};

/** States in alphabetical order, for address forms. */
export const STATE_NAMES = Object.values(GST_STATES).sort((a, b) => a.localeCompare(b));

export function stateCodeFor(name: string | undefined | null): string | undefined {
  if (!name) return undefined;
  const wanted = name.trim().toLowerCase();
  return Object.entries(GST_STATES).find(([, n]) => n.toLowerCase() === wanted)?.[0];
}

/** Format check for a GSTIN: state code, PAN, entity number, "Z", check character. */
export const GSTIN_PATTERN = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

export type BusinessDetails = {
  /** Registered legal name. */
  name: string;
  address: string;
  /** Present only with a valid GSTIN: invoices then show GST. */
  gstin?: string;
  /** GST state code and name of the place of business (from the GSTIN). */
  stateCode?: string;
  stateName?: string;
  /** SAC for digital invitations and HSN for printed products, as advised by the accountant. */
  sacDigital?: string;
  hsnPrint?: string;
  /** True when name and address are filled in (policy pages stop showing placeholders). */
  complete: boolean;
};

const PLACEHOLDER_NAME = '[Registered business name]';
const PLACEHOLDER_ADDRESS = '[Registered business address]';

export function businessDetails(environment: Record<string, string | undefined> = process.env): BusinessDetails {
  const name = environment.BUSINESS_NAME?.trim();
  const address = environment.BUSINESS_ADDRESS?.trim();
  const gstin = environment.GSTIN?.trim().toUpperCase();
  const validGstin = gstin && GSTIN_PATTERN.test(gstin) && GST_STATES[gstin.slice(0, 2)] ? gstin : undefined;
  if (gstin && !validGstin) console.error(`[business] GSTIN "${gstin}" is not a valid GSTIN; invoices will be receipts without GST until it is fixed`);
  return {
    name: name || PLACEHOLDER_NAME,
    address: address || PLACEHOLDER_ADDRESS,
    gstin: validGstin,
    stateCode: validGstin?.slice(0, 2),
    stateName: validGstin ? GST_STATES[validGstin.slice(0, 2)] : undefined,
    sacDigital: environment.GST_SAC_DIGITAL?.trim() || undefined,
    hsnPrint: environment.GST_HSN_PRINT?.trim() || undefined,
    complete: Boolean(name && address),
  };
}

/**
 * Can tax invoices be issued? Needs a valid GSTIN and the codes for each kind of item.
 * Without them, orders get a payment receipt with no GST shown.
 */
export function canIssueTaxInvoices(b: BusinessDetails): boolean {
  return Boolean(b.gstin && b.sacDigital && b.hsnPrint && b.complete);
}
