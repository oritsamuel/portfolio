"use client"

import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { Button } from "./Button"
import { SkillBadge } from "./SkillBadge"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
  title: string
  description: string
  tags: string[]
  imageUrl: string
  liveUrl?: string
  repoUrl?: string
  className?: string
}

export function ProjectCard({
  title,
  description,
  tags,
  imageUrl,
  liveUrl,
  repoUrl,
  className,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-2xl hover:shadow-primary/5",
        className
      )}
    >
      {/* Image Preview / Decorative Gradient Area */}
      <div className="relative h-48 w-full overflow-hidden bg-muted">
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/5 transition-opacity group-hover:opacity-80"
          style={{ backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center gap-4">
          {liveUrl && (
            <Button size="sm" onClick={() => window.open(liveUrl, '_blank')}>
              <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
            </Button>
          )}
          {repoUrl && (
            <Button size="sm" variant="outline" onClick={() => window.open(repoUrl, '_blank')}>
              Code
            </Button>
          )}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <SkillBadge key={tag} name={tag} />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
