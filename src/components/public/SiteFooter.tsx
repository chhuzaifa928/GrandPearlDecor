import Link from "next/link";

interface ContactInfo {
  email?: string;
  phone?: string;
  address?: string;
}

const DEFAULT_CONTACT: ContactInfo = {
  email: "hello@grandpearldecor.com",
  phone: "+92 300 0000000",
};

export function SiteFooter({ contact }: { contact?: ContactInfo | null }) {
  const info = { ...DEFAULT_CONTACT, ...contact };

  return (
    <footer className="mt-auto border-t border-neutral-200 bg-pearl">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.jpg" alt="Grand Pearl Decor" className="h-9 w-9 rounded-full object-cover" />
              <p className="font-display text-lg text-neutral-900">Grand Pearl Decor</p>
            </div>
            <p className="mt-2 text-sm text-neutral-600">
              Bespoke event decor for every celebration.
            </p>
          </div>
          <div className="text-sm text-neutral-600">
            <p className="font-medium text-neutral-900">Contact</p>
            {info.email && <p className="mt-2">{info.email}</p>}
            {info.phone && <p>{info.phone}</p>}
            {info.address && <p>{info.address}</p>}
          </div>
          <div className="text-sm text-neutral-600">
            <p className="font-medium text-neutral-900">Follow</p>
            <p className="mt-2">Instagram · Facebook</p>
            <Link href="/leave-a-review" className="mt-2 inline-block text-gold-dark hover:underline">
              Leave a review
            </Link>
          </div>
        </div>
        <p className="mt-8 text-xs text-neutral-500">
          &copy; {new Date().getFullYear()} Grand Pearl Decor. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
