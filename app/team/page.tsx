import { PersonCard } from "@/components/person-card";
import { PageHero } from "@/components/ui/PageHero";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { people, soyipfTeam, stats } from "@/lib/content";

export const metadata = {
  title: "Our Team",
  description: "Meet the board of trustees and staff behind Citizens Voices International.",
};

export default function TeamPage() {
  const groups = ["Board of Trustees", "Key Staff"] as const;

  // Pull hero figures from the same stats array used below, instead of
  // hardcoding them separately — one source of truth for these numbers.
  // Falls back to a literal string if a label isn't found, so the page
  // never renders "undefined" if `lib/content.ts` changes shape.
  const findStat = (label: string) =>
    stats.find((s) => s.label.toLowerCase().includes(label))?.value;

  const trusteeCount = findStat("trustee") ?? "2";
  const staffCount = findStat("staff") ?? "4";
  const volunteerCount = findStat("volunteer") ?? "9";

  return (
    <main>
      {/* Team Hero */}
      <PageHero
        eyebrow="People and leadership"
        title="Small team with a Serious responsibility."
        image="/p28.jpg"
      />

      {/* Everything below remains unchanged */}
      <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16 lg:px-10">
        <div className="mb-16 grid gap-4 sm:grid-cols-3">
          {stats.slice(1, 4).map((stat) => (
            <div
              key={stat.label}
              className="border-l-4 border-accent pl-5"
            >
              <p className="text-3xl font-bold text-primary-strong">
                {stat.value}
              </p>

              <p className="mt-1 text-sm text-primary-strong">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {groups.map((group) => (
          <section key={group} className="mb-16">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-accent">
              {group}
            </p>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {people
                .filter((person) => person.group === group)
                .map((person) => (
                  <PersonCard
                    key={person.name}
                    person={person}
                  />
                ))}
            </div>
          </section>
        ))}

        {/* <section className="relative overflow-hidden border-t border-border pt-14 sm:pt-16">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-accent">
                SOYIPF I project team
              </p>
              <h2
                className="mt-3 max-w-2xl text-2xl leading-snug text-foreground sm:text-3xl"
                style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
              >
                The people moving the fellowship from idea to impact.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-foreground/60">
              A dedicated team spanning leadership, partnerships, advocacy,
              training, research, finance, communications, and participant care.
            </p>
          </div>

          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
            {soyipfTeam.map((member, index) => (
              <article
                key={`${member.name}-${member.role}`}
                className="group bg-surface p-6 transition-colors duration-300 hover:bg-background sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs font-bold tracking-[0.18em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3
                  className="mt-8 text-xl text-foreground"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
                >
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-bold text-accent">{member.role}</p>
                <p className="mt-4 text-sm leading-6 text-foreground/60">
                  {member.responsibility}
                </p>
              </article>
            ))}
          </div>
        </section> */}
      </div>
    </main>
  );
}