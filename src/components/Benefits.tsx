import { HardDrive, ShieldCheck, Zap } from 'lucide-react';

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Private by design',
    description: 'Your PDFs are opened directly in your browser. Nothing is uploaded to a server.',
    badge: 'On device',
  },
  {
    icon: Zap,
    title: 'Instant viewing',
    description: 'Open a PDF immediately with the familiar viewer controls built into your browser.',
    badge: 'No upload',
  },
  {
    icon: HardDrive,
    title: 'Saved locally',
    description: 'Saved files remain available on this device until you remove them or clear browser data.',
    badge: 'Persistent',
  },
];

export function Benefits() {
  return (
    <section id="privacy" className="scroll-mt-20 border-b border-ink-200/70 bg-ink-50">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
            Simple, private PDF viewing
          </h2>
          <p className="mt-2 text-sm text-ink-600 sm:text-base">
            No account, upload, or external service is required.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="flex flex-col gap-4 rounded-xl border border-ink-200 bg-white p-6 shadow-soft transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-soft-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-coral-50 text-coral-600">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-ink-100 px-2.5 py-1 text-xs font-medium text-ink-600">
                    {benefit.badge}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-ink-900">{benefit.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
