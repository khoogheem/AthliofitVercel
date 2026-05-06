import { streamText, convertToModelMessages } from 'ai'
import { trainers, type TrainerId } from '@/lib/trainers'

export async function POST(req: Request) {
  const { messages, trainerId } = await req.json()

  const trainer = trainers[trainerId as TrainerId]
  
  if (!trainer) {
    return new Response('Invalid trainer ID', { status: 400 })
  }

  const result = streamText({
    model: 'openai/gpt-4o-mini',
    system: trainer.systemPrompt,
    messages: await convertToModelMessages(messages),
  })

  return result.toUIMessageStreamResponse()
}
