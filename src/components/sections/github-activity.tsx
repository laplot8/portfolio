import { personal } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/icons/brand-icons";
import { ExternalImage } from "@/components/external-image";

const imageFallback = (label: string) => (
  <div className="flex h-48.75 w-full items-center justify-center rounded-lg border border-dashed border-border-strong px-4 text-center font-mono text-xs text-muted-foreground">
    {label}
  </div>
);

export function GithubActivity() {
  const user = personal.githubUsername;

  return (
    <section
      id="github"
      className="container-px mx-auto max-w-6xl py-20 md:py-28"
    >
      <SectionHeading
        index="07 — GitHub"
        title="Recent activity"
        description="Live from GitHub — not a snapshot."
      />

      <Reveal>
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <GithubIcon size={20} className="text-primary" />
              <span className="font-mono text-sm text-muted-foreground">
                github.com/{user}
              </span>
            </div>
            <Button asChild size="sm" variant="outline">
              <a
                href={`https://github.com/${user}`}
                target="_blank"
                rel="noreferrer"
              >
                View profile
              </a>
            </Button>
          </div>

          <div className="mt-6 overflow-x-auto">
            <ExternalImage
              src={`https://ghchart.rshah.org/f5a524/${user}`}
              alt={`${personal.name}'s GitHub contribution graph`}
              width={720}
              height={112}
              className="min-w-150"
              fallback={imageFallback("Contribution graph unavailable right now")}
            />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ExternalImage
              src={`https://github-readme-stats.vercel.app/api?username=${user}&show_icons=true&hide_title=true&hide_border=true&bg_color=00000000&title_color=f5a524&icon_color=2dd4bf&text_color=9b9ba5`}
              alt={`${personal.name}'s GitHub stats`}
              width={480}
              height={195}
              className="w-full"
              fallback={imageFallback("GitHub stats unavailable right now")}
            />
            <ExternalImage
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${user}&layout=compact&hide_title=true&hide_border=true&bg_color=00000000&title_color=f5a524&text_color=9b9ba5`}
              alt={`${personal.name}'s most used languages`}
              width={480}
              height={195}
              className="w-full"
              fallback={imageFallback("Language stats unavailable right now")}
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
