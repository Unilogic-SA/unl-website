"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const email = "mesuli@unilogic.co.za"
const hideDelay = 4200
const particleCount = 12

type Particle = {
  id: number
  x: number
  y: number
  dx: number
  dy: number
  rotate: number
  tone: "dark" | "light"
}

export function ContactReveal() {
  const [isRevealed, setIsRevealed] = React.useState(false)
  const [isCopied, setIsCopied] = React.useState(false)
  const [particles, setParticles] = React.useState<Particle[]>([])
  const wrapRef = React.useRef<HTMLDivElement>(null)
  const hideTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const resetHideTimer = React.useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current)
    }

    hideTimerRef.current = setTimeout(() => {
      setIsRevealed(false)
      setIsCopied(false)
    }, hideDelay)
  }, [])

  React.useEffect(() => {
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current)
      }
    }
  }, [])

  function revealEmail() {
    setIsRevealed(true)
    setIsCopied(false)
    resetHideTimer()
  }

  async function copyEmail(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault()

    try {
      await navigator.clipboard.writeText(email)
      setIsCopied(true)
    } catch {
      setIsCopied(false)
    }

    const wrapRect = wrapRef.current?.getBoundingClientRect()
    const originX = wrapRect ? event.clientX - wrapRect.left : 0
    const originY = wrapRect ? event.clientY - wrapRect.top : 0
    const nextParticles = Array.from({ length: particleCount }, (_, index) => {
      const angle = -Math.PI / 2 + (index - particleCount / 2) * 0.23
      const distance = 24 + (index % 4) * 7

      return {
        id: Date.now() + index,
        x: originX,
        y: originY,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance,
        rotate: (index % 2 === 0 ? 1 : -1) * (45 + index * 8),
        tone: index % 3 === 0 ? "light" : "dark",
      } satisfies Particle
    })

    setParticles(nextParticles)
    resetHideTimer()

    window.setTimeout(() => {
      setParticles([])
    }, 800)
  }

  return (
    <div
      ref={wrapRef}
      className="relative flex min-w-0 items-center justify-end gap-3"
    >
      <Button
        variant="outline"
        size="lg"
        aria-expanded={isRevealed}
        data-umami-event="CTA Get in touch"
        onClick={revealEmail}
      >
        Get in touch
      </Button>
      <button
        type="button"
        aria-hidden={!isRevealed}
        tabIndex={isRevealed ? 0 : -1}
        onClick={copyEmail}
        className={cn(
          "absolute top-[calc(100%+0.5rem)] right-0 max-w-0 translate-y-1 overflow-hidden rounded-md bg-background px-0 py-0 text-sm font-medium whitespace-nowrap text-muted-foreground opacity-0 shadow-sm transition-all duration-300 ease-out outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 sm:static sm:translate-y-0 sm:shadow-none",
          isRevealed &&
            "max-w-52 translate-y-0 px-2 py-1 opacity-100 sm:px-0 sm:py-0"
        )}
      >
        {isCopied ? "Copied" : email}
      </button>
      {particles.map((particle) => (
        <span
          key={particle.id}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute size-1.5 rounded-[2px] border border-foreground/40",
            particle.tone === "dark" ? "bg-foreground" : "bg-background"
          )}
          style={
            {
              left: particle.x,
              top: particle.y,
              "--contact-confetti-x": `${particle.dx}px`,
              "--contact-confetti-y": `${particle.dy}px`,
              "--contact-confetti-rotate": `${particle.rotate}deg`,
              animation: "contact-confetti 760ms ease-out forwards",
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
