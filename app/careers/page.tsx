import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container, H1, H2, H3 } from "@/components/home/ui";
import { openJobs } from "@/lib/jobs";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "Careers",
  "Explore open Guardium Security roles and learn how to apply.",
  "/careers",
);

export default function CareersPage() {
  return (
    <main className="grow">
      <div className="border-b border-gray-200 bg-paper">
        <Container className="pb-14 pt-8 sm:pb-20 sm:pt-12">
          <Breadcrumbs items={[{ label: "Careers" }]} />
          <h1 className={`mt-6 ${H1}`}>Careers at Guardium Security</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">
            Join a team that helps keep workplaces, events and residential communities safe.
            Explore our current openings and apply by email.
          </p>
        </Container>
      </div>
      <section aria-labelledby="open-positions" className="py-14 sm:py-20">
        <Container>
          <h2 id="open-positions" className={H2}>Open positions</h2>
          {openJobs.length > 0 ? (
            <ul className="mt-8 grid gap-5 md:grid-cols-2">
              {openJobs.map((job) => (
                <li key={job.slug} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                  <p className="mb-3 text-sm font-semibold text-primary">
                    {[job.employment, job.location, job.pay].filter(Boolean).join(" · ")}
                  </p>
                  <h3 className={H3}>{job.title}</h3>
                  <p className="mt-3 mb-6 grow text-gray-600">{job.summary}</p>
                  <Link
                    href={`/careers/${job.slug}`}
                    aria-label={`View job details for ${job.title}`}
                    className="inline-flex min-h-11 items-center gap-2 self-start rounded-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    View job details <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 text-gray-600">There are no open positions at the moment. Please check back for new postings.</p>
          )}
        </Container>
      </section>
    </main>
  );
}
