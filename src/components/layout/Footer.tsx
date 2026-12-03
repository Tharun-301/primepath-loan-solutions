import { Link } from 'react-router';
import { ShieldCheck } from 'lucide-react';
import { Logo } from '../brand/Logo';
import { Container } from '../ui/Container';
import { ChatIcon } from '../ui/ChatIcon';
import { footerNav, site } from '../../data/site';
import { whatsappLinkFor } from '../../utils/whatsapp';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-950 text-navy-100" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <Container className="pt-16 pb-28">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <Logo tone="dark" />
            <p className="mt-5 text-sm leading-relaxed text-navy-200">{site.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-navy-200">
              Assistance for Personal Loan and Home Loan enquiries.
            </p>
            <a
              href={whatsappLinkFor('general')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-3 rounded-xl border border-white/15 px-4 py-3 text-sm text-white transition-colors hover:border-gold-400 hover:bg-white/5"
            >
              <ChatIcon className="h-5 w-5 text-gold-400" />
              <span>
                <span className="block text-xs text-navy-200">WhatsApp</span>
                <span className="font-semibold tracking-wide">{site.whatsapp.display}</span>
              </span>
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerNav.map((group) => (
              <div key={group.heading}>
                <h3 className="text-xs font-bold tracking-[0.18em] text-gold-400 uppercase">{group.heading}</h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="text-sm text-navy-100 transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p className="flex gap-3 text-xs leading-relaxed text-navy-200">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-white">Disclaimer:</strong> {site.disclaimer} PrimePath will never
              ask for your OTP, passwords, PIN, card details or internet banking credentials.
            </span>
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-navy-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Personal Loans · Home Loans</p>
        </div>
      </Container>
    </footer>
  );
}
