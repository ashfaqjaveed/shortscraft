// ShortsCraft MVP – Next.js App Router (single-page)
// Paste into a new Next.js 14 project (app/page.tsx)
// Tailwind assumed installed

'use client'

import { useState } from 'react'

export default function Home() {
  const DAILY_LIMIT = 3

  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [outputs, setOutputs] = useState<string[]>([])
const [remaining, setRemaining] = useState<number>(DAILY_LIMIT)


  async function generate() {
        const today = new Date().toDateString()
    const stored = JSON.parse(
      localStorage.getItem('shortscraft-usage') || '{}'
    )

    if (stored.date !== today) {
      stored.date = today
      stored.count = 0
    }

    if (stored.count >= DAILY_LIMIT) {
      alert('Free limit reached (3/day). Try again tomorrow or upgrade 🚀')
      return
    }

    stored.count += 1
    localStorage.setItem('shortscraft-usage', JSON.stringify(stored))
    setRemaining(DAILY_LIMIT - stored.count)

    if (!input.trim()) return
    setLoading(true)
    setOutputs([])

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ input }),
      })

      const data = await res.json()
      setOutputs(data.outputs || [])
    } catch (err) {
      console.error(err)
      alert('Something went wrong. Check console.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-3">Turn ANY idea into viral Shorts 🚀</h1>
        <p className="text-zinc-400 mb-2">
  English + Hinglish • Viral tone • Free 3/day
</p>

<p className="text-sm text-zinc-500 mb-6">
  Remaining today: {remaining}
</p>


        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste a topic, script, or YouTube link…"
          className="w-full h-32 p-4 rounded-xl bg-zinc-900 border border-zinc-700 focus:outline-none"
        />

        <button
          onClick={generate}
          disabled={loading}
          className="mt-4 px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 disabled:opacity-50"
        >
          {loading ? 'Generating…' : 'Generate Shorts'}
        </button>

        <div className="mt-10 space-y-4">
  {outputs.map((o, i) => (
    <div
      key={i}
      className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 whitespace-pre-wrap relative"
    >
      <button
        onClick={() => navigator.clipboard.writeText(o)}
        className="absolute top-3 right-3 text-xs px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700"
      >
        Copy
      </button>
      {o}
    </div>
  ))}
</div>


        <div className="mt-12 text-zinc-500 text-sm">
          Pro version coming soon • Unlimited generations
        </div>
      </div>
    </main>
  )
}
