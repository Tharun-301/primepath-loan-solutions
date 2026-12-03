import { Ban, ListChecks, MessageCircle } from 'lucide-react';

/** Explains, honestly, how our WhatsApp-based enquiry works and what we never ask for. */
export function FormSideInfo() {
  return (
    <aside className="space-y-4" aria-label="About this form">
      <div className="rounded-3xl bg-navy-900 p-6 text-white sm:p-7">
        <h2 className="flex items-center gap-2.5 text-lg font-bold text-white">
          <MessageCircle className="h-5 w-5 text-gold-400" aria-hidden="true" /> How this form works
        </h2>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed text-navy-100">
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-gold-300">1</span>
            Fill in your details and select the button at the end.
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-gold-300">2</span>
            WhatsApp opens with your enquiry already typed for you.
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-gold-300">3</span>
            Review it and tap Send in WhatsApp to share it with us.
          </li>
        </ol>
        <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-navy-200">
          This website does not store your details. Your enquiry reaches us only if you send it in WhatsApp.
        </p>
      </div>

      <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 sm:p-7">
        <h2 className="flex items-center gap-2.5 text-lg font-bold text-amber-950">
          <Ban className="h-5 w-5" aria-hidden="true" /> We never ask for
        </h2>
        <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-amber-950">
          {['OTPs', 'Passwords or PINs', 'Card details', 'Net banking logins', 'Full Aadhaar number', 'PAN number'].map((x) => (
            <li key={x} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-600" aria-hidden="true" />
              {x}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-amber-900">Please don’t include these or upload documents here.</p>
      </div>

      <div className="rounded-3xl border border-navy-100 bg-white p-6 sm:p-7">
        <h2 className="flex items-center gap-2.5 text-lg font-bold">
          <ListChecks className="h-5 w-5 text-navy-500" aria-hidden="true" /> What happens next
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          We’ll reply on WhatsApp to understand your requirement and explain common eligibility factors and documents.
          Final approval, interest rates and terms are decided by the lender.
        </p>
      </div>
    </aside>
  );
}
