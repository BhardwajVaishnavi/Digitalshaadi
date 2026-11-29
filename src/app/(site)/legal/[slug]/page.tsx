import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SUPPORT_EMAIL, WHATSAPP_NUMBER } from '@/components/SiteChrome';
import { businessDetails } from '@/lib/business';
import { RETENTION_DAYS } from '@/lib/pricing';
import { VIDEO_COPY } from '@/lib/video-mode';

/**
 * Policy pages payment gateways ask for before activating an account.
 * These are plain-language starting drafts: have them reviewed before going live.
 * The business name, address and GSTIN come from the environment (src/lib/business.ts).
 */
// From BUSINESS_NAME and BUSINESS_ADDRESS; placeholders until they are set.
const { name: BUSINESS, address: ADDRESS, gstin: GSTIN } = businessDetails();

const PAGES: Record<string, { title: string; sections: Array<[string, string[]]> }> = {
  terms: {
    title: 'Terms & Conditions',
    sections: [
      ['About us', [`digitalshaadicards.com is operated by ${BUSINESS}, ${ADDRESS}. By using this website or buying from us you agree to these terms.`]],
      ['What we sell', ['Digital wedding invitations (images, PDFs and videos) created from the details you enter, and optional printed products and photography or film services that are quoted separately.']],
      ['Your details and content', ['You are responsible for the accuracy of names, dates, venues and links you enter. You confirm you have the right to use any photo or audio you upload. We may refuse content that is unlawful or offensive.']],
      ['Delivery', ['Images and PDFs are normally available on your order page within minutes of payment. Videos are delivered within the time stated at checkout. See our Shipping & Delivery policy.']],
      ['Corrections', [`Each plan includes the number of free corrections stated at checkout, for text changes such as spelling, dates and venues. You can make them yourself from your order page within ${RETENTION_DAYS} days of payment. A change of design is a new order.`]],
      ['Use of designs', ['You may share your invitations freely for your own wedding. Designs may not be resold or redistributed as templates.']],
      ['Payments', ['Prices are in Indian Rupees and include applicable taxes unless stated. Payments are processed by Cashfree Payments. We do not store card or bank details. An invoice for every payment can be downloaded from your order page.']],
      ['Liability', ['Our total liability for any order is limited to the amount you paid for it. We are not liable for indirect losses such as costs caused by an error in details you provided.']],
      ['Governing law', ['These terms are governed by the laws of India. Disputes are subject to the courts at the place of our registered office.']],
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    sections: [
      ['What we collect', ['Your name, phone number and email; the wedding details and photos you enter; payment references from our payment partner; and basic usage and advertising data (such as which ad brought you here).']],
      ['How we use it', ['To create and deliver your invitations, provide support, process payments, and, if you agree, contact you on WhatsApp about related wedding services such as printing and photography.', 'We email you about your own order: your download link, when a video is ready, and a notice before your files are removed. If you start an order and do not finish it, we may email you once to say it is saved.']],
      ['Sharing', ['We share data only with service providers that help us run the service (hosting, payments, messaging, analytics and advertising platforms), and with print or production partners when you request those services. We do not sell your data.']],
      ['Your choices', [`You can ask us to correct or delete your data, or to stop marketing messages at any time, by writing to ${SUPPORT_EMAIL} or replying STOP on WhatsApp.`]],
      ['Retention', [`Your invitation files, earlier versions and uploaded photo are kept for ${RETENTION_DAYS} days after payment so you can download or correct them, then deleted. Order and payment records are kept as required by law.`]],
      ['Your account', ['Your email address is your login. We send a one-time code to it when you log in and a link to your files after payment. We do not set or store a password.']],
      ['Contact', [`${BUSINESS}, ${ADDRESS}. Email: ${SUPPORT_EMAIL}.`]],
    ],
  },
  refunds: {
    title: 'Refund & Cancellation Policy',
    sections: [
      ['Digital invitations', ['You can preview every design for free before paying. Because digital files are created and delivered immediately after payment, orders cannot be cancelled once the files have been delivered.']],
      ['When we refund', ['We refund in full if we cannot deliver your files, if a video is not delivered within the promised time and you no longer want it, or if you were charged twice for the same order.']],
      ['Mistakes', ['If there is an error on our side we correct it free of charge. Errors in the details you entered are fixed using your free corrections.']],
      ['Printed products and sample kits', ['Sample kit orders can be cancelled for a full refund before dispatch. Custom printed orders cannot be cancelled once printing has started. Damaged or incorrect items are reprinted or refunded when reported within 48 hours of delivery with photos.']],
      ['How refunds are paid', [`Approved refunds are sent to the original payment method within 5–7 working days. To request one, write to ${SUPPORT_EMAIL} with your order link.`]],
    ],
  },
  shipping: {
    title: 'Shipping & Delivery Policy',
    sections: [
      ['Digital invitations', [`Delivered online. ${VIDEO_COPY.shipping}`]],
      ['Printed sample kits', ['Dispatched by courier within 2 working days and usually delivered within 4–7 working days across India. Tracking details are shared on WhatsApp.']],
      ['Printed cards and gift boxes', ['Production and delivery timelines are confirmed in your quote before you pay, and depend on quantity and finish.']],
      ['Delays', [`If your order is late, contact us at ${SUPPORT_EMAIL} or on WhatsApp and we will prioritise it.`]],
    ],
  },
  contact: {
    title: 'Contact Us',
    sections: [
      ['Get in touch', [`Email: ${SUPPORT_EMAIL}`, WHATSAPP_NUMBER ? `WhatsApp: +${WHATSAPP_NUMBER}` : 'WhatsApp: [number]', 'Hours: 9 AM – 9 PM IST, all days during wedding season.']],
      ['Business details', [BUSINESS, ADDRESS, ...(GSTIN ? [`GSTIN: ${GSTIN}`] : [])]],
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: PAGES[slug]?.title };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-serif text-4xl font-semibold text-brand">{page.title}</h1>
      {page.sections.map(([heading, paragraphs]) => (
        <section key={heading} className="mt-7">
          <h2 className="text-lg font-semibold">{heading}</h2>
          {paragraphs.map((p) => (
            <p key={p} className="mt-2 text-sm leading-relaxed text-stone-600">{p}</p>
          ))}
        </section>
      ))}
    </article>
  );
}
