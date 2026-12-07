import Link from 'next/link';

export const SkillsCallout = ({ count }: { count: number }) => {
    return (
        <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                The skills library
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {count} free AI agent skills I use to research, launch, market,
                and operate software businesses. Read them, copy them, or
                install them in Claude Code in one command.
            </p>
            <Link
                href="/skills"
                className="mt-4 inline-block text-sm font-medium text-teal-500 hover:text-teal-600 dark:text-teal-400"
            >
                Browse the library →
            </Link>
        </div>
    );
};
