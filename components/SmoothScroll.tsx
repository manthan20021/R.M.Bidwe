"use client"

import { useEffect, useRef } from "react"
import LocomotiveScroll from "locomotive-scroll"

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode
}) {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scroll = new LocomotiveScroll({
      el: containerRef.current,
      smooth: true,
    } as any)

    return () => {
      scroll.destroy()
    }
  }, [])

  return (
    <div data-scroll-container ref={containerRef}>
      <div data-scroll-section>
        {children}
      </div>
    </div>
  )
}