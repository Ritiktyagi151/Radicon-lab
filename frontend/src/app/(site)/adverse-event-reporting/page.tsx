import type { Metadata } from 'next'
import Image from 'next/image'
import { Download, Mail, MapPin, Phone } from 'lucide-react'
import { reportingContact as contact } from './contact'

export const metadata: Metadata = {
  title: 'AE Reporting | Radicon Laboratories',
  description: 'Learn when and how to report a suspected adverse event to Radicon Laboratories. Download the AE form and submit your report by email or post.',
  alternates: { canonical: '/adverse-event-reporting' },
}

const commitments = [
  ['commitment', 'Your Safety, Our Commitment', 'Radicon goes beyond manufacturing medicines to protect the people who take them.'],
  ['monitoring', 'Vigilance Before Harm Happens', 'We continuously monitor safety data to identify rare or unexpected adverse events early.'],
  ['experience', 'Experience Matters', 'Sharing your experience helps improve medicine safety and protect patients worldwide.'],
]

const reporters = [
  ['patient', 'Patients', 'Describe symptoms, side effects or unexpected changes in your health during or after treatment.'],
  ['caregiver', 'Caregivers', 'Report changes in health or responses to treatment that you notice while caring for someone.'],
  ['doctor', 'Doctors', 'Assess symptoms, possible causes and seriousness, and report adverse drug reactions or events.'],
  ['nurse', 'Nurses', 'Report potential reactions promptly when monitoring patients during care or infusions.'],
  ['pharmacist', 'Pharmacists', 'Report dispensing issues, drug interactions or side effects that patients mention during consultations.'],
  ['lawyer', 'Lawyers', 'Share safety information from legal inquiries, claims or litigation involving a medicine.'],
  ['healthcare', 'Other healthcare professionals', 'Therapists, technicians and other healthcare professionals can report events observed during patient care.'],
  ['relative', 'Relatives', 'Share firsthand observations of symptoms or changes in a family member’s health during treatment.'],
]

const concerns = [
  ['reactions', 'Unexpected side effects'],
  ['effectiveness', 'Reduced effectiveness'],
  ['errors', 'Medication errors'],
  ['quality', 'Product quality issues'],
  ['unusual', 'Unusual reactions'],
]

const details = [
  ['Reporter', 'Full name or preferred contact name', 'Organization or institution, if applicable', 'Phone or mobile number for follow-up', 'Email address for questions or confirmation'],
  ['Patient', 'Initials or a unique reference code to protect privacy and avoid duplicate reports', 'Age when the event began, age group or date of birth', 'Gender as specified by the patient'],
  ['Event', 'Symptoms, signs, clinical details and seriousness', 'Start date and time, if known', 'Duration or whether the event is ongoing', 'Outcome, if known (recovered, recovering, not recovered or fatal)'],
  ['Suspect Drug', 'Brand or generic name of the medicine, vaccine or health product', 'Strength and dosage form, such as a tablet or injection', 'Dose, frequency and treatment dates, if known', 'How it was given, such as orally, intravenously or topically, if known'],
]

const steps = [
  ['Case documentation', 'We securely record your report in our pharmacovigilance database for tracking and evaluation.'],
  ['Clinical and safety review', 'Our pharmacovigilance specialists and medical experts assess the reported event.'],
  ['Verification and follow-up', 'We may contact you if we need more information to complete the assessment.'],
  ['Regulatory compliance', 'When required, we report cases to the appropriate authorities within regulatory deadlines.'],
  ['Safety signal evaluation', 'We compare reports with other safety data to identify emerging trends and previously unrecognized risks.'],
  ['Continuous safety surveillance', 'The findings help us monitor the benefits and risks of medicines over time.'],
]

const wrap = 'mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8'
const card = 'overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-all duration-300 hover:shadow-lg motion-safe:hover:-translate-y-1'
const eyebrow = 'text-sm font-black uppercase tracking-[0.22em] text-brand-600'
const title = 'mt-3 text-3xl font-black leading-tight sm:text-4xl'
const copy = 'mt-3 leading-7 text-slate-600'
const bullets = 'mt-4 list-disc space-y-3 pl-5 leading-7 text-slate-600 marker:text-emerald-600'

function DownloadForm() {
  return (
    <a href="/pdf/ae-reporting-form.pdf" download className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-black uppercase tracking-wide text-white shadow-sm transition hover:bg-brand-800">
      <Download size={18} aria-hidden /> Download AE Form
    </a>
  )
}

function Photo({ name, alt, sizes }: { name: string; alt: string; sizes: string }) {
  return <Image src={`/images/ae/${name}.webp`} alt={alt} fill sizes={sizes} loading={name === 'hero' ? 'eager' : 'lazy'} className="object-cover" />
}

function Cards({ items, intro = false }: { items: string[][]; intro?: boolean }) {
  return (
    <div className={intro ? 'grid gap-6 md:grid-cols-3' : 'mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'}>
      {items.map(([name, label, description]) => (
        <article key={name} className={card}>
          <div className="relative aspect-[16/10]">
            <Photo name={name} alt={label} sizes={intro ? '(min-width: 768px) 33vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'} />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold">{label}</h3>
            <p className={copy}>{description}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

export default function ReportingPage() {
  return (
    <div className="bg-white text-slate-900">
      <section className="border-b border-line bg-[#F0F8FF]">
        <div className={`${wrap} grid items-center gap-8 md:grid-cols-[1.2fr_1fr]`}>
          <div className="@container min-w-0 motion-safe:animate-slide-down">
            <p className={eyebrow}>AE Reporting</p>
            <h1 className="mt-3 text-[length:min(11cqw,2.5rem)] font-black leading-tight sm:text-[length:6.8cqw]">Patient Safety is <span className="block text-brand-600 sm:inline">our Priority</span></h1>
            <p className="mt-5 text-lg font-semibold leading-8 text-slate-600">Committed to Safety: Vigilance Beyond the Prescription</p>
            <DownloadForm />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
            <Photo name="hero" alt="A healthcare professional holding a patient’s hand" sizes="(min-width: 768px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      <section className={wrap}>
        <h2 className="sr-only">Our commitment to patient safety</h2>
        <Cards items={commitments} intro />
      </section>

      <section className="bg-[#F0F8FF]">
        <div className={wrap}>
          <p className={eyebrow}>Adverse drug reactions and adverse events</p>
          <h2 className={title}>Who Can Report?</h2>
          <Cards items={reporters} />
        </div>
      </section>

      <section className={wrap}>
        <p className={eyebrow}>Recognizing safety concerns</p>
        <h2 className={title}>When and What to Report</h2>
        <div className="my-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {concerns.map(([name, label]) => (
            <div className={`relative aspect-square ${card}`} key={name}>
              <Photo name={name} alt={label} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw" />
            </div>
          ))}
        </div>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold">Report any of the following when using a medicine</h3>
            <ul className={bullets}>
              <li>Unexpected side effects, unusual reactions, medication errors or reduced effectiveness.</li>
              <li>Events that threaten life, require or prolong hospitalization, cause disability or incapacity, or involve congenital abnormalities.</li>
              <li>Concerns about product identity, purity, quality, strength, effectiveness or safety. Examples include physical changes, labeling or packaging defects, and storage or handling problems.</li>
            </ul>
            <DownloadForm />
          </div>
          <aside className="overflow-hidden rounded-2xl bg-[#F0F8FF]">
            <div className="relative aspect-[2.3]"><Photo name="doubt" alt="A nurse discussing a patient’s symptoms with her family" sizes="(min-width: 1024px) 50vw, 100vw" /></div>
            <div className="p-6">
              <h3 className="text-2xl font-bold">When in doubt, report it</h3>
              <p className={copy}>You don’t need to be certain that the medicine caused the event. Reporting a suspected connection promptly helps us monitor safety, assess risks and protect patients.</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-[#F0F8FF]">
        <div className={wrap}>
          <p className={eyebrow}>Preparing your report</p>
          <h2 className={title}>Information Required</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {details.map(([label, ...fields]) => (
              <article key={label} className={`${card} p-6`}>
                <h3 className="text-xl font-bold">{label}</h3>
                <ul className={bullets}>{fields.map(field => <li key={field}>{field}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={wrap}>
        <p className={eyebrow}>After you report</p>
        <h2 className={title}>What Happens Next?</h2>
        <ol className="mt-10 max-w-4xl">
          {steps.map(([label, description], index) => (
            <li key={label} className="relative ml-5 border-l-2 border-blue-100 pb-9 pl-9 last:border-transparent last:pb-0">
              <span className="absolute -left-[21px] top-0 grid size-10 place-items-center rounded-full bg-brand-600 font-bold text-white">{index + 1}</span>
              <h3 className="text-xl font-bold">{label}</h3>
              <p className={copy}>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-[#F0F8FF]">
        <div className={`${wrap} grid items-center gap-9 md:grid-cols-2`}>
          <div className="relative aspect-[5/3] overflow-hidden rounded-2xl shadow-sm"><Photo name="safety" alt="Clinicians reviewing a safety report to identify risks and protect patients" sizes="(min-width: 768px) 50vw, 100vw" /></div>
          <div>
            <p className={eyebrow}>Helping make medicines safer</p>
            <h2 className={title}>The Importance of Your Safety Report</h2>
            <p className={copy}>Each report helps us assess how safe medicines are in everyday clinical practice. Your feedback helps us monitor product quality and safety, recognize uncommon or previously unknown reactions and evaluate concerns promptly.</p>
            <p className={copy}>These findings can guide measures to reduce risks and improve patient safety and healthcare outcomes worldwide.</p>
          </div>
        </div>
      </section>

      <section className={wrap}>
        <p className={eyebrow}>Adverse event reporting</p>
        <h2 className={title}>How and Where to Submit a Report</h2>
        <p className={copy}>Download the Adverse Event Reporting Form and send the completed form by email or post.</p>
        <address className="mt-7 flex flex-wrap gap-6 not-italic">
          <a className={`${card} flex items-center gap-3 p-5 font-bold text-brand-600`} href={`mailto:${contact.email}`}><Mail aria-hidden />{contact.email}</a>
          <div className={`${card} flex max-w-xl items-center gap-3 p-5`}><MapPin className="shrink-0 text-brand-600" aria-hidden />{contact.address}</div>
          {contact.helpline && <a className={`${card} flex items-center gap-3 p-5`} href={`tel:${contact.helpline}`}><Phone aria-hidden />{contact.helpline} ({contact.hours})</a>}
        </address>
        <DownloadForm />
      </section>
    </div>
  )
}
