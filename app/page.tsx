import { Logo } from '@/components/logo'
import { TrainerCard } from '@/components/trainer-card'
import { trainersList } from '@/lib/trainers'

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Logo />
          <p className="hidden text-sm text-muted-foreground sm:block">
            AI-Powered Personal Training
          </p>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden py-20 sm:py-28">
          {/* Background gradient */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
          
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Train Smarter with{' '}
              <span className="text-primary">AI Coaches</span>
            </h1>
            <p className="mx-auto mb-6 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl">
              Choose your training style. Get personalized workouts tailored to your goals, 
              equipment, time, and physical needs.
            </p>
            <div className="mb-12 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary" />
                <span>Personalized Workouts</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary" />
                <span>Injury-Aware Training</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary" />
                <span>Any Equipment</span>
              </div>
            </div>
          </div>
        </section>

        {/* Trainers Section */}
        <section className="pb-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-10 text-center">
              <h2 className="mb-3 text-2xl font-bold sm:text-3xl">
                Choose Your Trainer
              </h2>
              <p className="text-muted-foreground">
                Each trainer has a unique coaching style. Find the one that motivates you best.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {trainersList.map((trainer) => (
                <TrainerCard key={trainer.id} trainer={trainer} />
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="border-t border-border/50 bg-card/30 py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid gap-8 sm:grid-cols-3">
              <div className="text-center">
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-full bg-primary/10 text-2xl">
                  🎯
                </div>
                <h3 className="mb-2 font-semibold">Goal-Focused</h3>
                <p className="text-sm text-muted-foreground">
                  Train for specific sports or general fitness. Your AI trainer adapts to your objectives.
                </p>
              </div>
              <div className="text-center">
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-full bg-primary/10 text-2xl">
                  ⏱️
                </div>
                <h3 className="mb-2 font-semibold">Time-Optimized</h3>
                <p className="text-sm text-muted-foreground">
                  Got 15 minutes or 2 hours? Workouts are designed around your available time.
                </p>
              </div>
              <div className="text-center">
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-full bg-primary/10 text-2xl">
                  🛡️
                </div>
                <h3 className="mb-2 font-semibold">Injury-Safe</h3>
                <p className="text-sm text-muted-foreground">
                  Share your limitations and get workouts that challenge you without risking further injury.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-muted-foreground">
          <Logo size="sm" className="mb-4 justify-center" />
          <p>Your AI-powered path to peak performance.</p>
        </div>
      </footer>
    </div>
  )
}
