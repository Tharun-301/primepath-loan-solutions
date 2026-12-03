import { Route, Routes } from 'react-router';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { PersonalLoansPage } from './pages/PersonalLoansPage';
import { HomeLoansPage } from './pages/HomeLoansPage';
import { AboutPage } from './pages/AboutPage';
import { EligibilityDocumentsPage } from './pages/EligibilityDocumentsPage';
import { EmiCalculatorPage } from './pages/EmiCalculatorPage';
import { ContactPage } from './pages/ContactPage';
import { ApplyPage } from './pages/ApplyPage';
import { FaqPage } from './pages/FaqPage';
import { DisclaimerPage, PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="personal-loans" element={<PersonalLoansPage />} />
        <Route path="home-loans" element={<HomeLoansPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="eligibility-documents" element={<EligibilityDocumentsPage />} />
        <Route path="emi-calculator" element={<EmiCalculatorPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="apply" element={<ApplyPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="disclaimer" element={<DisclaimerPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
