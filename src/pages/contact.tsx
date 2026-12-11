import { useState, type FormEvent, type ReactNode } from "react"
import { useSearchParams } from "react-router-dom"
import { Mail } from "lucide-react"

import { VektorMark } from "@/components/brand/logo"
import { PageHero, Section } from "@/components/site/parts"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { plans, process, services, site } from "@/lib/site"
import { cn } from "@/lib/utils"

type Fields = { name: string; email: string; business: string; website: string; need: string; budget: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const budgets = [
  ...plans.map((p) => `${p.name} (${p.from ? "from " : ""}${site.currency} ${p.price})`),
  "Not sure yet",
]

const field = "h-12 rounded-xl border-ink/[0.12] bg-ink/[0.03] px-4 text-base text-ink placeholder:text-umber focus-visible:ring-offset-0"

export default function Contact() {
  const [params] = useSearchParams()
  const preset = plans.find((p) => p.id === params.get("plan"))
  const [f, setF] = useState<Fields>({
    name: "",
    email: "",
    business: "",
    website: "",
    need: "",
    budget: preset ? budgets[plans.indexOf(preset)] : "",
    message: "",
  })
  const [errors, setErrors] = useState<Errors>({})
  const [opened, setOpened] = useState(false)

  const set = (k: keyof Fields) => (v: string) => {
    setF((s) => ({ ...s, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: Errors = {}
    if (!f.name.trim()) next.name = "Please tell us your name."
    if (!/^\S+@\S+\.\S+$/.test(f.email)) next.email = "Please enter an email address we can reply to."
    if (!f.need) next.need = "Pick the closest option, or Not sure."
    if (f.message.trim().length < 10) next.message = "A sentence or two about the project helps us quote."
    setErrors(next)
    if (Object.keys(next).length) {
      document.getElementById(`f-${Object.keys(next)[0]}`)?.focus()
      return
    }
    // No server yet: this opens the visitor's email app with everything filled in.
    // To receive enquiries directly, swap this for a form service (Formspree, Netlify Forms, Resend).
    const body = [
      `Name: ${f.name}`,
      `Email: ${f.email}`,
      f.business ? `Business: ${f.business}` : null,
      f.website ? `Current website: ${f.website}` : null,
      `Looking for: ${f.need}`,
      f.budget ? `Plan / budget: ${f.budget}` : null,
      "",
      f.message,
    ]
      .filter((l) => l !== null)
      .join("\n")
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`New project: ${f.business || f.name}`)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <>
      <PageHero
        title="Let's build your website."
        text={`Tell us a little about your business and what you need. You will get a reply and a fixed quote within ${site.replyTime}.`}
      />
      <Section className="pt-12 md:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
          <form noValidate onSubmit={onSubmit} className="rounded-3xl border border-ink/[0.09] bg-card p-6 md:p-10" aria-describedby="form-note">
            <div className="grid gap-6 sm:grid-cols-2">
              <Row id="name" label="Your name" error={errors.name}>
                <Input id="f-name" autoComplete="name" value={f.name} onChange={(e) => set("name")(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} className={field} />
              </Row>
              <Row id="email" label="Email" error={errors.email}>
                <Input id="f-email" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email")(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} className={field} />
              </Row>
              <Row id="business" label="Business name" optional>
                <Input id="f-business" autoComplete="organization" value={f.business} onChange={(e) => set("business")(e.target.value)} className={field} />
              </Row>
              <Row id="website" label="Current website" optional>
                <Input id="f-website" type="url" inputMode="url" placeholder="https://" value={f.website} onChange={(e) => set("website")(e.target.value)} className={field} />
              </Row>
            </div>

            <fieldset className="mt-8" aria-describedby={errors.need ? "e-need" : undefined}>
              <legend className="text-sm font-bold text-ink">What do you need?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {[...services.map((s) => s.title), "Not sure"].map((t, i) => {
                  const on = f.need === t
                  return (
                    <label
                      key={t}
                      className={cn(
                        "inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[15px] font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                        on ? "border-gold-edge bg-gold text-gold-ink" : "border-ink/[0.12] text-umber hover:border-ink/25 hover:text-ink",
                      )}
                    >
                      <input id={i === 0 ? "f-need" : undefined} type="radio" name="need" value={t} checked={on} onChange={() => set("need")(t)} className="sr-only" />
                      {t}
                    </label>
                  )
                })}
              </div>
              {errors.need && <p id="e-need" className="mt-2 text-sm font-semibold text-destructive">{errors.need}</p>}
            </fieldset>

            <div className="mt-8">
              <Row id="budget" label="Plan or budget" optional>
                <select
                  id="f-budget"
                  value={f.budget}
                  onChange={(e) => set("budget")(e.target.value)}
                  className={cn(field, "w-full appearance-none border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}
                >
                  <option value="">Choose one</option>
                  {budgets.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </Row>
            </div>

            <div className="mt-6">
              <Row id="message" label="About the project" error={errors.message}>
                <textarea
                  id="f-message"
                  rows={5}
                  value={f.message}
                  onChange={(e) => set("message")(e.target.value)}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "e-message" : undefined}
                  placeholder="What does the business do, who are your customers, and what should the site help with?"
                  className="w-full rounded-xl border border-ink/[0.12] bg-ink/[0.03] px-4 py-3 text-base text-ink placeholder:text-umber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </Row>
            </div>

            <Button type="submit" size="lg" className="mt-8 h-13 w-full rounded-full text-base font-bold transition-transform hover:-translate-y-px active:translate-y-px sm:w-auto sm:px-9">
              Send project details
            </Button>
            <p id="form-note" className="mt-4 text-sm font-medium text-umber" role="status">
              {opened
                ? `Your email app should now open with your details filled in. Press send there. If nothing opened, email ${site.email} directly.`
                : "Sending opens your email app with everything filled in."}
            </p>
          </form>

          <aside className="flex flex-col gap-3">
            <div className="bg-card rounded-3xl border border-ink/[0.09] p-7">
              <VektorMark animate className="size-12 text-ink" />
              <h2 className="mt-6 text-2xl font-extrabold text-ink">What happens next</h2>
              <ol className="mt-5 space-y-5">
                {process.map((p) => (
                  <li key={p.step}>
                    <p className="text-sm font-bold text-gold-deep">{p.step}</p>
                    <p className="mt-1 text-[15px] font-medium leading-relaxed text-umber">{p.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <a
              href={`mailto:${site.email}`}
              className="group flex items-center gap-4 rounded-3xl border border-ink/[0.09] bg-card p-6 transition-transform hover:-translate-y-0.5"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-ink/[0.05] text-ink group-hover:bg-gold group-hover:text-gold-ink">
                <Mail className="size-5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-umber">Prefer email?</span>
                <span className="block text-lg font-bold text-ink">{site.email}</span>
              </span>
            </a>
          </aside>
        </div>
      </Section>
    </>
  )
}

function Row({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={`f-${id}`} className="text-sm font-bold text-ink">
        {label} {optional && <span className="font-medium text-umber">(optional)</span>}
      </Label>
      {children}
      {error && (
        <p id={`e-${id}`} className="text-sm font-semibold text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
