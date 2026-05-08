"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const email = "mesuli@unilogic.co.za"

export function ContactReveal() {
  const [isRevealed, setIsRevealed] = React.useState(false)

  return (
    <div className="relative flex min-w-0 items-center justify-end gap-3">
      <Button
        variant="outline"
        size="lg"
        aria-expanded={isRevealed}
        onClick={() => setIsRevealed(true)}
      >
        Get in touch
      </Button>
      <a
        href={`mailto:${email}`}
        aria-hidden={!isRevealed}
        tabIndex={isRevealed ? 0 : -1}
        className={cn(
          "absolute top-[calc(100%+0.5rem)] right-0 max-w-0 translate-y-1 overflow-hidden rounded-md bg-background px-0 py-0 text-sm font-medium whitespace-nowrap text-muted-foreground opacity-0 shadow-sm transition-all duration-300 ease-out sm:static sm:translate-y-0 sm:shadow-none",
          isRevealed &&
            "max-w-52 translate-y-0 px-2 py-1 opacity-100 sm:px-0 sm:py-0"
        )}
      >
        {email}
      </a>
    </div>
  )
}
