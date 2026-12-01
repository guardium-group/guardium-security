import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/home/ui";

/** Facts already published on guardiumsecurity.com. Don't add a credential here that the business hasn't confirmed. */
const credentials = [
  "Licensed security officers",
  "First Aid Level C + CPR/AED",
  "ABST-trained",
  "60+ active guards",
  "10+ daily vehicle patrols",
  "24/7 dispatch",
];

/** Thin band under the hero so the trust signals sit above the fold, in plain server-rendered text. */
export function CredentialsStrip() {
  return (
    <section aria-label="Credentials" className="border-t border-white/10 bg-night text-white">
      <Container className="py-6">
        <ul className="grid grid-cols-1 gap-x-8 gap-y-3 min-[420px]:grid-cols-2 md:grid-cols-3 xl:flex xl:flex-wrap xl:justify-between">
          {credentials.map((c) => (
            <li key={c} className="flex items-center gap-2.5 text-sm font-semibold text-white/85">
              <ShieldCheck className="h-4 w-4 shrink-0 text-red-on-dark" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
