import { stackLayers } from "@/content/stack";
import { Reveal } from "@/components/Reveal";
import { ToolLogo } from "@/components/ToolLogo";

export function Systems() {
  return (
    <section id="systems" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal>
          <div className="max-w-[60ch]">
            <h2 className="text-2xl font-medium tracking-tight text-ink md:text-3xl">
              I don&apos;t collect tools. I make the ones you have talk to each other.
            </h2>
            <p className="mt-3 text-base text-ink-secondary">
              Data, workflows and revenue handoffs, wired together one layer at a time.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 border-t border-border">
          {stackLayers.map((layer) => (
            <div
              key={layer.layer}
              className="grid gap-4 border-b border-border py-6 lg:grid-cols-[1fr_1.6fr] lg:items-center lg:gap-16"
            >
              <div>
                <h3 className="text-base font-medium text-ink">{layer.layer}</h3>
                <p className="mt-1 text-sm text-ink-secondary">{layer.role}</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {layer.tools.map((tool) => (
                  <div
                    key={tool.slug}
                    className="flex items-center gap-2 rounded-tag border border-border bg-surface py-1.5 pl-1.5 pr-3"
                  >
                    <ToolLogo name={tool.name} slug={tool.slug} size={20} />
                    <span className="text-sm text-ink-secondary">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
