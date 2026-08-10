import { getSiteContent } from "@/lib/data/public";
import { SiteContentForm } from "@/components/admin/SiteContentForm";

export default async function AdminCmsPage() {
  const [hero, contact] = await Promise.all([
    getSiteContent("hero"),
    getSiteContent("contact"),
  ]);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl text-white">Site content</h1>
        <p className="mt-1 text-sm text-neutral-400">
          Edit homepage copy and contact details without a code change.
        </p>
      </div>

      <SiteContentForm
        contentKey="hero"
        title="Hero section"
        fields={[
          { name: "title", label: "Headline" },
          { name: "subtitle", label: "Subtitle", multiline: true },
        ]}
        initialValue={(hero as Record<string, string>) ?? {}}
      />

      <SiteContentForm
        contentKey="contact"
        title="Contact details"
        fields={[
          { name: "email", label: "Email" },
          { name: "phone", label: "Phone" },
          { name: "address", label: "Address", multiline: true },
        ]}
        initialValue={(contact as Record<string, string>) ?? {}}
      />
    </div>
  );
}
