import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { Prose } from "@/components/ui/Prose";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Vistarix Consulting Services collects, processes, stores, and deletes personal data submitted through consultation enquiries.",
  path: "/privacy-policy",
  eyebrow: "PRIVACY POLICY",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <section className="mx-auto max-w-[1200px] px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-24">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />

        <SectionHeading
          as="h1"
          immediate
          eyebrow="DATA PROTECTION & PRIVACY"
          title="Privacy Policy"
          description="Prepared with India’s Digital Personal Data Protection Act, 2023 in mind."
          className="mb-10"
        />

        <div className="mb-10 max-w-[68ch] border border-rule border-l-4 border-l-brass bg-ivory-raised p-5 text-sm leading-relaxed text-ink">
          <strong>Owner Review Note:</strong> This policy draft reflects the technical operation of
          this website and is marked for final business-owner and legal review prior to public
          launch.
        </div>

        <Prose>
          <h2>1. What personal data we collect</h2>
          <p>
            When you submit a consultation enquiry through our website, we collect only the details
            you provide in the form:
          </p>
          <ul>
            <li>Full name</li>
            <li>Company name (if provided)</li>
            <li>Phone number and email address</li>
            <li>The service category you select and the contents of your message</li>
            <li>Timestamp recording your consent checkbox confirmation</li>
          </ul>
          <p>
            To prevent spam and automated abuse, our server also computes a one-way cryptographic
            hash of the submitting network address (we never store raw IP addresses) and records the
            browser user-agent string. Public pages on this website do not require sign-in and do
            not set advertising or tracking cookies.
          </p>

          <h2>2. Why we collect this information</h2>
          <p>
            Your information is processed solely to respond to your enquiry, discuss your
            accounting, taxation, or compliance requirements, prepare a written engagement scope,
            and protect our enquiry form against automated spam. We do not sell, rent, or trade your
            personal data.
          </p>

          <h2>3. Who can access your data</h2>
          <p>
            Submitted enquiries are stored securely in our application database and forwarded to{" "}
            {SITE_CONFIG.name} personnel authorised to respond to business enquiries. Essential
            infrastructure providers (cloud hosting, database storage, transactional email delivery,
            and bot verification) process data strictly as required to deliver the enquiry to our
            office.
          </p>

          <h2>4. How long we retain records</h2>
          <p>
            We retain consultation enquiry records only for as long as necessary to follow up on
            your request, maintain records of active or prospective written engagements, or comply
            with applicable business record-keeping obligations. Enquiries that do not proceed are
            reviewed periodically and removed.
          </p>

          <h2>5. Your rights and how to request deletion</h2>
          <p>
            Under India’s Digital Personal Data Protection Act, 2023, you may request access to,
            correction of, or erasure of the personal data you submitted through this website, or
            withdraw your consent for future contact.
          </p>
          <p>
            To exercise any of these rights or request deletion of your enquiry record, write to{" "}
            <a href={SITE_CONFIG.email.href}>{SITE_CONFIG.email.address}</a> from the email address
            used in your enquiry (or call {SITE_CONFIG.phone.display} for verification).
          </p>

          <h2>6. Contact details for privacy requests</h2>
          <p>
            <strong>{SITE_CONFIG.name}</strong>
            <br />
            {SITE_CONFIG.address.full}
            <br />
            Email: <a href={SITE_CONFIG.email.href}>{SITE_CONFIG.email.address}</a>
            <br />
            Phone: <a href={SITE_CONFIG.phone.href}>{SITE_CONFIG.phone.display}</a>
          </p>
        </Prose>
      </section>
    </>
  );
}
