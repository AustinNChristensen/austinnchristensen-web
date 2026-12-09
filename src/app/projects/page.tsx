import { type Metadata } from 'next'
import Image from 'next/image'
import logoSmartLocker from '@/images/logos/smartLocker.svg'
import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { pageMetadata } from '@/lib/metadata'

const projects = [
  {
    name: 'BrandMan',
    description:
      'An AI-native brand manager that brings brand mission, voice, content, and review into one workspace. AI agents and people work from the same brand context, with explicit approval before publishing.',
    link: { href: 'https://usebrandman.com', label: 'usebrandman.com' },
    logo: null,
    initials: 'BM',
  },
  {
    name: 'Backcountry Hunter',
    description:
      'Gear management and loadout builder for hunters and backcountry athletes. Track pack weight, build shareable loadouts, and discover creator-curated gear lists.',
    link: {
      href: 'https://backcountryhunter.app',
      label: 'backcountryhunter.app',
    },
    logo: null,
    initials: 'BH',
  },
  {
    name: 'Points Mafia',
    description:
      'A newsletter and website about credit card points, miles, and travel rewards.',
    link: { href: 'https://pointsmafia.com', label: 'pointsmafia.com' },
    logo: null,
    initials: 'PM',
  },
  {
    name: 'Smart Locker USA',
    description:
      'SaaS platform for meat processors that digitized locker management, customer pickups, and inventory tracking. Built, grew, and sold.',
    link: {
      href: 'https://smartlockerusa.com',
      label: 'smartlockerusa.com',
    },
    logo: logoSmartLocker,
    initials: 'SL',
  },
]

function LinkIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M15.712 11.823a.75.75 0 1 0 1.06 1.06l-1.06-1.06Zm-4.95 1.768a.75.75 0 0 0 1.06-1.06l-1.06 1.06Zm-2.475-1.414a.75.75 0 1 0-1.06-1.06l1.06 1.06Zm4.95-1.768a.75.75 0 1 0-1.06 1.06l1.06-1.06Zm3.359.53-.884.884 1.06 1.06.885-.883-1.061-1.06Zm-4.95-2.12 1.414-1.415L12 6.344l-1.415 1.413 1.061 1.061Zm0 3.535a2.5 2.5 0 0 1 0-3.536l-1.06-1.06a4 4 0 0 0 0 5.656l1.06-1.06Zm4.95-4.95a2.5 2.5 0 0 1 0 3.535L17.656 12a4 4 0 0 0 0-5.657l-1.06 1.06Zm1.06-1.06a4 4 0 0 0-5.656 0l1.06 1.06a2.5 2.5 0 0 1 3.536 0l1.06-1.06Zm-7.07 7.07.176.177 1.06-1.06-.176-.177-1.06 1.06Zm-3.183-.353.884-.884-1.06-1.06-.884.883 1.06 1.06Zm4.95 2.121-1.414 1.414 1.06 1.06 1.415-1.413-1.06-1.061Zm0-3.536a2.5 2.5 0 0 1 0 3.536l1.06 1.06a4 4 0 0 0 0-5.656l-1.06 1.06Zm-4.95 4.95a2.5 2.5 0 0 1 0-3.535L6.344 12a4 4 0 0 0 0 5.656l1.06-1.06Zm-1.06 1.06a4 4 0 0 0 5.657 0l-1.061-1.06a2.5 2.5 0 0 1-3.535 0l-1.061 1.06Zm7.07-7.07-.176-.177-1.06 1.06.176.178 1.06-1.061Z"
        fill="currentColor"
      />
    </svg>
  )
}

export const metadata: Metadata = pageMetadata({
  title: 'Projects',
  description:
    'Software products I have built -- from SaaS exits to apps still in the wild.',
  path: '/projects',
})

export default function Projects() {
  return (
    <SimpleLayout
      title="Software I've built and shipped."
      intro="These are the businesses I've built and own through Christensen Equity, my holding company, from BrandMan, which I'm building now, to Smart Locker USA, which I grew and sold."
    >
      <ul
        role="list"
        className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <Card as="li" key={project.name}>
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
              {project.logo ? (
                <Image
                  src={project.logo}
                  alt=""
                  className="h-8 w-8"
                  unoptimized
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="text-sm font-semibold tracking-tight text-teal-600 dark:text-teal-400"
                >
                  {project.initials}
                </span>
              )}
            </div>
            <h2 className="mt-6 text-base font-semibold text-zinc-800 dark:text-zinc-100">
              <Card.Link href={project.link.href}>{project.name}</Card.Link>
            </h2>
            <Card.Description>{project.description}</Card.Description>
            <p className="relative z-10 mt-6 flex text-sm font-medium text-zinc-400 transition group-hover:text-teal-500 dark:text-zinc-200">
              <LinkIcon className="h-6 w-6 flex-none" />
              <span className="ml-2">{project.link.label}</span>
            </p>
          </Card>
        ))}
      </ul>
    </SimpleLayout>
  )
}
