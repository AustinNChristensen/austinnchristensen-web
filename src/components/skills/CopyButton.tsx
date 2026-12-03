'use client'

import { useState } from 'react'

export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }}
      className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-zinc-300 ring-1 ring-white/15 transition hover:bg-white/10 hover:text-white"
    >
      {copied ? 'Copied' : label}
    </button>
  )
}

export function CommandBlock({ label, command }: { label: string; command: string }) {
  return (
    <div>
      <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{label}</p>
      <div className="mt-2 flex items-start gap-3 rounded-lg bg-zinc-900 p-3 ring-1 ring-zinc-900/10 dark:ring-white/10">
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-pre text-xs leading-5 text-zinc-100">
          {command}
        </code>
        <CopyButton text={command} />
      </div>
    </div>
  )
}
