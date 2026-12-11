import { useRef, useState, type FormEvent, type ReactNode } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { CheckCircle2, Loader2, Mail } from "lucide-react"

import { VektorMark } from "@/components/brand/logo"
import { PageHero, Section } from "@/components/site/parts"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { canSend, sendEnquiry } from "@/lib/enquiry"
import { care, plans, process, services, site } from "@/lib/site"
import { cn } from "@/lib/utils"

type Fields = { name: string; email: string; business: string; website: string; need: string; budget: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = "idle" | "sending" | "sent" | "failed"

const careOption = `${care.name} (${site.currency} ${care.price} a ${care.per})`
const budgets = [
  ...plans.map((p) => `${p.name} (${p.from ? "from " : ""}${site.currency} ${p.price})`),
  careOption,
  "Not sure yet",
]

// Longest a field may be, so a pasted novel or a script cannot flood the inbox
const limits = { name: 100, email: 254, business: 120, website: 200, message: 5000 }
// A real address: something@domain.ending, the ending at least two letters
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(v)

const field = "h-12 rounded-xl border-ink/[0.12] bg-ink/[0.03] px-4 text-base text-ink placeholder:text-umber focus-visible:ring-offset-0"

export default function Contact() {
  const [params] = useSearchParams()
  const planParam = params.get("plan")
  const preset = plans.find((p) => p.id === planParam)
  const [f, setF] = useState<Fields>({
    name: "",
    email: "",
    business: "",
    website: "",
    need: "",
    budget: preset ? budgets[plans.indexOf(preset)] : planParam === "care" ? careOption : "",
    message: "",
  })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>("idle")
  const [opened, setOpened] = useState(false)
  // Spam trap: a field people never see. Bots fill it in; real visitors leave it empty.
  const trap = useRef<HTMLInputElement>(null)
  const openedAt = useRef(Date.now())

  const set = (k: keyof Fields) => (v: string) => {
    setF((s) => ({ ...s, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === "sending") return
    const clean = Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v.trim()])) as Fields
    const next: Errors = {}
    if (!clean.name) next.name = "Please tell us your name."
    if (!emailOk(clean.email)) next.email = "Please enter an email address we can reply to, like name@example.com."
    if (!clean.need) next.need = "Pick the closest option, or Not sure."
    if (clean.message.length < 10) next.message = "A sentence or two about the project helps us quote."
    setErrors(next)
    if (Object.keys(next).length) {
      document.getElementById(`f-${Object.keys(next)[0]}`)?.focus()
      return
    }

    // A filled trap, or a form sent within two seconds of opening, is a bot: act as if it worked and send nothing.
    if (trap.current?.value || Date.now() - openedAt.current < 2000) {
      setStatus("sent")
      return
    }

    if (canSend) {
      setStatus("sending")
      try {
        await sendEnquiry(clean)
        setF(clean)
        setStatus("sent")
        window.scrollTo({ top: 0, behavior: "smooth" })
      } catch (err) {
        console.error(err)
        setStatus("failed")
      }
      return
    }

    // Not set up yet (docs/email-setup.md): open the visitor's email app with everything filled in.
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
          {status === "sent" ? (
            <Sent name={f.name} email={f.email} />
          ) : (
          <form noValidate onSubmit={onSubmit} className="rounded-3xl border border-ink/[0.09] bg-card p-6 md:p-10" aria-describedby="form-note" aria-busy={status === "sending"}>
            {/* Spam trap, hidden from people and screen readers */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Leave this empty
                <input ref={trap} type="text" name="company_url" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <Row id="name" label="Your name" error={errors.name}>
                <Input id="f-name" autoComplete="name" maxLength={limits.name} value={f.name} onChange={(e) => set("name")(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} className={field} />
              </Row>
              <Row id="email" label="Email" error={errors.email}>
                <Input id="f-email" type="email" autoComplete="email" maxLength={limits.email} value={f.email} onChange={(e) => set("email")(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} className={field} />
              </Row>
              <Row id="business" label="Business name" optional>
                <Input id="f-business" autoComplete="organization" maxLength={limits.business} value={f.business} onChange={(e) => set("business")(e.target.value)} className={field} />
              </Row>
              <Row id="website" label="Current website" optional>
                <Input id="f-website" type="url" inputMode="url" maxLength={limits.website} placeholder="https://" value={f.website} onChange={(e) => set("website")(e.target.value)} className={field} />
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
                  maxLength={limits.message}
                  value={f.message}
                  onChange={(e) => set("message")(e.target.value)}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "e-message" : undefined}
                  placeholder="What does the business do, who are your customers, and what should the site help with?"
                  className="w-full rounded-xl border border-ink/[0.12] bg-ink/[0.03] px-4 py-3 text-base text-ink placeholder:text-umber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </Row>
            </div>

            <Button type="submit" size="lg" disabled={status === "sending"} className="mt-8 h-13 w-full rounded-full text-base font-bold transition-transform hover:-translate-y-px active:translate-y-px disabled:opacity-80 sm:w-auto sm:px-9">
              {status === "sending" ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin motion-reduce:animate-none" /> Sending
                </>
              ) : (
                "Send project details"
              )}
            </Button>
            <p id="form-note" className={cn("mt-4 text-sm font-medium", status === "failed" ? "font-semibold text-destructive" : "text-umber")} role="status">
              {status === "failed"
                ? `Sorry, that did not send. Check your connection and press send again, or email us at ${site.email}.`
                : status === "sending"
                  ? "Sending your details..."
                  : canSend
                    ? `We reply within ${site.replyTime}, and you get an email straight away confirming we have your details.`
                    : opened
                      ? `Your email app should now open with your details filled in. Press send there. If nothing opened, email ${site.email} directly.`
                      : "Sending opens your email app with everything filled in."}
            </p>
          </form>
          )}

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

function Sent({ name, email }: { name: string; email: string }) {
  return (
    <div className="rounded-3xl border border-ink/[0.09] bg-card p-8 md:p-12" role="status" aria-live="polite">
      <CheckCircle2 className="size-12 text-gold-deep" strokeWidth={2.2} />
      <h2 className="mt-6 text-3xl font-extrabold tracking-[-0.02em] text-ink md:text-4xl">Thanks{name ? `, ${name.split(/\s+/)[0]}` : ""}. We have your idea.</h2>
      <p className="mt-4 max-w-[52ch] text-[17px] font-medium leading-relaxed text-umber">
        {email ? <>A confirmation is on its way to <strong className="text-ink">{email}</strong>. </> : null}
        We will read your project details and reply with a fixed quote within {site.replyTime}.
      </p>
      <p className="mt-3 max-w-[52ch] text-[15px] font-medium leading-relaxed text-umber">No email after a few minutes? Check your spam folder, or write to us at {site.email}.</p>
      <Button asChild variant="outline" className="mt-8 h-12 rounded-full border-ink/15 bg-ivory px-6 font-bold text-ink">
        <Link to="/work">See our work while you wait</Link>
      </Button>
    </div>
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
