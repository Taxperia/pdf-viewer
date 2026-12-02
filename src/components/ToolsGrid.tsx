import { ArrowUpRight } from 'lucide-react';
import { tools, type Tool } from '@/data/tools';

interface ToolCardProps {
  tool: Tool;
}

function ToolCard({ tool }: ToolCardProps) {
  const Icon = tool.icon;

  return (
    <a
      href={`#${tool.id}`}
      className={`tool-card group focus-ring ${tool.popular ? 'tool-card-popular' : ''}`}
      aria-label={tool.name}
    >
      {tool.popular && (
        <span className="absolute right-4 top-4 rounded-full bg-coral-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-coral-700">
          Popular
        </span>
      )}
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-coral-50 text-coral-600 transition-colors duration-200 group-hover:bg-coral-100 group-hover:text-coral-700">
        <Icon size={22} aria-hidden="true" />
      </div>
      <div className="flex-1">
        <h3 className="text-sm font-semibold text-ink-900">{tool.name}</h3>
        <p className="mt-0.5 text-sm leading-relaxed text-ink-500">{tool.description}</p>
      </div>
      <div className="flex items-center justify-end">
        <ArrowUpRight
          size={16}
          className="text-ink-300 transition-colors duration-200 group-hover:text-coral-500"
          aria-hidden="true"
        />
      </div>
    </a>
  );
}

export function ToolsGrid() {
  return (
    <section id="tools" className="scroll-mt-20 border-b border-ink-200/70 bg-ink-50">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
              Popular PDF tools
            </h2>
            <p className="mt-2 text-sm text-ink-600 sm:text-base">
              Pick a tool to get started, or drop your file above and we&apos;ll choose for you.
            </p>
          </div>
          <a
            href="#all-tools"
            className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-coral-600 transition-colors hover:text-coral-700 focus-ring rounded-lg sm:flex"
          >
            View all tools
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  );
}
