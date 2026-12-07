import type { Metadata } from "next";
import Link from "next/link";
import { contact, site } from "@/lib/data/site";

export const metadata: Metadata = {
  title: { template: `%s | ${site.name}`, default: "Terms of Service" },
  description: `The terms that apply when engaging ${site.name} for software, web, mobile and IT consulting services.`,
  alternates: { canonical: "/terms-of-service" },
  openGraph: {
    title: `Terms of Service | ${site.name}`,
    description: `The terms that apply when engaging ${site.name} for software, web, mobile and IT consulting services.`,
    url: `${site.url}/terms-of-service`,
    siteName: site.name,
    type: "website",
  },
};

const h2 = "font-display text-xl font-semibold text-navy mt-10 mb-3";
const p = "text-muted leading-relaxed";

export default function TermsOfServicePage() {
  return (
    <section className="section-y bg-surface pt-32 md:pt-40">
      <div className="container-x max-w-3xl">
        <span className="eyebrow">Legal</span>

        <h1 className="display-title text-navy mt-4">Terms of Service</h1>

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
          <h2 className={h2}>Acceptance</h2>
          <p className={p}>
            These terms describe the general conditions under which {site.name}
            (“we”, “us”) provides its services and operate this website. By using
            this website you agree to these terms as they apply to website use. For
            any specific engagement, the terms of the signed proposal, statement of
            work or master services agreement between you and us take precedence
            over this general document. If you do not agree with these terms, please
            do not use this website.
          </p>

          <h2 className={h2}>Our Services</h2>
          <p className={p}>
            We provide software and technology services, which may include: custom
            software development; web application and website development; mobile
            application development for Android, iOS and cross-platform targets;
            user interface and UX design; IT consulting, infrastructure and systems
            integration advice; and digital-transformation work such as process
            automation and data platforms. The precise scope, deliverables, timeline
            and price of any engagement are defined in the individual proposal or
            contract agreed with the client.
          </p>

          <h2 className={h2}>Client Responsibilities</h2>
          <p className={p}>
            Clients are responsible for providing accurate and timely information,
            materials, credentials and feedback needed to complete the work; for
            ensuring that content, data and specifications they supply do not
            infringe third-party rights; for designating a decision-maker who can
            approve deliverables; and for obtaining any internal approvals,
            licences or consents that are their own responsibility. Delays or
            inaccuracies in client inputs may affect the schedule and cost of an
            engagement.
          </p>

          <h2 className={h2}>Project Scope &amp; Change Control</h2>
          <p className={p}>
            Each engagement begins with an agreed scope. Requests that fall outside
            that scope are handled through a change-control process: we assess the
            impact on timeline and cost, and work proceeds on the change only after
            the client approves the revised scope, schedule and pricing in writing.
            Assumptions, dependencies and exclusions are recorded in the proposal so
            that both sides share the same expectation of what is included.
          </p>

          <h2 className={h2}>Intellectual Property</h2>
          <p className={p}>
            Ownership of intellectual property — including source code, designs,
            documentation and any pre-existing materials — is defined per contract.
            The specific terms for each engagement (for example, when ownership
            transfers, what licence the client receives, and which background
            technologies remain ours) are set out in the individual agreement and
            differ from project to project. Nothing on this website transfers any
            intellectual property rights to you.
          </p>

          <h2 className={h2}>Payment Terms</h2>
          <p className={p}>
            Fees, currencies, invoicing schedules and payment deadlines are as
            agreed in the proposal for each engagement. Unless the proposal states
            otherwise, invoices are payable within the period shown on the invoice.
            Taxes, duties and third-party costs (such as hosting, domains, licences
            or app-store fees) are charged separately where applicable. Late
            payments may pause work on an engagement until the account is brought
            up to date.
          </p>

          <h2 className={h2}>Warranties &amp; Support</h2>
          <p className={p}>
            Warranties and support obligations are as defined in the individual
            agreement for each engagement. These typically cover correction of
            defects in delivered work for an agreed period and describe the support
            channels, response times and scope of post-launch assistance. Any
            warranty does not cover issues caused by modifications made by others,
            misuse, or third-party services and infrastructure outside our control,
            unless the agreement states otherwise.
          </p>

          <h2 className={h2}>Limitation of Liability</h2>
          <p className={p}>
            To the maximum extent permitted by applicable law, neither party is
            liable to the other for indirect, incidental or consequential losses,
            including loss of profit, revenue, data or business opportunity, arising
            out of or related to these terms or any engagement. Any aggregate
            liability is limited as set out in the applicable contract between the
            parties. Nothing in these terms excludes liability that cannot be
            excluded under applicable law. These limitations apply generally and do
            not replace any specific terms agreed in an individual contract.
          </p>

          <h2 className={h2}>Governing Law</h2>
          <p className={p}>
            These terms, and any dispute arising out of them or out of the use of
            this website, are governed by the laws of [jurisdiction to be
            confirmed]. The courts of that jurisdiction will have exclusive
            competence to hear any such dispute, subject to any mandatory
            consumer-protection rules that may apply.
          </p>

          <h2 className={h2}>Contact</h2>
          <p className={p}>
            Questions about these terms can be directed to:
          </p>
          <ul className={`mt-3 list-disc space-y-1 pl-6 ${p}`}>
            <li>Email: {contact.email}</li>
            <li>Phone: {contact.phone}</li>
            <li>Address: {contact.address}</li>
          </ul>
          <p className={`mt-3 ${p}`}>
            We may revise these terms from time to time. The “Last updated” line at
            the top of this page reflects the most recent revision.
          </p>
        </article>
      </div>
    </section>
  );
}
