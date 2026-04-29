import { cn } from "@/lib/utils"
import * as React from "react"

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  className?: string
  id?: string
}

export function Section({ children, className, id, ...props }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto", className)}
      {...props}
    >
      {children}
    </section>
  )
}
