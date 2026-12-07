import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Container, H1, H2, PrimaryCta } from "@/components/home/ui";
import { careersEmail, openJobs } from "@/lib/jobs";
import { pageMetadata } from "@/lib/page-metadata";

type JobPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return openJobs.map(({ slug }) => ({ slug }));
}

async function getJob(params: JobPageProps["params"]) {
  const { slug } = await params;
  const job = openJobs.find((posting) => posting.slug === slug);
  if (!job) notFound();
  return job;
}

export async function generateMetadata({ params }: JobPageProps) {
  const job = await getJob(params);
  return pageMetadata(job.title, job.summary, `/careers/${job.slug}`);
}

export default async function JobPage({ params }: JobPageProps) {
  const job = await getJob(params);
  const applicationHref = `mailto:${careersEmail}?subject=${encodeURIComponent(job.title)}`;

  return (
    <main className="grow">
      <div className="border-b border-gray-200 bg-paper">
        <Container className="pb-14 pt-8 sm:pb-20 sm:pt-12">
          <Breadcrumbs items={[{ label: "Careers", href: "/careers" }, { label: job.title }]} />
          <h1 className={`mt-6 ${H1}`}>{job.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">{job.summary}</p>
          <ul aria-label="Job details" className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
            {[job.employment, job.location, job.pay].filter(Boolean).map((detail) => (
              <li key={detail} className="rounded-full border border-gray-200 bg-white px-4 py-2">{detail}</li>
            ))}
          </ul>
        </Container>
      </div>
      <Container className="grid gap-8 py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 lg:py-18">
        <section
          aria-labelledby="apply-heading"
          className="rounded-2xl border border-gray-200 bg-paper p-6 sm:p-8 lg:order-last lg:self-start"
        >
          <h2 id="apply-heading" className="font-display text-2xl font-semibold">How to apply</h2>
          <p className="mt-3 leading-relaxed text-gray-700">{job.application}</p>
          <PrimaryCta href={applicationHref} icon="arrow" size="sm" className="mt-5 min-h-11 shadow-none">
            Apply by email
          </PrimaryCta>
          <p className="mt-4 text-sm leading-relaxed text-gray-700">
            You can also copy the address into your email app.
            <br />
            <a href={applicationHref} className="break-words font-semibold text-primary underline underline-offset-4">
              {careersEmail}
            </a>
          </p>
          {job.screeningQuestions && (
            <>
              <h3 className="mt-6 font-display text-lg font-semibold">Application questions</h3>
              <p className="mt-2 text-sm text-gray-700">Include a yes or no answer to each question in your email.</p>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-relaxed text-gray-700 marker:text-primary">
                {job.screeningQuestions.map((question) => <li key={question}>{question}</li>)}
              </ul>
            </>
          )}
        </section>
        <div className="max-w-3xl space-y-10">
          <section aria-labelledby="job-schedule-heading">
            <h2 id="job-schedule-heading" className={H2}>Schedule</h2>
            <p className="mt-4 leading-relaxed text-gray-700">{job.schedule}</p>
          </section>
          {job.sections.map(({ heading, items }) => (
            <section key={heading}>
              <h2 className={H2}>{heading}</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-gray-700 marker:text-primary">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </main>
  );
}
