// app/services/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangleIcon, ChecklistIcon, ClockIcon } from "@/app/icons";
import { buildPageMetadata } from "@/lib/seo";
import FaqSection from "@/components/shared/FaqSection";

const faqs = [
  {
    question: "Do we have to pick all three?",
    answer:
      "No. Most offices start with the one that costs them the most time today. The free plan helps you see which one that is.",
  },
  {
    question: "Who writes the messages patients receive?",
    answer:
      "We draft them in plain, friendly language and your team approves the wording before anything goes out. You can change it any time.",
  },
  {
    question: "What happens with real emergencies after hours?",
    answer:
      "They are flagged to the doctor or whoever you choose, right away, with the patient's answers. The flow never tries to handle an emergency on its own.",
  },
  {
    question: "How long does it take to go live?",
    answer:
      "It depends on your office and your tools. We agree on the scope and timeline together before anything is built.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "Dental Front Desk Automation: Intake, Recall, After Hours",
  description:
    "New-patient intake by phone, recall texts for overdue patients, and after-hours triage and booking for dental offices. Start with a free one-page plan.",
  path: "/services",
});

const services = [
  {
    icon: ClockIcon,
    tag: "Intake",
    title: "New-patient intake by phone",
    today:
      "New patients download a PDF packet, fill it in by hand, and someone types it all in again, including the insurance card.",
    withUs: [
      "When the appointment is booked, the patient gets a link by text.",
      "They snap a photo of their insurance card and ID, and answer the medical history on their phone.",
      "Missing or unclear fields are caught right away, so the patient can fix them before the visit.",
      "Your front desk gets one clean summary per patient before they walk in.",
    ],
  },
  {
    icon: ChecklistIcon,
    tag: "Recall",
    title: "Recall texts that fill cleaning slots",
    today:
      "Patients who are overdue for a cleaning rarely call on their own, and reminder calls take time nobody has.",
    withUs: [
      "A short sequence of three friendly texts, a few days apart.",
      "Patients answer YES, pick a day, or say LATER.",
      "It stops as soon as someone replies or books, and honors STOP right away.",
      "Only patients who agreed to receive texts from your office are contacted.",
    ],
  },
  {
    icon: AlertTriangleIcon,
    tag: "After hours",
    title: "After-hours triage and booking",
    today:
      "When the office is closed, patients get voicemail. Someone in pain often calls the next office, and someone who wanted a cleaning forgets to call back.",
    withUs: [
      "Patients get an instant reply by text or on your website, any time.",
      "A few short questions sort real emergencies from everything else.",
      "Emergencies are flagged to the doctor right away; everyone else is lined up for your first open slots.",
      "Missed calls during the day get a text back, so the caller doesn't move on.",
    ],
  },
];

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Automatoro",
    url: "https://www.automatoro.com/services",
    description:
      "Automations for dental front desks: new-patient intake by phone, recall texts, and after-hours triage and booking.",
    provider: {
      "@type": "Organization",
      name: "Automatoro",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Dental Front Desk Automations",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.today,
        },
      })),
    },
  };

  return (
    <main className="flex w-full max-w-5xl flex-col gap-16 px-6 py-16 sm:gap-20 sm:px-8 sm:py-24 lg:px-12">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="text-center">
        <h1 className="mb-4 text-4xl font-semibold tracking-tight text-on-surface sm:text-5xl">
          What we set up for dental offices.
        </h1>
        <p className="mx-auto max-w-2xl text-lg leading-8 text-on-surface-variant sm:text-xl">
          Three automations that take repetitive work off your front desk. Each one is built
          around the phone line, website and software your office already uses, and your team
          approves anything that goes to patients.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {services.map((s) => (
          <section
            key={s.title}
            className="rounded-2xl border border-outline-variant/30 bg-surface-container-low p-6 sm:p-8 md:p-10"
          >
            <div className="mb-6 flex items-center gap-4">
              <s.icon className="h-8 w-8 text-primary" />
              <div>
                <span className="mb-1 inline-block rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary sm:text-sm">
                  {s.tag}
                </span>
                <h2 className="text-2xl font-medium text-on-surface">{s.title}</h2>
              </div>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="mb-2 font-mono text-xs uppercase tracking-widest text-on-surface-variant">
                  Today
                </h3>
                <p className="text-lg leading-7 text-on-surface-variant">{s.today}</p>
              </div>
              <div>
                <h3 className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">
                  With Automatoro
                </h3>
                <ul className="list-disc space-y-2 pl-5 text-lg leading-7 text-on-surface-variant">
                  {s.withUs.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>

      <FaqSection faqs={faqs} />

      <div className="flex flex-col items-center gap-4 rounded-2xl border border-outline-variant/30 bg-surface-container p-8 text-center sm:p-12">
        <h2 className="text-2xl font-semibold text-on-surface sm:text-3xl">
          Not sure where to start?
        </h2>
        <p className="max-w-xl text-lg leading-8 text-on-surface-variant">
          We&apos;ll send you a free one-page plan for your office, yours either way.
        </p>
        <Link
          href="/contact"
          className="mt-2 cursor-pointer rounded-full bg-primary-container px-8 py-4 text-lg font-medium text-on-primary-container transition-transform hover:scale-[1.02]"
        >
          Get my free plan
        </Link>
      </div>
    </main>
  );
}
