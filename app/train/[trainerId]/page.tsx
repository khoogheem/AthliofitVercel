'use client'

import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { useParams, useRouter } from 'next/navigation'
import { trainers, type TrainerId } from '@/lib/trainers'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Send, RotateCcw } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from '@/components/ai-elements/conversation'
import {
  Message,
  MessageContent,
  MessageResponse,
} from '@/components/ai-elements/message'
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputSubmit,
} from '@/components/ai-elements/prompt-input'

export default function TrainPage() {
  const params = useParams()
  const router = useRouter()
  const trainerId = params.trainerId as TrainerId
  const trainer = trainers[trainerId]
  const [input, setInput] = useState('')
  const hasInitialized = useRef(false)

  const { messages, sendMessage, status, setMessages } = useChat({
    id: `training-${trainerId}`,
    transport: new DefaultChatTransport({
      api: '/api/chat',
      body: { trainerId },
    }),
  })

  // Initialize with trainer greeting
  useEffect(() => {
    if (!trainer || hasInitialized.current || messages.length > 0) return
    hasInitialized.current = true
    
    // Send initial greeting after a small delay
    const timer = setTimeout(() => {
      sendMessage({ text: 'Hi! I want to start a workout session.' })
    }, 500)
    
    return () => clearTimeout(timer)
  }, [trainer, sendMessage, messages.length])

  if (!trainer) {
    router.push('/')
    return null
  }

  const isStreaming = status === 'streaming'
  const isSubmitting = status === 'submitted'

  const handleSubmit = (message: { text: string }) => {
    if (!message.text.trim()) return
    sendMessage({ text: message.text })
    setInput('')
  }

  const handleNewSession = () => {
    setMessages([])
    hasInitialized.current = false
    setTimeout(() => {
      sendMessage({ text: 'Hi! I want to start a new workout session.' })
    }, 100)
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/">
                <ArrowLeft className="size-4" />
                <span className="sr-only">Back to trainers</span>
              </Link>
            </Button>
            <Logo size="sm" />
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">{trainer.icon}</span>
              <span 
                className="font-semibold"
                style={{ color: trainer.color }}
              >
                {trainer.name}
              </span>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleNewSession}
              className="gap-2"
            >
              <RotateCcw className="size-3" />
              <span className="hidden sm:inline">New Session</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <Conversation className="flex-1">
        <ConversationContent className="mx-auto max-w-4xl px-4 py-6">
          {messages.map((message, index) => (
            <Message key={message.id || index} from={message.role}>
              <MessageContent>
                {message.role === 'assistant' && (
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-lg">{trainer.icon}</span>
                    <span 
                      className="text-sm font-semibold"
                      style={{ color: trainer.color }}
                    >
                      {trainer.name}
                    </span>
                  </div>
                )}
                {message.parts?.map((part, i) => {
                  if (part.type === 'text') {
                    return (
                      <MessageResponse key={`${message.id}-${i}`}>
                        {part.text}
                      </MessageResponse>
                    )
                  }
                  return null
                })}
              </MessageContent>
            </Message>
          ))}
          
          {/* Loading indicator */}
          {(isStreaming || isSubmitting) && messages.length > 0 && messages[messages.length - 1].role === 'user' && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-lg">{trainer.icon}</span>
              <span 
                className="text-sm font-semibold"
                style={{ color: trainer.color }}
              >
                {trainer.name}
              </span>
              <span className="animate-pulse">is thinking...</span>
            </div>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      {/* Input Area */}
      <div className="border-t border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <PromptInput
            onSubmit={handleSubmit}
            className="relative rounded-xl border border-border bg-card shadow-lg"
          >
            <PromptInputTextarea
              placeholder={`Message ${trainer.name}...`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-[56px] resize-none border-0 bg-transparent px-4 py-4 pr-14 focus-visible:ring-0"
              disabled={isStreaming || isSubmitting}
            />
            <PromptInputSubmit
              disabled={!input.trim() || isStreaming || isSubmitting}
              className="absolute right-3 bottom-3 rounded-lg transition-colors"
              style={{ 
                backgroundColor: input.trim() ? trainer.color : undefined,
                color: input.trim() ? 'var(--background)' : undefined
              }}
            >
              <Send className="size-4" />
            </PromptInputSubmit>
          </PromptInput>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            {trainer.tagline}
          </p>
        </div>
      </div>
    </div>
  )
}
