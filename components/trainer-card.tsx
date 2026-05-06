'use client'

import { cn } from '@/lib/utils'
import type { Trainer } from '@/lib/trainers'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'

interface TrainerCardProps {
  trainer: Trainer
  className?: string
}

export function TrainerCard({ trainer, className }: TrainerCardProps) {
  return (
    <div
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5',
        className
      )}
    >
      {/* Trainer Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={`/trainers/${trainer.id}.jpg`}
          alt={`${trainer.name} trainer avatar`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
        
        {/* Accent line */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
          style={{ backgroundColor: trainer.color }}
        />
      </div>
      
      <div className="flex flex-1 flex-col p-6 pt-4">
        {/* Icon and Name */}
        <div className="mb-3 flex items-center gap-3">
          <span className="text-2xl" role="img" aria-label={trainer.name}>
            {trainer.icon}
          </span>
          <div>
            <h3 
              className="text-lg font-bold"
              style={{ color: trainer.color }}
            >
              {trainer.name}
            </h3>
            <p className="text-xs text-muted-foreground">{trainer.tagline}</p>
          </div>
        </div>

        {/* Description */}
        <p className="mb-4 flex-1 text-sm leading-relaxed text-foreground/80">
          {trainer.description}
        </p>

        {/* Voice Style */}
        <p className="mb-5 text-xs text-muted-foreground italic">
          &quot;{trainer.voiceStyle}&quot;
        </p>

        {/* CTA Button */}
        <Button
          asChild
          className="w-full font-semibold transition-all duration-300 hover:opacity-90"
          style={{ 
            backgroundColor: trainer.color,
            color: 'var(--background)'
          }}
        >
          <Link href={`/train/${trainer.id}`}>
            Train with {trainer.name}
          </Link>
        </Button>
      </div>
    </div>
  )
}
