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
    "How Vistarix Consulting Services handles personal details shared directly by phone, WhatsApp, or email and operates without tracking cookies.",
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
          <strong>Owner Review Note:</strong> This policy draft reflects the current operation of
          this website and is marked for final business-owner and legal review prior to public
          launch.
        </div>

        <Prose>
          <h2>1. Information handling on this website</h2>
          <p>
            Our public website provides informational service guides, blog articles, and reference
            documents. It does not include web contact forms, public user accounts, or advertising
            and cross-site tracking cookies.
          </p>
          <p>
            If you choose to reach out via the direct telephone link, WhatsApp link, or email
            address listed on this website, your communication takes place directly through your
            phone carrier, WhatsApp, or email client. Any contact details, business particulars, or
            messages you share are received voluntarily to respond to your request.
          </p>

          <h2>2. Why we use your information</h2>
          <p>
            Information shared with us by phone, WhatsApp, or email is processed solely to respond
            to your enquiry, discuss your accounting, taxation, or compliance requirements, and
            prepare a written engagement scope. We do not sell, rent, or trade your personal data.
          </p>

          <h2>3. Who can access your data</h2>
          <p>
            Information shared with {SITE_CONFIG.name} is accessible only to authorised personnel
            handling client communications and service engagements. Standard communication platforms
            you initiate contact through (such as email or WhatsApp) and our cloud hosting services
            operate under their respective security controls.
          </p>

          <h2>4. How long we retain records</h2>
          <p>
            We retain communication and client engagement records only for as long as necessary to
            follow up on your enquiry, maintain records of active or prospective written
            engagements, or comply with applicable business record-keeping obligations. Enquiries
            that do not proceed are reviewed periodically and removed.
          </p>

          <h2>5. Your rights and how to request deletion</h2>
          <p>
            Under India’s Digital Personal Data Protection Act, 2023, you may request access to,
            correction of, or erasure of personal data shared with us, or withdraw your consent for
            future communication.
          </p>
          <p>
            To exercise any of these rights or request deletion of your contact records, write to{" "}
            <a href={SITE_CONFIG.email.href}>{SITE_CONFIG.email.address}</a> or call{" "}
            <a href={SITE_CONFIG.phone.href}>{SITE_CONFIG.phone.display}</a> for verification.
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
