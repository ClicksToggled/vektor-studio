import type { ReactNode } from "react"
import { Link } from "react-router-dom"

import { PageHero, Section } from "@/components/site/parts"
import { site } from "@/lib/site"

const updated = "11 December 2026"

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-ink/[0.09] py-8 first:border-t-0 first:pt-0">
      <h2 className="text-2xl font-bold text-ink">{title}</h2>
      <div className="mt-3 space-y-3 text-base font-medium leading-relaxed text-umber [text-wrap:pretty]">{children}</div>
    </section>
  )
}

function Mail() {
  return (
    <a href={`mailto:${site.email}`} className="font-semibold text-ink underline underline-offset-4 hover:text-gold-deep">
      {site.email}
    </a>
  )
}

const link = "font-semibold text-ink underline underline-offset-4 hover:text-gold-deep"

export function Privacy() {
  return (
    <>
      <PageHero title="Privacy policy." text={`What this site collects, what we do with it, and how to reach us. Last updated ${updated}.`} />
      <Section className="pt-8 md:pt-12">
        <div className="max-w-[70ch]">
          <Block title="The short version">
            <p>This site does not use cookies, analytics or tracking. We only see what you choose to send us through the contact form or by email.</p>
          </Block>
          <Block title="Who we are">
            <p>
              {site.name} designs and builds websites. You can reach us about anything on this page at <Mail />.
            </p>
          </Block>
          <Block title="What we collect">
            <p>
              When you send the <Link to="/contact" className={link}>contact form</Link>, we receive your name, email address and what you write,
              such as your business name, website, the plan you picked and your project details. You also get an automatic email confirming we have them.
            </p>
            <p>
              The form sends these emails through EmailJS, a service that delivers them to our inbox and yours. EmailJS handles your details only to
              deliver the emails. Their{" "}
              <a href="https://www.emailjs.com/legal/privacy-policy/" className={link} target="_blank" rel="noreferrer">
                privacy policy
              </a>{" "}
              explains how.
            </p>
            <p>When you email us directly, we receive the same kinds of details.</p>
          </Block>
          <Block title="How we use it">
            <p>We use your message only to reply, understand your project and prepare a quote. We do not sell it, and we do not share it with anyone outside the studio.</p>
            <p>We keep your emails for as long as we are talking about or working on your project, and delete them when you ask.</p>
          </Block>
          <Block title="Hosting">
            <p>
              The site is hosted on GitHub Pages. Like most web hosts, GitHub may record basic technical details, such as your IP address, to keep the
              service secure. Their{" "}
              <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" className={link} target="_blank" rel="noreferrer">
                privacy statement
              </a>{" "}
              explains how.
            </p>
          </Block>
          <Block title="Your choices">
            <p>
              You can ask to see what you have sent us, correct it or have it deleted. Email <Mail /> and we will reply within {site.replyTime}.
            </p>
          </Block>
          <Block title="Changes">
            <p>If we change this policy, we will update it here and change the date at the top.</p>
          </Block>
        </div>
      </Section>
    </>
  )
}

export function Terms() {
  return (
    <>
      <PageHero title="Terms of use." text={`The ground rules for using this site and starting a project with us. Last updated ${updated}.`} />
      <Section className="pt-8 md:pt-12">
        <div className="max-w-[70ch]">
          <Block title="Using this site">
            <p>The information here describes our services and prices in general terms. We keep it up to date, but it can change without notice.</p>
          </Block>
          <Block title="Prices and quotes">
            <p>
              Prices on the <Link to="/pricing" className={link}>pricing page</Link> are in Sri Lankan rupees (LKR). Your exact price, what is included
              and the timeline are set out in a written quote after our first call. Nothing is paid until you approve that quote.
            </p>
          </Block>
          <Block title="Your project">
            <p>Payment terms, the schedule and the number of revisions are agreed in writing before work starts. If anything here differs from your written agreement, the agreement applies.</p>
          </Block>
          <Block title="Content you give us">
            <p>When you send us logos, photos, text or other material for your site, you confirm you have the right to use it.</p>
          </Block>
          <Block title="Ownership">
            <p>You own the domain, the code and the content of the site we build for you.</p>
          </Block>
          <Block title="Care plan">
            <p>The optional care plan is billed monthly. What it covers is listed on the pricing page and confirmed in writing when you sign up.</p>
          </Block>
          <Block title="Questions">
            <p>
              Email <Mail /> with any question about these terms.
            </p>
          </Block>
        </div>
      </Section>
    </>
  )
}
