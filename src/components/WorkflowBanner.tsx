import { Workflow, ArrowRight } from 'lucide-react';

export function WorkflowBanner() {
  const steps = [
    { num: '1', label: 'Upload your files' },
    { num: '2', label: 'Chain multiple tools' },
    { num: '3', label: 'Download the result' },
  ];

  return (
    <section
      id="workflow"
      className="scroll-mt-20 border-b border-ink-200/70 bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="relative overflow-hidden rounded-2xl border border-ink-200 bg-gradient-to-br from-ink-900 to-ink-800 px-8 py-12 lg:px-12 lg:py-14">
          <div
            className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-10"
            aria-hidden="true"
          >
            <div className="absolute right-8 top-8 h-40 w-40 rounded-full bg-coral-500 blur-3xl" />
            <div className="absolute bottom-8 right-32 h-32 w-32 rounded-full bg-coral-400 blur-3xl" />
          </div>

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-lg">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-coral-200">
                <Workflow size={14} aria-hidden="true" />
                Workflows
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Build your workflow
              </h2>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-ink-300 sm:text-base">
                Chain multiple tools together into a single automated pipeline. Compress, merge,
                and watermark in one pass — then save the workflow to reuse later.
              </p>
            </div>

            <div className="flex w-full flex-col gap-4 lg:w-auto">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-col">
                {steps.map((step, i) => (
                  <div key={step.num} className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-coral-500 text-xs font-bold text-white">
                        {step.num}
                      </span>
                      <span className="text-sm font-medium text-ink-200">{step.label}</span>
                    </div>
                    {i < steps.length - 1 && (
                      <ArrowRight
                        size={16}
                        className="hidden text-ink-500 sm:block lg:hidden"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-coral-500 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-colors duration-150 hover:bg-coral-600 focus-ring lg:w-fit"
              >
                Create a workflow
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
