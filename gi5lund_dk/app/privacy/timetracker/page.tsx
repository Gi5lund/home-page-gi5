import type { Metadata } from 'next';
import Link from 'next/link';

// Source of truth: docs/privacy-policy.md in the Consultancy-app repository. Keep them in sync.
export const metadata: Metadata = {
  title: 'Privacy Policy – Gi5lund Consultant TimeTracker',
  description:
    'Gi5lund Consultant TimeTracker keeps all data on your phone. Nothing is collected or sent anywhere.',
};

const EMAIL = 'mortengislund@proton.me';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2 pl-1">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-2">
          <span className="text-slate-400 mt-0.5 shrink-0">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function TimeTrackerPrivacyPage() {
  return (
    <>
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-blue-300 via-cyan-200 to-teal-50" />
      <article lang="en" className="max-w-3xl mx-auto px-5 sm:px-6 pt-8 pb-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors mb-8"
        >
          ← Til forsiden
        </Link>

        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3 tracking-tight leading-tight">
            Privacy Policy
          </h1>
          <p className="text-base sm:text-lg text-slate-600">Gi5lund Consultant TimeTracker</p>
          <p className="text-sm text-slate-500 mt-1">Effective date: 5 December 2026</p>
        </header>

        <div className="bg-white/80 backdrop-blur-sm p-6 sm:p-10 rounded-2xl border border-slate-100 shadow-sm space-y-8 text-slate-600 leading-relaxed">
          <p>
            Gi5lund Consultant TimeTracker (&quot;the app&quot;) is made by Gi5lund IT, Morten
            Gislund, Valby, Denmark (&quot;we&quot;). This policy explains what happens to the
            information you enter in the app.
          </p>

          <p className="font-semibold text-slate-800 bg-cyan-50 border border-cyan-100 rounded-xl p-4">
            In short: everything you enter stays on your phone. We do not collect, receive, store
            or share any of your data, and the app cannot send data over the internet.
          </p>

          <Section title="What the app stores">
            <p>
              The app stores the information you enter yourself, only in a database on your phone:
            </p>
            <List
              items={[
                'customers: name, contact details and notes you type in',
                'stories and tasks: titles, descriptions, status and how time is shared between customers',
                'time registrations: start and end time, pauses, time zone, notes, and a running stopwatch',
              ]}
            />
            <p>
              The app does not ask for or use your location, contacts, camera, microphone, photos,
              phone number, advertising ID or any account.
            </p>
          </Section>

          <Section title="What we collect">
            <p>
              Nothing. The app has no user account, no server, no cloud sync, no analytics, no
              advertising and no crash reporting. The version published on Google Play does not
              have the Android permission to access the internet, so it is technically unable to
              send data off your phone.
            </p>
          </Section>

          <Section title="Backups and device transfer">
            <p>
              The app&apos;s data is excluded from Google&apos;s cloud backup and from transfers to
              a new phone. This keeps your data from being copied to Google&apos;s servers, but it
              also means that the data is lost if you uninstall the app, clear its data or lose
              your phone, unless you have made your own backup (see below).
            </p>
          </Section>

          <Section title="Files you export yourself">
            <p>Data only leaves the app when you choose to export it:</p>
            <List
              items={[
                <>
                  <strong>Reports</strong> as CSV or PDF files
                </>,
                <>
                  <strong>Backups</strong> as a JSON file containing all your data
                </>,
              ]}
            />
            <p>
              The app opens your phone&apos;s share menu, and you decide where the file goes, for
              example e-mail, a file storage app or a USB drive. From then on, that file is handled
              by the app or service you chose and is covered by its privacy policy. Backup files
              are not encrypted, so keep them safe.
            </p>
            <p>
              When you restore a backup, the app reads the file you pick and replaces the data on
              the phone. It does not upload the file anywhere.
            </p>
          </Section>

          <Section title="Information about your customers">
            <p>
              If you register personal data about other people, such as your customers&apos; names
              and contact details, you decide what is registered and are responsible for handling
              it lawfully, for example under the EU General Data Protection Regulation (GDPR). We
              never have access to that data.
            </p>
          </Section>

          <Section title="Deleting your data">
            <p>
              You can edit or archive the information in the app at any time. To delete
              everything, uninstall the app or clear its storage in Android&apos;s settings
              (Settings → Apps → Gi5lund Consultant TimeTracker → Storage → Clear storage). Files
              you have exported must be deleted where you saved them.
            </p>
          </Section>

          <Section title="Children">
            <p>The app is a work tool for professionals and is not directed at children.</p>
          </Section>

          <Section title="Changes to this policy">
            <p>
              If the app changes in a way that affects your privacy, we will update this policy and
              its effective date. The current version is always available on this page.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Questions about this policy: Gi5lund IT, Morten Gislund,{' '}
              <a
                href={`mailto:${EMAIL}`}
                className="text-slate-800 underline underline-offset-2 hover:text-slate-500"
              >
                {EMAIL}
              </a>
              .
            </p>
          </Section>
        </div>
      </article>
    </>
  );
}
