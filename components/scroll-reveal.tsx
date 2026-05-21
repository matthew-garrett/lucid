"use client"

import { useEffect, useRef, useState, type ReactNode, type Ref } from "react"

type ScrollRevealProps = {
  as?: "div" | "section"
  children: ReactNode
  className?: string
  id?: string
  ariaLabel?: string
  ariaLabelledby?: string
}

export function ScrollReveal({
  as = "div",
  children,
  className,
  id,
  ariaLabel,
  ariaLabelledby,
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef<HTMLElement | null>(null)
  const classes = ["scroll-reveal", isVisible ? "is-visible" : "", className]
    .filter(Boolean)
    .join(" ")

  useEffect(() => {
    const element = elementRef.current

    if (!element) {
      return
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.12,
      },
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  if (as === "section") {
    return (
      <section
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        className={classes}
        id={id}
        ref={elementRef}
      >
        {children}
      </section>
    )
  }

  return (
    <div
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      className={classes}
      id={id}
      ref={elementRef as Ref<HTMLDivElement>}
    >
      {children}
    </div>
  )
}
