import { type Metadata } from 'next'
import Link from 'next/link'

import { SimpleLayout } from '@/components/SimpleLayout'
import { pageMetadata } from '@/lib/metadata'

// Kit sends new subscribers here after they click Confirm ("After confirming
// redirect to" in the form's Confirmation Email settings). It does the job of
// a welcome email, which Kit's free plan can't automate.
export const metadata: Metadata = pageMetadata({
  title: 'Welcome to Operator Notes',
  description: 'You’re confirmed. Here’s what to expect from Operator Notes.',
  path: '/welcome',
  noindex: true,
})

const linkClass = 'font-medium text-teal-500 hover:text-teal-600'

export default function Welcome() {
  return (
    <SimpleLayout
      title="You’re in. Here’s what to expect."
      intro="Thanks for subscribing to Operator Notes. I’m a software engineer who builds, buys and runs small software businesses through Christensen Equity, my holding company. I built and sold my first SaaS, Smart Locker USA, and today I run what I own with AI agents instead of a team."
    >
      <div className="max-w-2xl space-y-10 text-base text-zinc-600 dark:text-zinc-400">
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-800 dark:text-zinc-100">
            Every week or two, one email with
          </h2>
          <ul className="mt-6 space-y-4">
            <li>
              <span className="font-semibold text-zinc-800 dark:text-zinc-100">A playbook:</span>{' '}
              the actual instructions my agents follow, so you can copy them.
            </li>
            <li>
              <span className="font-semibold text-zinc-800 dark:text-zinc-100">The numbers:</span>{' '}
              what worked, what didn’t, and what it cost.
            </li>
            <li>
              <span className="font-semibold text-zinc-800 dark:text-zinc-100">What broke:</span>{' '}
              the failures are usually the useful part.
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-800 dark:text-zinc-100">
            Start now
          </h2>
          <p className="mt-6">
            My agent skills are free at{' '}
            <Link href="/skills" className={linkClass}>
              austinchristensen.tech/skills
            </Link>
            . Begin with{' '}
            <Link href="/skills/kpi-scorecard" className={linkClass}>
              kpi-scorecard
            </Link>{' '}
            if you don’t have one weekly number you trust, or{' '}
            <Link href="/skills/acquisition-screen" className={linkClass}>
              acquisition-screen
            </Link>{' '}
            if you’re looking at businesses to buy.
          </p>
        </section>
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-800 dark:text-zinc-100">
            One ask
          </h2>
          <p className="mt-6">
            When the first issue lands, hit reply and tell me what you’re building or running. I
            read every reply, and it helps these emails reach your inbox instead of spam. Adding{' '}
            <span className="font-medium text-zinc-800 dark:text-zinc-100">
              austin@christensenequity.com
            </span>{' '}
            to your contacts helps too.
          </p>
          <p className="mt-6">Austin</p>
        </section>
      </div>
    </SimpleLayout>
  )
}
