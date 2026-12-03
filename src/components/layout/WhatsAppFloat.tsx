import { useLocation } from 'react-router';
import { ChatIcon } from '../ui/ChatIcon';
import { whatsappLinkFor, type EnquiryTopic } from '../../utils/whatsapp';

/** Picks a pre-filled message that matches the page the visitor is on. */
function topicForPath(pathname: string): EnquiryTopic {
  if (pathname.startsWith('/personal-loans')) return 'personal';
  if (pathname.startsWith('/home-loans')) return 'home';
  return 'general';
}

export function WhatsAppFloat() {
  const { pathname } = useLocation();
  return (
    <a
      href={whatsappLinkFor(topicForPath(pathname))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with PrimePath on WhatsApp (opens in a new tab)"
      className="group fixed right-4 bottom-4 z-30 inline-flex h-14 items-center gap-2 rounded-full bg-whatsapp pr-4 pl-4 text-white shadow-[0_10px_30px_-8px_rgb(23_138_69/0.6)] transition-colors hover:bg-whatsapp-dark sm:right-6 sm:bottom-6 sm:pr-5"
    >
      <ChatIcon className="h-6 w-6" />
      <span className="hidden text-sm font-semibold sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
