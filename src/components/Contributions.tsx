import { Reveal } from "@/components/Reveal";
import { GitHubMark } from "@/components/Cta";
import { profile } from "@/site-data";
import contributions from "@/data/contributions.json";

type Day = { date: string; count: number; level: number };

// Heat ramp in the RB palette: empty navy up to the yellow on the busiest days.
const LEVELS = ["#141c2e", "#5c1220", "#a5161c", "#e10600", "#ffd100"];

const allDays = contributions.days as Day[];
// The feed is a trailing year; show only the current calendar year up to today.
const year = allDays[allDays.length - 1].date.slice(0, 4);
const days = allDays.filter((day) => day.date.startsWith(year));
const total = days.reduce((sum, day) => sum + day.count, 0);
const activeDays = days.filter((day) => day.count > 0).length;
const best = days.reduce((busiest, day) => (day.count > busiest.count ? day : busiest), days[0]);
// The grid flows Sunday-first in columns of seven, so pad the first week up to the
// weekday the window starts on.
const lead = days.length ? new Date(`${days[0].date}T00:00:00Z`).getUTCDay() : 0;
const cells: (Day | null)[] = [...Array<null>(lead).fill(null), ...days];
const cols = Math.ceil(cells.length / 7);

export function Contributions() {
  return (
    <section id="activity" className="relative border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
            <div>
              <p className="eyebrow flex items-center gap-3">
                <span aria-hidden className="stripes h-2 w-14 opacity-70" />
                Telemetry
              </p>
              <h2 className="mt-3 text-2xl leading-tight font-bold text-ice sm:text-3xl">
                Laps completed <span className="text-steel">{year}</span>
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-steel">
                Commits pushed per day this year &mdash; {total} in total across {activeDays} active
                days.
              </p>
            </div>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.14em] text-ice uppercase transition-colors hover:text-rb-yellow"
            >
              <GitHubMark className="size-4" />
              Full graph on GitHub
            </a>
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-8">
          <div className="border border-line bg-navy-950/85 p-5">
            <div className="overflow-x-auto">
              {/* Squares stretch to fill the box on wide screens; below the 14px-per-square
                  minimum the grid scrolls instead of shrinking the squares out of view. */}
              <div
                className="grid gap-1"
                style={{
                  width: `max(100%, ${cols * 14 + (cols - 1) * 4}px)`,
                  gridTemplateColumns: `repeat(${cols}, 1fr)`,
                  gridTemplateRows: "repeat(7, 1fr)",
                  gridAutoFlow: "column",
                  aspectRatio: `${cols} / 7`,
                }}
                aria-hidden
              >
                {cells.map((cell, index) =>
                  cell ? (
                    <span
                      key={cell.date}
                      title={`${cell.count} contribution${cell.count === 1 ? "" : "s"} on ${cell.date}`}
                      className="rounded-[2px]"
                      style={{ backgroundColor: LEVELS[cell.level] ?? LEVELS[0] }}
                    />
                  ) : (
                    <span key={`pad-${index}`} />
                  ),
                )}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2">
              <span className="font-mono text-[0.62rem] tracking-[0.2em] text-steel uppercase">
                Less
              </span>
              {LEVELS.map((color) => (
                <span
                  key={color}
                  aria-hidden
                  className="size-[11px] rounded-[2px]"
                  style={{ backgroundColor: color }}
                />
              ))}
              <span className="font-mono text-[0.62rem] tracking-[0.2em] text-steel uppercase">
                More
              </span>
            </div>
          </div>

          <p className="sr-only">
            {total} contributions in {year}. Busiest day: {best.count} contributions on {best.date}.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
