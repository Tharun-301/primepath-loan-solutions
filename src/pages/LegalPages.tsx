import { Link } from 'react-router';
import { LegalPage } from '../components/sections/LegalPage';
import { site } from '../data/site';

const WhatsAppContact = () => (
  <>
    WhatsApp:{' '}
    <a href={`https://wa.me/${site.whatsapp.number}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy-700 underline">
      {site.whatsapp.display}
    </a>
  </>
);

export function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      metaDescription="How PrimePath Loan Solutions handles the information you share when you make a Personal Loan or Home Loan enquiry."
      intro={<p>How we handle the information you choose to share with us when you make an enquiry.</p>}
      sections={[
        {
          heading: 'Who we are',
          body: (
            <p>
              {site.name} (“PrimePath”, “we”, “us”) provides loan assistance services for Personal Loans and Home Loans.
              We are not a bank, NBFC or lender.
            </p>
          ),
        },
        {
          heading: 'Information we collect',
          body: (
            <>
              <p>We only receive the information you choose to send us, for example through WhatsApp. This may include:</p>
              <ul>
                <li>Your name and mobile number</li>
                <li>Your email address, if you provide it</li>
                <li>Your city</li>
                <li>The loan type and approximate loan amount you are interested in</li>
                <li>Your employment type and any message you write, if you provide them</li>
              </ul>
              <p>
                The enquiry and contact forms on this website do not store, save or log your details. See “How the
                enquiry forms work” below.
              </p>
            </>
          ),
        },
        {
          heading: 'How the enquiry forms work',
          body: (
            <>
              <p>When you fill in the Apply Now or Contact form and continue:</p>
              <ul>
                <li>Your entries are checked in your browser. This website does not save them in a database, in your browser storage, or in logs.</li>
                <li>
                  The details you entered are placed into a WhatsApp click-to-chat link (wa.me) and passed to WhatsApp,
                  operated by Meta, so it can open a chat with the message pre-filled. WhatsApp handles this under its own
                  terms and privacy policy.
                </li>
                <li>The message reaches PrimePath only if you review it and tap Send in WhatsApp.</li>
                <li>
                  Because the details are inside the WhatsApp link, your browser may keep that link in its history. On a
                  shared device, you may wish to clear your browsing history afterwards.
                </li>
              </ul>
            </>
          ),
        },
        {
          heading: 'Information we do not collect',
          body: (
            <p>
              We never ask for OTPs, passwords, PINs, card details, internet banking credentials, full Aadhaar numbers or
              PAN numbers through this website or our enquiry process. This website does not accept document uploads.
            </p>
          ),
        },
        {
          heading: 'How we use your information',
          body: (
            <ul>
              <li>To respond to your enquiry and understand your loan requirement</li>
              <li>To explain eligibility factors, documents and the application process</li>
              <li>To help you explore loan options and prepare your application</li>
            </ul>
          ),
        },
        {
          heading: 'Sharing your information',
          body: (
            <p>
              We do not sell your information. Details relevant to your loan application are shared with a bank or
              financial institution only to take your application forward and only with your agreement. Lenders handle
              your information under their own privacy policies.
            </p>
          ),
        },
        {
          heading: 'WhatsApp and website hosting',
          body: (
            <p>
              Messages you send us, and pre-filled details passed to WhatsApp when you continue from our forms, are
              handled by WhatsApp under its own terms and privacy policy. Like most
              websites, our hosting provider may process basic technical information (such as IP address and browser
              type) to deliver and secure the website. This website does not use advertising or analytics cookies.
            </p>
          ),
        },
        {
          heading: 'How long we keep information',
          body: <p>We keep enquiry information only as long as needed to assist you, or as required by law.</p>,
        },
        {
          heading: 'Your choices and rights',
          body: (
            <p>
              You can ask us to access, correct or delete the information you have shared with us, or tell us to stop
              contacting you, by messaging us on WhatsApp. We will respond in line with applicable Indian law, including
              the Digital Personal Data Protection Act, 2023, where applicable.
            </p>
          ),
        },
        {
          heading: 'Contact',
          body: (
            <p>
              For privacy questions or requests: <WhatsAppContact />
            </p>
          ),
        },
        {
          heading: 'Changes to this policy',
          body: <p>We may update this policy from time to time. The latest version will always be on this page.</p>,
        },
      ]}
    />
  );
}

export function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      metaDescription="Terms for using the PrimePath Loan Solutions website and loan assistance service."
      intro={<p>Please read these terms before using this website or our loan assistance service.</p>}
      sections={[
        {
          heading: 'Our service',
          body: (
            <p>
              {site.name} provides loan assistance for Personal Loans and Home Loans. We help you understand options,
              eligibility and documents, and help you prepare your application. We are not a bank, NBFC or lender, and we
              do not lend money.
            </p>
          ),
        },
        {
          heading: 'Lender decisions',
          body: (
            <p>
              Loan approval, loan amount, interest rate, fees, tenure and all other terms are decided solely by the
              lender. The lender’s sanction letter and loan agreement are final and binding between you and the lender.
            </p>
          ),
        },
        {
          heading: 'No guarantee',
          body: (
            <p>
              We do not guarantee loan approval, any loan amount, any interest rate or any processing timeline. Using our
              service does not create any obligation on a lender to approve your application.
            </p>
          ),
        },
        {
          heading: 'Your responsibilities',
          body: (
            <ul>
              <li>Provide information that is true, accurate and complete</li>
              <li>Read the lender’s terms carefully before accepting any loan</li>
              <li>Never share OTPs, passwords, PINs or card details with anyone</li>
            </ul>
          ),
        },
        {
          heading: 'Fees',
          body: (
            <p>
              Any charges for our assistance service, if applicable, will be clearly communicated to you before you
              proceed. Fees charged by a lender are set by the lender.
            </p>
          ),
        },
        {
          heading: 'Website information and tools',
          body: (
            <p>
              Information on this website is general and for guidance only. It is not financial, legal or tax advice. The
              EMI calculator provides estimates only. Actual EMI, interest rates, fees and repayment terms depend on the
              lender and loan agreement.
            </p>
          ),
        },
        {
          heading: 'Limitation of liability',
          body: (
            <p>
              To the extent permitted by law, PrimePath is not responsible for decisions made by lenders, or for any loss
              arising from reliance on general information or estimates on this website.
            </p>
          ),
        },
        {
          heading: 'Governing law',
          body: <p>These terms are governed by the laws of India.</p>,
        },
        {
          heading: 'Contact',
          body: (
            <p>
              Questions about these terms: <WhatsAppContact />. See also our{' '}
              <Link to="/privacy-policy" className="font-semibold text-navy-700 underline">
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link to="/disclaimer" className="font-semibold text-navy-700 underline">
                Disclaimer
              </Link>
              .
            </p>
          ),
        },
      ]}
    />
  );
}

export function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      metaDescription="Important information about PrimePath Loan Solutions’ loan assistance service and the role of lenders."
      intro={<p>Important information about our service and the information on this website.</p>}
      sections={[
        {
          heading: 'Loan assistance, not lending',
          body: <p>{site.disclaimer}</p>,
        },
        {
          heading: 'No bank affiliation implied',
          body: (
            <p>
              Mention of banks or financial institutions in general does not imply any partnership, endorsement or
              affiliation. Any bank or brand names belong to their respective owners.
            </p>
          ),
        },
        {
          heading: 'General information only',
          body: (
            <p>
              Content on this website, including eligibility factors and document lists, is general guidance. Each
              lender’s requirements differ and can change. This content is not financial, legal or tax advice.
            </p>
          ),
        },
        {
          heading: 'EMI estimates',
          body: (
            <p>
              EMI results are estimates for informational purposes only. Actual EMI, interest rates, fees, and repayment
              terms depend on the lender and loan agreement.
            </p>
          ),
        },
        {
          heading: 'Beware of fraud',
          body: (
            <p>
              PrimePath will never ask for OTPs, passwords, PINs, card details or internet banking credentials, and never
              guarantees loan approval. If someone claiming to represent PrimePath asks for these, do not share them and
              contact us using the WhatsApp number on this website: {site.whatsapp.display}.
            </p>
          ),
        },
        {
          heading: 'WhatsApp',
          body: (
            <p>
              We use WhatsApp to communicate with customers. WhatsApp is a trademark of its owner. Its use on this website
              does not imply any partnership with or endorsement by WhatsApp.
            </p>
          ),
        },
      ]}
    />
  );
}
