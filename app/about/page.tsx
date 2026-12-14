// app/about/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Automatoro",
  description:
    "Automatoro sets up simple automations for dental front desks. Founded by Youssef El Beqqal: you talk directly to the person who builds your setup.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="flex w-full max-w-3xl flex-col gap-10 px-6 py-16 sm:py-24 lg:px-12">
      <div>
        <h1 className="mb-4 text-4xl font-semibold tracking-tight text-on-surface sm:text-5xl">
          About Automatoro
        </h1>
        <p className="text-lg leading-8 text-on-surface-variant">
          Automatoro sets up simple automations for dental front desks. It was founded by
          Youssef El Beqqal, a software engineer, after seeing how much of a front desk&apos;s day
          goes to the same tasks: retyping paper forms, calling patients who are overdue for a
          cleaning, and catching up on calls that came in while the office was closed.
        </p>
      </div>

      <section>
        <h2 className="mb-3 text-2xl font-medium text-on-surface">What we believe</h2>
        <p className="text-lg leading-7 text-on-surface-variant">
          A dental office doesn&apos;t need a big new system. It needs the repetitive part of the
          front desk handled, with people still in charge of patients. Every automation we set
          up uses wording your team approves, and anything urgent always goes to a person.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-2xl font-medium text-on-surface">How we work</h2>
        <p className="text-lg leading-7 text-on-surface-variant">
          Automatoro is small on purpose. There are no account managers and no handoffs: you
          talk to the person who plans your setup and builds it. We start with a free one-page
          plan for your office, and you decide from there.
        </p>
      </section>

      <section>
        <h2 className="mb-3 text-2xl font-medium text-on-surface">What we set up</h2>
        <p className="text-lg leading-7 text-on-surface-variant">
          New-patient intake by phone, recall texts for overdue patients, and after-hours
          triage and booking.{" "}
          <Link href="/services" className="font-medium text-primary underline hover:opacity-80">
            See how each one works
          </Link>
          .
        </p>
      </section>

      <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-low p-8 text-center">
        <p className="mb-4 text-lg text-on-surface-variant">
          Want to see what this would look like for your office?
        </p>
        <Link
          href="/contact"
          className="cursor-pointer rounded-full bg-primary-container px-8 py-4 text-lg font-medium text-on-primary-container transition-transform hover:scale-[1.02]"
        >
          Get a free plan
        </Link>
      </div>
    </main>
  );
}
