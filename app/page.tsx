import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function Page() {
  return (
    <main className="min-h-svh bg-background p-3 sm:p-5">
      <section className="mx-auto flex min-h-[calc(100svh-1.5rem)] max-w-[112rem] flex-col rounded-xl bg-background px-4 py-3 sm:min-h-[calc(100svh-2.5rem)] sm:px-8 sm:py-8">
        <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 rounded-lg border border-border bg-card px-4 py-2.5 sm:px-6">
          <p className="text-xl font-semibold tracking-normal sm:text-2xl">
            unilogic
          </p>
          <Button variant="outline" size="lg">
            CTA
          </Button>
        </header>

        <div className="grid min-w-0 flex-1 items-center gap-6 py-6 md:grid-cols-[minmax(0,1fr)_minmax(18rem,26rem)] md:gap-16 md:py-10 lg:px-20">
          <div className="mx-auto flex w-full max-w-[19rem] min-w-0 flex-col gap-6 sm:max-w-xl md:mx-0">
            <h1 className="text-3xl leading-tight font-semibold tracking-normal text-balance text-foreground sm:text-5xl lg:text-6xl">
              Lorem ipsum dolor sit amet
            </h1>
            <div className="flex flex-col gap-4 text-base leading-7 text-muted-foreground sm:text-lg">
              <p>
                Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                labore et dolore magna aliqua.
              </p>
              <p>
                Ut enim ad minim veniam, quis nostrud exercitation ullamco
                laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
          </div>

          <figure className="relative mx-auto aspect-[4/5] w-full max-w-[16rem] overflow-hidden rounded-lg border border-border bg-muted sm:max-w-[22rem] md:max-w-[26rem]">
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

        <footer className="mx-auto flex w-full max-w-5xl flex-col items-center gap-3 pb-1">
          <Separator />
          <p className="text-sm font-medium text-muted-foreground">footer</p>
        </footer>
      </section>
    </main>
  )
}
