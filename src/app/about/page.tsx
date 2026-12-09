import clsx from 'clsx';
import { type Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { Container } from '@/components/Container';
import { socialNavigation } from '@/constants';
import portraitImage from '@/images/portrait.jpeg';
import { pageMetadata } from '@/lib/metadata'

function SocialLink({
    className,
    href,
    children,
    icon: Icon,
}: {
    className?: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    children: React.ReactNode;
}) {
    return (
        <li className={clsx(className, 'flex')}>
            <Link
                href={href}
                className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
            >
                <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
                <span className="ml-4">{children}</span>
            </Link>
        </li>
    );
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
            <path
                fillRule="evenodd"
                d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
            />
        </svg>
    );
}

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'I am Austin Christensen. I live in Salt Lake City, where I build software and ship products.',
  path: '/about',
})

export default function About() {
    return (
        <Container className="mt-16 sm:mt-32">
            <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
                <div className="lg:pl-20">
                    <div className="max-w-xs px-2.5 lg:max-w-none">
                        <Image
                            src={portraitImage}
                            alt="Portrait of Austin Christensen"
                            sizes="(min-width: 1024px) 32rem, 20rem"
                            className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
                        />
                    </div>
                </div>
                <div className="lg:order-first lg:row-span-2">
                    <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
                        I&apos;m Austin Christensen. I build, buy, and run small
                        software businesses, with AI agents doing the work of a team.
                    </h1>
                    <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
                        <p>
                            I&apos;m a full-stack software engineer with a decade of experience building systems at enterprise scale, serving more than 100 million users. That work taught me how software holds up under real load. Building my own products taught me how little of that machinery a small business actually needs.
                        </p>
                        <p>
                            I founded Smart Locker USA, a SaaS platform for meat processors, and grew and sold it. Today I run{' '}
                            <a href="https://christensenequity.com" className="text-teal-500 hover:text-teal-600 dark:text-teal-400">Christensen Equity</a>, a small holding company that builds and owns software businesses for the long term, including BrandMan, Backcountry Hunter, and Points Mafia.
                        </p>
                        <p>
                            I run these businesses with a small team of AI agents. The playbooks they follow, for research, launches, marketing, and operations, are published as a free{' '}
                            <Link href="/skills" className="text-teal-500 hover:text-teal-600 dark:text-teal-400">skills library</Link>{' '}
                            anyone can install. I write about what works, what breaks, and the numbers behind it.
                        </p>
                        <p>
                            My stack of choice is TypeScript, Next.js, React, and Supabase. I lean toward managed services and clean architecture that let small teams move fast without taking on technical debt they can&apos;t pay back.
                        </p>
                        <p>
                            When I&apos;m not at a keyboard, I&apos;m usually on skis in the Wasatch, on a bike, or on a tennis court.
                        </p>
                    </div>
                </div>
                <div className="lg:pl-20">
                    <ul role="list">
                        {socialNavigation.map(
                            (item) =>
                                item.visible && (
                                    <SocialLink
                                        key={item.href}
                                        href={item.href}
                                        icon={item.icon}
                                        className="my-4"
                                    >
                                        Follow on {item.name}
                                    </SocialLink>
                                ),
                        )}
                        <SocialLink
                            href="mailto:austin@christensenequity.com"
                            icon={MailIcon}
                            className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
                        >
                            austin@christensenequity.com
                        </SocialLink>
                    </ul>
                </div>
            </div>
        </Container>
    );
}
