import { MessageCircle } from 'lucide-react';

/**
 * Neutral chat icon for WhatsApp actions.
 * WhatsApp's brand guidelines forbid modifying or redrawing its logo, so we do NOT
 * draw an imitation glyph. If the official "Chat on WhatsApp" button asset is
 * added later, it must be used exactly as supplied by WhatsApp.
 */
export function ChatIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return <MessageCircle className={className} aria-hidden="true" />;
}
