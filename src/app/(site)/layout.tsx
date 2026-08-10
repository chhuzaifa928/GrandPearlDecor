import { SiteHeader } from "@/components/public/SiteHeader";
import { SiteFooter } from "@/components/public/SiteFooter";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";
import { getSiteContent } from "@/lib/data/public";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const contact = await getSiteContent("contact");
  const phone = (contact as Record<string, string> | null)?.phone ?? "03315514611";

  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter contact={contact as Record<string, string> | null} />
      <WhatsAppButton phone={phone} />
    </>
  );
}
