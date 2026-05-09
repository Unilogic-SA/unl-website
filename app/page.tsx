import Image from "next/image"

import { ContactReveal } from "@/components/contact-reveal"
import { Separator } from "@/components/ui/separator"

export default function Page() {
  return (
    <main className="min-h-svh overflow-x-hidden bg-background p-3 sm:p-4">
      <section className="mx-auto flex min-h-[calc(100svh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-full min-w-0 flex-col rounded-xl bg-background px-4 py-3 sm:min-h-[calc(100svh-2rem)] sm:w-full sm:max-w-[112rem] sm:px-8 sm:py-5">
        <header className="mx-auto flex w-full max-w-full min-w-0 items-center justify-between gap-4 rounded-lg border border-border bg-card px-4 py-2.5 sm:max-w-5xl sm:px-6">
          <p className="shrink-0 text-xl font-semibold tracking-normal sm:text-2xl">
            unilogic
          </p>
          <ContactReveal />
        </header>

        <div className="mx-auto grid w-full max-w-full min-w-0 flex-1 items-center gap-7 py-6 sm:max-w-5xl md:grid-cols-[minmax(0,1fr)_minmax(18rem,25rem)] md:gap-14 md:py-8">
          <div className="flex w-full max-w-full min-w-0 flex-col gap-4 sm:mx-auto sm:max-w-[32rem] md:mx-0 md:gap-5">
            <h1 className="max-w-full text-[2rem] leading-[1.08] font-semibold tracking-normal text-balance text-foreground sm:max-w-[11.5em] sm:text-[2.75rem] lg:text-5xl">
              Modern IT, IoT &amp; marketing delivery for government projects.
            </h1>
            <p className="max-w-full text-[0.95rem] leading-7 text-muted-foreground sm:max-w-[34rem] sm:text-base">
              Unilogic works exclusively with South African government entities.
              We are small by design, focused in execution, and built around one
              simple standard: competence.
            </p>
          </div>

          <figure className="relative mx-auto aspect-[4/5] w-full max-w-[16rem] overflow-hidden rounded-lg border border-border bg-muted sm:max-w-[21rem] md:max-w-[25rem]">
            <Image
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80"
              alt="Placeholder workspace"
              fill
              priority
              sizes="(min-width: 1024px) 26rem, (min-width: 768px) 22rem, 90vw"
              className="object-cover"
            />
          </figure>
        </div>

        <footer className="mx-auto flex w-full max-w-full flex-col items-center gap-3 pb-1 sm:max-w-5xl">
          <Separator />
          <p className="max-w-full text-center text-sm font-medium text-wrap text-muted-foreground">
            IT · IoT · Marketing · Public-sector projects
          </p>
        </footer>
      </section>
    </main>
  )
}
