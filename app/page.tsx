// app/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { HeroDiagram } from "./hero-diagram";
import {
  AlertTriangleIcon,
  ChecklistIcon,
  ClockIcon,
  GaugeIcon,
  SparkleIcon,
  UnlockIcon,
  UserMinusIcon,
} from "./icons";
import { buildPageMetadata } from "@/lib/seo";
import FaqSection from "@/components/shared/FaqSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Automatoro | Automations for Dental Front Desks",
  description:
    "Automatoro sets up simple automations for dental offices: new-patient intake by phone, recall texts that fill cleaning slots, and after-hours triage and booking.",
  path: "/",
});

const problems = [
  {
    icon: ClockIcon,
    title: "Typing in paper forms",
    body: "New patients print a PDF packet, fill it in by hand, and someone at the front desk types it all in again, insurance card included.",
  },
  {
    icon: UserMinusIcon,
    title: "Patients who drift away",
    body: "Patients who are overdue for a cleaning rarely call on their own. Without a reminder, those chairs stay empty.",
  },
  {
    icon: AlertTriangleIcon,
    title: "Nobody there after hours",
    body: "When the office is closed, a patient with a question or a toothache gets voicemail and often calls the next office instead.",
  },
];

const services = [
  {
    tag: "Intake",
    title: "New-patient intake by phone",
    body: "Patients snap a photo of their insurance card and ID and answer the medical history on their phone. Your front desk gets the details already typed and checked before the patient walks in.",
  },
  {
    tag: "Recall",
    title: "Recall texts that fill cleaning slots",
    body: "A short, friendly text sequence for patients who are overdue for a cleaning. It stops as soon as someone replies or books.",
  },
  {
    tag: "After hours",
    title: "After-hours triage and booking",
    body: "At night and on weekends, patients get an answer by text or on your website. Real emergencies are flagged to the doctor, and everyone else is lined up for your first open slots. Missed calls get a text back.",
  },
];

const steps = [
  {
    title: "1. A free plan for your office",
    body: "We look at how your office works today and send you a one-page plan you can use, whether or not you work with us.",
  },
  {
    title: "2. We set it up",
    body: "If you want it running, we set it up around the tools and phone number you already use. Your team approves anything before it goes to patients.",
  },
  {
    title: "3. You keep control",
    body: "You see what goes out and what comes back. Nothing replaces your front desk; it takes the repetitive part off their plate.",
  },
];

const benefits = [
  {
    icon: GaugeIcon,
    title: "Less retyping at the front desk",
    body: "Patient details arrive typed and checked, so your team spends the time on patients instead of data entry.",
  },
  {
    icon: SparkleIcon,
    title: "Fuller hygiene schedule",
    body: "Overdue patients get a reminder that's easy to answer, so open cleaning slots get filled with people you already know.",
  },
  {
    icon: UnlockIcon,
    title: "Your team stays in charge",
    body: "Messages to patients follow wording you approve. Emergencies always go to a person.",
  },
  {
    icon: ChecklistIcon,
    title: "No new system to learn",
    body: "We work around your current phone line, website and practice software instead of replacing them.",
  },
];

const faqs = [
  {
    question: "Who is Automatoro for?",
    answer:
      "Small and mid-size dental offices where the front desk spends too much time on forms, reminder calls and phone tag, especially offices that close early on Fridays or over the weekend.",
  },
  {
    question: "Do we have to change our practice software?",
    answer:
      "No. We set things up around what you already use. How the details get into your software depends on your system, and we go through that with you before anything is built.",
  },
  {
    question: "What about patient privacy?",
    answer:
      "Patient information is handled with care, only for the job it's needed for, and we walk you through where data goes before anything goes live. Recall texts only go to patients who agreed to receive texts from your office.",
  },
  {
    question: "Does this replace my front desk?",
    answer:
      "No. It takes the repetitive part off their plate: retyping forms, chasing overdue patients, answering the same questions after hours. People still handle the patients.",
  },
  {
    question: "How do we start?",
    answer:
      "Send a short message through the contact page or email youssef@automatoro.com. We start with a free one-page plan for your office.",
  },
];

export default function Home() {
  return (
    <main className="flex w-full max-w-5xl flex-col gap-20 px-6 py-16 sm:gap-24 sm:px-8 sm:py-24 lg:px-12">
      {/* Hero */}
      <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary sm:text-sm">
            For Dental Offices
          </span>
          <h1 className="mb-5 text-4xl font-semibold leading-[1.1] tracking-tight text-on-surface sm:text-5xl md:text-6xl">
            Simple automations for <span className="text-primary">dental front desks.</span>
          </h1>
          <p className="mb-8 max-w-lg text-lg leading-8 text-on-surface-variant sm:text-xl sm:leading-9">
            New-patient forms that arrive already typed, recall texts that fill cleaning
            slots, and an answer for patients when your office is closed.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="cursor-pointer rounded-full bg-primary-container px-8 py-4 text-lg font-medium text-on-primary-container transition-transform hover:scale-[1.02] active:scale-95"
            >
              Get a free plan for your office
            </Link>
            <Link
              href="/services"
              className="cursor-pointer rounded-full border border-outline-variant px-8 py-4 text-lg font-medium text-on-surface transition-colors hover:bg-surface-container-low"
            >
              See what we set up
            </Link>
          </div>
        </div>
        <div className="relative rounded-xl border border-outline-variant/40 bg-surface-container-lowest p-6">
          <HeroDiagram />
        </div>
      </section>

      {/* Problem */}
      <section className="flex flex-col gap-10">
        <div>
          <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-primary sm:text-sm">
            The Problem
          </h2>
          <h3 className="text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
            Your front desk does the same work twice.
          </h3>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {problems.map((item) => (
            <div
              key={item.title}
              className="group rounded-xl border border-outline-variant/30 p-6 transition-colors hover:bg-surface-container-low sm:p-8"
            >
              <item.icon className="mb-4 h-8 w-8 text-on-surface-variant transition-colors group-hover:text-primary" />
              <h4 className="mb-2 text-xl font-medium text-on-surface">{item.title}</h4>
              <p className="text-lg leading-7 text-on-surface-variant">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="flex flex-col gap-10">
        <div>
          <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-primary sm:text-sm">
            What We Set Up
          </h2>
          <h3 className="text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
            Three automations, each built around your office.
          </h3>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-outline-variant/30 bg-surface-container-low p-6 sm:p-8"
            >
              <span className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary sm:text-sm">
                {item.tag}
              </span>
              <h4 className="mb-2 text-xl font-medium text-on-surface">{item.title}</h4>
              <p className="text-lg leading-7 text-on-surface-variant">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="flex flex-col gap-10 rounded-2xl border border-outline-variant/30 bg-surface-container-low p-8 sm:p-12">
        <div className="text-center">
          <h2 className="mb-2 font-mono text-xs uppercase tracking-widest text-primary sm:text-sm">
            How It Works
          </h2>
          <h3 className="text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
            It starts with a free plan.
          </h3>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.title}>
              <h4 className="mb-2 text-xl font-medium text-on-surface">{step.title}</h4>
              <p className="text-lg leading-7 text-on-surface-variant">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="flex flex-col gap-10">
        <div className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
          {benefits.map((item) => (
            <div key={item.title} className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-surface-container-highest sm:h-14 sm:w-14">
                <item.icon className="h-5 w-5 text-primary sm:h-6 sm:w-6" />
              </div>
              <div>
                <h4 className="mb-1 text-xl font-medium text-on-surface">{item.title}</h4>
                <p className="text-lg leading-7 text-on-surface-variant">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <FaqSection faqs={faqs} />

      {/* CTA */}
      <section className="relative flex flex-col items-center gap-4 overflow-hidden rounded-3xl border border-outline-variant/30 bg-surface-container p-8 text-center sm:p-12 md:p-16 lg:p-20">
        <h2 className="text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl md:text-5xl">
          Want a free plan for your office?
        </h2>
        <p className="max-w-xl text-lg leading-8 text-on-surface-variant sm:text-xl">
          Tell us your office name and what takes the most time at your front desk. We&apos;ll send
          you a one-page plan, free, yours either way.
        </p>
        <Link
          href="/contact"
          className="mt-2 cursor-pointer rounded-full bg-primary-container px-10 py-4 text-lg font-medium text-on-primary-container shadow-lg transition-transform hover:scale-[1.02]"
        >
          Get my free plan
        </Link>
      </section>
    </main>
  );
}
