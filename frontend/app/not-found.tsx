import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Button } from "@/components/ui/Button";
import { RedPenMark } from "@/components/ui/RedPenMark";
import { SERVICES } from "@/content/services";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <Header />
      <main className="flex flex-1 items-center py-20">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-[68ch] border border-rule bg-ivory-raised p-8 sm:p-12">
            <div className="mb-4 flex items-center gap-3">
              <RedPenMark variant="dash" immediate />
              <p className="font-label text-xs uppercase text-ink-soft">404 · Page Not Found</p>
            </div>
            <h1 className="font-display text-[clamp(2rem,1.5rem+2vw,3rem)] leading-[1.1] font-medium text-ink">
              This ledger page does not exist.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              The link may have moved or been mistyped. You can return to the home page, browse our
              eight services, or contact our Bengaluru office directly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/" variant="primary">
                Return home
              </Button>
              <Button href="/services" variant="secondary">
                Browse services ({SERVICES.length})
              </Button>
              <Button href="/contact" variant="link">
                Contact us
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer hasDocuments={false} />
    </div>
  );
}
