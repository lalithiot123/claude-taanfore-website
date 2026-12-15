import { WhatsAppIcon } from './Icons';
import { generalEnquiryLink } from '@/lib/whatsapp';

export default function WhatsAppFloat() {
  return (
    <a
      href={generalEnquiryLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Enquire on WhatsApp"
    >
      <WhatsAppIcon />
      <span>WhatsApp</span>
    </a>
  );
}
