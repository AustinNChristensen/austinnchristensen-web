'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@headlessui/react';

// Posts to Kit with fetch so a successful signup lands on /thank-you (Kit's
// hosted newsletter form has no after-submit redirect setting). Without JS the
// form still posts straight to Kit.
export function NewsletterForm({ formId }: { formId: string }) {
    const router = useRouter();
    const [sending, setSending] = useState(false);
    const [failed, setFailed] = useState(false);
    const action = `https://app.kit.com/forms/${formId}/subscriptions`;

    async function onSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSending(true);
        setFailed(false);
        try {
            const response = await fetch(action, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: new FormData(event.currentTarget),
            });
            if (!response.ok) throw new Error(String(response.status));
            const result = (await response.json().catch(() => ({}))) as {
                status?: string;
                url?: string;
            };
            // Kit's bot protection answers "quarantined" with a check page;
            // the subscriber is only added after that check.
            if (result.status === 'quarantined' && result.url) {
                window.location.assign(result.url);
                return;
            }
            router.push('/thank-you');
        } catch {
            setFailed(true);
            setSending(false);
        }
    }

    return (
        <form
            action={action}
            method="post"
            onSubmit={onSubmit}
            className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40"
        >
            <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                <MailIcon className="h-6 w-6 flex-none" />
                <span className="ml-3">Operator Notes</span>
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                How I build, buy, and run small software businesses with AI
                agents, with the playbooks and the numbers. One email every week
                or two.
            </p>
            <div className="mt-6 flex">
                <input
                    type="email"
                    name="email_address"
                    placeholder="Email address"
                    aria-label="Email address"
                    autoComplete="email"
                    required
                    className="min-w-0 flex-auto appearance-none rounded-md border border-zinc-900/10 bg-white px-3 py-[calc(theme(spacing.2)-1px)] shadow-md shadow-zinc-800/5 placeholder:text-zinc-400 focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-500/10 sm:text-sm dark:border-zinc-700 dark:bg-zinc-700/[0.15] dark:text-zinc-200 dark:placeholder:text-zinc-500 dark:focus:border-teal-400 dark:focus:ring-teal-400/10"
                />
                <Button
                    type="submit"
                    className="ml-4 flex-none"
                    disabled={sending}
                >
                    {sending ? 'Joining…' : 'Join'}
                </Button>
            </div>
            {failed && (
                <p
                    role="alert"
                    className="mt-3 text-sm text-red-600 dark:text-red-400"
                >
                    That didn’t go through. Please try again.
                </p>
            )}
        </form>
    );
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            {...props}
        >
            <path
                d="M2.75 7.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
                className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
            />
            <path
                d="m4 6 6.024 5.479a2.915 2.915 0 0 0 3.952 0L20 6"
                className="stroke-zinc-400 dark:stroke-zinc-500"
            />
        </svg>
    );
}
