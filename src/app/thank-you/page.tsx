import { type Metadata } from 'next'

import { SimpleLayout } from '@/components/SimpleLayout'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'You’re subscribed',
  description: 'Thanks for subscribing to my newsletter.',
  path: '/thank-you',
  noindex: true,
})

export default function ThankYou() {
  return (
    <SimpleLayout
      title="Almost done. Check your inbox."
      intro="I just sent you an email to confirm your subscription. Once you click the link, you’ll get Operator Notes: how I build, buy, and run small software businesses with AI agents, with the playbooks and numbers. One email every week or two, and you can unsubscribe at any time."
    />
  )
}
