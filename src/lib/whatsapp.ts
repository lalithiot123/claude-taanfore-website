import { SITE } from './site';

/** Builds a wa.me link that opens WhatsApp with a pre-filled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function paintingEnquiryLink(title: string): string {
  return whatsappLink(
    `Hello J Arts, I am interested in the painting: ${title}. Could you please share more details and pricing?`,
  );
}

export function generalEnquiryLink(): string {
  return whatsappLink('Hello J Arts, I would like to know more about your Tanjore paintings.');
}
