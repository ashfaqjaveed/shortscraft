import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { input } = await req.json()

  const prompt = `
You are a viral short-form video script writer.
Language: English + Hinglish.
Tone: Viral, energetic.

Create 3 different short video scripts (30–40 sec each) from this input:
"${input}"

Each script must include:
HOOK:
SCRIPT:
CTA:
`

  // TEMP MOCK (we'll connect OpenAI next)
  return NextResponse.json({
    outputs: [
      "HOOK: Stop scrolling 🚨\nSCRIPT: This one idea can change how you think about this topic forever. Most people miss this simple detail, but once you see it, you can't unsee it.\nCTA: Follow for more 🔥",
      "HOOK: Nobody tells you this 😳\nSCRIPT: If you're still doing this the old way, you're wasting time. Here's the smarter shortcut you should know.\nCTA: Save this!",
      "HOOK: I wish I knew this earlier 🤯\nSCRIPT: This mistake holds back 90% of people. Fixing it takes less than a minute.\nCTA: Share this with a friend."
    ]
  })
}
