import { FileText, Phone } from "lucide-react";
import { site } from "@/lib/site";

/** Phone-only action bar. The footer has pb-28 below md so its last line clears this bar. */
export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-[1fr_auto] gap-2 border-t border-gray-200 bg-white/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] backdrop-blur md:hidden">
      <a
        href={site.phone.href}
        className="flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary text-sm font-semibold text-white shadow-lg shadow-primary/25 sm:text-base"
      >
        <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
        Call {site.phone.display}
      </a>
      <a href="/#quote" className="flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-gray-200 px-4 font-semibold text-night">
        <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
        Quote
      </a>
    </div>
  );
}
