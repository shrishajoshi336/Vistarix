import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { Prose } from "@/components/ui/Prose";
import { HeroChoreography } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Vistarix Consulting Services handles personal details shared by phone, WhatsApp, or email and manages website analytics.",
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
      <section className="mx-auto max-w-[1240px] px-4 pt-6 pb-20 sm:px-8 sm:pb-24">
        <div className="mb-4">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
        </div>

        <HeroChoreography>
          <div
            data-gsap="hero-title"
            className="mb-8 overflow-hidden rounded-[24px] bg-ink px-6 py-8 text-ivory shadow-lg sm:px-10 sm:py-10"
          >
            <SectionHeading
              as="h1"
              tone="ink"
              immediate
              title="Privacy Policy"
              description="Prepared with India’s Digital Personal Data Protection Act, 2023 in mind."
            />
          </div>

          <div
            data-gsap="hero-copy"
            className="card-elevated rounded-2xl border border-rule bg-ivory-raised p-6 sm:p-10"
          >
            <Prose>
              <h2>1. Information handling on this website</h2>
              <p>
                Our public website provides informational service guides, blog articles, and
                reference documents. It does not include web contact forms or public user accounts.
                Aggregate, cookie-free page view counts are measured via Vercel Web Analytics, and
                Google Tag Manager may be used to manage aggregate analytics and enquiry link click
                measurement. Tags configured through Google Tag Manager may use analytics storage or
                browser cookies in accordance with Google’s privacy policies; you can manage or
                clear cookies in your browser settings at any time.
              </p>
              <p>
                If you choose to reach out via the direct telephone link, WhatsApp link, or email
                address listed on this website, your communication takes place directly through your
                phone carrier, WhatsApp, or email client. Any contact details, business particulars,
                or messages you share are received voluntarily to respond to your request.
              </p>

              <h2>2. Why we use your information</h2>
              <p>
                Information shared with us by phone, WhatsApp, or email is processed solely to
                respond to your enquiry, discuss your accounting, taxation, or compliance
                requirements, and prepare a written engagement scope. We do not sell, rent, or trade
                your personal data.
              </p>

              <h2>3. Who can access your data</h2>
              <p>
                Information shared with {SITE_CONFIG.name} is accessible only to authorised
                personnel handling client communications and service engagements. Standard
                communication platforms you initiate contact through (such as email or WhatsApp) and
                our cloud hosting services operate under their respective security controls.
              </p>

              <h2>4. How long we retain records</h2>
              <p>
                We retain communication and client engagement records only for as long as necessary
                to follow up on your enquiry, maintain records of active or prospective written
                engagements, or comply with applicable business record-keeping obligations.
                Enquiries that do not proceed are reviewed periodically and removed.
              </p>

              <h2>5. Your rights and how to request deletion</h2>
              <p>
                Under India’s Digital Personal Data Protection Act, 2023, you may request access to,
                correction of, or erasure of personal data shared with us, or withdraw your consent
                for future communication.
              </p>
              <p>
                To exercise any of these rights or request deletion of your contact records, write
                to <a href={SITE_CONFIG.email.href}>{SITE_CONFIG.email.address}</a> or call{" "}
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
          </div>
        </HeroChoreography>
      </section>
    </>
  );
}
