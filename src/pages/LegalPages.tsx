import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';

export function PrivacyPage() {
  return (
    <section className="py-16 md:py-24 bg-[#FAFAFA] dark:bg-[#080808]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
        <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#4F46E5] dark:text-[#6366F1]">
          Legal
        </p>
        <h1 className="font-display text-4xl font-bold">Privacy Policy</h1>
        <div className="space-y-4 text-sm sm:text-base text-[#525252] dark:text-[#A1A1AA] leading-relaxed">
          <p>
            TheWeb respects your privacy. Information submitted through our project enquiry form or cost estimator (such as your name, email address, phone number, and project requirements) is used solely to review your request and respond regarding your website project.
          </p>
          <p>
            We do not sell, rent, or trade contact details with third parties. Theme preferences (dark or light mode) are stored locally in your browser via localStorage.
          </p>
          <p>
            To request deletion or correction of submitted enquiry data, please contact us at {SITE_CONFIG.contact.email}.
          </p>
        </div>
      </div>
    </section>
  );
}

export function TermsPage() {
  return (
    <section className="py-16 md:py-24 bg-[#FAFAFA] dark:bg-[#080808]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
        <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#4F46E5] dark:text-[#6366F1]">
          Legal
        </p>
        <h1 className="font-display text-4xl font-bold">Terms and Conditions</h1>
        <div className="space-y-4 text-sm sm:text-base text-[#525252] dark:text-[#A1A1AA] leading-relaxed">
          <p>
            All pricing packages and cost estimator outputs published on this website are indicative starting figures and do not constitute a binding commercial quotation. Formal project scope, milestones, timelines, and fees are confirmed in writing prior to project commencement.
          </p>
          <p>
            All live sample websites hosted under /demos/* are fictional concept demonstrations created to illustrate design and engineering capabilities. No real payments, bookings, or orders are processed inside the live demonstrations.
          </p>
          <p>
            Upon completion and final settlement of project fees, clients retain ownership of their bespoke website deliverables and domain assets as outlined in the project agreement.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function NotFoundPage() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center bg-[#FAFAFA] dark:bg-[#080808] px-4">
      <div className="text-center space-y-6 max-w-lg">
        <p className="font-mono-tabular text-xs tracking-[0.25em] uppercase text-[#4F46E5] dark:text-[#6366F1]">
          Error 404
        </p>
        <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight">
          Page Not Found.
        </h1>
        <p className="text-sm sm:text-base text-[#525252] dark:text-[#A1A1AA]">
          The page you are looking for does not exist or may have moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#4F46E5] dark:bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to TheWeb</span>
        </Link>
      </div>
    </section>
  );
}
