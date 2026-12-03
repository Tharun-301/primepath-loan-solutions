import { useEffect, useRef } from 'react';
import { RotateCcw, Send } from 'lucide-react';
import { ChatIcon } from '../ui/ChatIcon';
import { buttonClasses } from '../ui/Button';

/**
 * Shown after a valid form is handed to WhatsApp.
 * We cannot confirm WhatsApp opened (pop-up blockers) or that the message was sent,
 * so the copy asks the visitor to finish in WhatsApp and offers a manual button.
 */
export function WhatsAppHandoff({ link, onReset }: { link: string; onReset: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Move keyboard/screen-reader focus here, since the form that had focus is gone.
  useEffect(() => {
    headingRef.current?.focus();
    headingRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, []);

  return (
    <div className="rounded-3xl border border-navy-100 bg-white p-6 text-center sm:p-10">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-gold-400">
        <Send className="h-7 w-7" aria-hidden="true" />
      </span>
      <h2 ref={headingRef} tabIndex={-1} className="mt-5 text-2xl font-bold focus:outline-none">
        Almost done: send your enquiry in WhatsApp
      </h2>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-slate-600">
        We’ve tried to open WhatsApp in a new tab with your enquiry pre-filled.{' '}
        <strong className="text-navy-900">Your enquiry reaches us only when you tap Send in WhatsApp.</strong> This
        website has not stored your details.
      </p>
      <p className="mx-auto mt-3 max-w-md text-sm text-slate-500">WhatsApp didn’t open? Use the button below.</p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <a href={link} target="_blank" rel="noopener noreferrer" className={buttonClasses({ variant: 'whatsapp', size: 'lg' })}>
          <ChatIcon /> Open WhatsApp
        </a>
        <button type="button" onClick={onReset} className={buttonClasses({ variant: 'outline', size: 'lg' })}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Start a new enquiry
        </button>
      </div>
    </div>
  );
}
