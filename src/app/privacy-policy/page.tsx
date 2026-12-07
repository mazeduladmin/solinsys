import type { Metadata } from "next";
import Link from "next/link";
import { contact, site } from "@/lib/data/site";

export const metadata: Metadata = {
  title: { template: `%s | ${site.name}`, default: "Privacy Policy" },
  description: `How ${site.name} collects, uses, stores and protects personal information submitted through this website.`,
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: `Privacy Policy | ${site.name}`,
    description: `How ${site.name} collects, uses, stores and protects personal information submitted through this website.`,
    url: `${site.url}/privacy-policy`,
    siteName: site.name,
    type: "website",
  },
};

const h2 = "font-display text-xl font-semibold text-navy mt-10 mb-3";
const p = "text-muted leading-relaxed";

export default function PrivacyPolicyPage() {
  return (
    <section className="section-y bg-surface pt-32 md:pt-40">
      <div className="container-x max-w-3xl">
        <span className="eyebrow">Legal</span>

        <h1 className="display-title text-navy mt-4">Privacy Policy</h1>

        <p className={`mt-4 text-sm ${p}`}>Last updated: December 2026</p>

        <p className={`mt-6 rounded-xl border border-line bg-white p-4 text-sm italic ${p}`}>
          Draft template — to be reviewed by legal counsel before publication. Phone and
          office contact details are placeholders pending final confirmation (support
          email: support@solinsys.com).
        </p>

        <Link
          href="/"
          className={`link-underline mt-6 inline-block text-sm text-royal ${p}`}
        >
          ← Back to home
        </Link>

        <article className="mt-4">
          <h2 className={h2}>Overview</h2>
          <p className={p}>
            This policy explains how {site.name} (“we”, “us”) handles personal
            information when you visit this website or contact us through the enquiry
            form. We collect only what we need to respond to you and to operate the
            site, and we do not sell personal information. This document is a general
            description of our current practices and does not create rights beyond
            those provided by applicable data-protection law.
          </p>

          <h2 className={h2}>Information We Collect</h2>
          <p className={p}>
            When you submit the enquiry form, we may collect: your name, email address,
            phone number, company name, the service you are interested in, an
            indicative budget range, and your project description or message. We also
            receive basic technical information that the server logs automatically,
            such as the time of the request and the type of browser used, which we
            use for security and reliability purposes.
          </p>
          <p className={`mt-3 ${p}`}>
            We do not ask for sensitive personal data through this website. Please do
            not include confidential or regulated information in the project
            description field.
          </p>

          <h2 className={h2}>How We Use Information</h2>
          <p className={p}>
            We use the information you provide to: respond to your enquiry and prepare
            a proposal or quotation; communicate with you about a project or service
            you have asked about; maintain basic records of our correspondence; and
            improve the content and performance of this website. We process this data
            on the basis of your request for information, our legitimate interest in
            running our business, or our performance of a contract once one is in
            place.
          </p>

          <h2 className={h2}>Cookies &amp; Analytics</h2>
          <p className={p}>
            This website is designed to work without non-essential cookies. Analytics
            are only enabled if configured — if no analytics provider has been set up
            for this deployment, no analytics cookies or scripts are loaded and no
            behavioural data is collected. If analytics are enabled later, this
            section will be updated to name the provider and describe the data
            collected, and where consent is required it will be requested before any
            such cookies are set.
          </p>

          <h2 className={h2}>Data Sharing</h2>
          <p className={p}>
            We do not sell, rent or trade personal information. We share data only
            with service providers that help us run this website and our business —
            for example hosting, email and form-delivery providers — and only to the
            extent needed for that purpose. These processors are bound by
            confidentiality obligations and are not permitted to use your information
            for their own purposes. We may also disclose information where required
            by law.
          </p>

          <h2 className={h2}>Data Retention</h2>
          <p className={p}>
            Enquiry correspondence is kept only as long as needed to handle your
            request and for a reasonable period afterwards, so we have a record of
            the conversation if you return to it. When information is no longer
            needed we delete it or anonymise it. Server logs are retained for a
            short, defined period for security and debugging purposes.
          </p>

          <h2 className={h2}>Your Rights</h2>
          <p className={p}>
            Subject to applicable law, you may ask us for a copy of the personal
            information we hold about you, request that we correct inaccurate
            information, ask us to delete it, object to or restrict certain
            processing, and withdraw consent where processing is based on consent.
            To exercise any of these rights, contact us using the details below. You
            also have the right to lodge a complaint with your local data-protection
            authority.
          </p>

          <h2 className={h2}>Contact</h2>
          <p className={p}>
            Questions about this policy or about your personal information can be
            directed to:
          </p>
          <ul className={`mt-3 list-disc space-y-1 pl-6 ${p}`}>
            <li>Email: {contact.email}</li>
            <li>Phone: {contact.phone}</li>
            <li>Address: {contact.address}</li>
          </ul>
          <p className={`mt-3 ${p}`}>
            We may update this policy from time to time. The “Last updated” line at
            the top of this page reflects the most recent revision.
          </p>
        </article>
      </div>
    </section>
  );
}
