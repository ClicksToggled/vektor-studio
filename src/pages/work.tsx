import { CloseBand, PageHero, PrimaryCta, Section } from "@/components/site/parts"
import { WorkReel } from "@/components/site/work-reel"
import { cn } from "@/lib/utils"

const base = import.meta.env.BASE_URL

const projects = [
  {
    id: "metro",
    name: "Metro Bus",
    kind: "Website",
    text: "A site for air-conditioned city buses across Sri Lanka. Riders see the next bus at their stop live, plan a journey between two stops and pay by card or QR ticket.",
    tags: ["Journey planner", "Live bus times", "QR tickets"],
  },
  {
    id: "rawalaking",
    name: "Rawalaking",
    kind: "Website",
    text: "A site for a family rice farm in Yakkaduwa, growing since the 1900s. It tells the family's story, shows the land and collects emails for a new product launch.",
    tags: ["Brand story", "Photography", "Launch sign-up"],
  },
  {
    id: "lineofsight",
    name: "LineOfSight",
    kind: "App",
    text: "Save where you parked, or any spot, in one tap. Then follow one arrow back to it, with a buzz when you face the right way.",
    tags: ["Location", "One tap save", "Launch video"],
  },
  {
    id: "larp-ledger",
    name: "Larp Ledger",
    kind: "App",
    text: "A private money tracker. Log spending in two taps, keep cards behind a PIN, and never make an account: nothing leaves the phone.",
    tags: ["Personal finance", "Works offline", "Free on GitHub"],
  },
]

export default function Work() {
  return (
    <>
      <PageHero
        title="Sites and apps we have built."
        text="Four recent projects, two websites and two apps. Each clip shows the finished work in motion."
      >
        <div className="mt-9">
          <PrimaryCta>Start your project</PrimaryCta>
        </div>
      </PageHero>
      <Section className="pt-6 md:pt-10">
        <ol className="space-y-20 md:space-y-28">
          {projects.map((p, i) => (
            <li key={p.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <WorkReel
                src={`${base}projects/${p.id}.mp4`}
                poster={`${base}projects/${p.id}.jpg`}
                label={`${p.name} video`}
                className={cn("lg:col-span-8", i % 2 === 1 && "lg:order-2")}
              />
              <div className={cn("lg:col-span-4", i % 2 === 1 && "lg:order-1")}>
                <p className="text-sm font-bold text-gold-deep">
                  {String(i + 1).padStart(2, "0")} · {p.kind}
                </p>
                <h2 className="mt-2 text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-ink md:text-5xl">{p.name}</h2>
                <p className="mt-4 text-base font-medium leading-relaxed text-umber">{p.text}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full border border-ink/[0.09] px-3 py-1 text-sm font-semibold text-umber">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <CloseBand />
    </>
  )
}
