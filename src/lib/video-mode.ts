/**
 * One switch for how videos are made.
 *
 *   NEXT_PUBLIC_AUTO_VIDEO=1  every design gets a video, rendered automatically within
 *                             minutes of payment (see src/lib/video.ts).
 *   unset                     only designs marked with a video offer one, and paid orders
 *                             wait in the manual video queue on /admin.
 *
 * The wording customers see follows the switch, so the site never promises
 * a delivery time the chosen mode cannot keep.
 */
export const AUTO_VIDEO = process.env.NEXT_PUBLIC_AUTO_VIDEO === '1';

export const VIDEO_COPY = AUTO_VIDEO
  ? {
      feature: 'Video invitation in the same design, ready in minutes',
      faq: 'Images and the PDF are ready within a few minutes of payment, and so is your video invitation.',
      shipping: 'Images, PDFs and video invitations appear on your private order page within minutes of payment.',
      landingSub: 'Pick a design, fill your details once, and get a video invitation along with images and a PDF for every function, all within minutes.',
      landingMeta: 'Wedding video invitations with matching image and PDF cards for every function. Free preview, ready within minutes.',
    }
  : {
      feature: 'Video invite on video designs (within 24 hours)',
      faq: 'Images and the PDF are ready within a few minutes of payment. Video invitations are delivered within 24 hours, or within 2 hours with express delivery.',
      shipping: 'Images and PDFs appear on your private order page within minutes of payment. Videos are delivered within 24 hours, or within 2 hours (9 AM – 9 PM IST) with express delivery.',
      landingSub: 'Pick a video design, fill your details once, and get your video invite within 24 hours along with images and a PDF you can download in minutes.',
      landingMeta: 'Wedding video invitations with matching image and PDF cards for every function. Free preview, video delivered within 24 hours.',
    };
