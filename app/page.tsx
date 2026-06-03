"use client"

import { motion } from "framer-motion"
import { Mail, ArrowRight, Code2, Database, Layout, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Section } from "@/components/ui/Section"
import { ProjectCard } from "@/components/ui/ProjectCard"
import { SkillBadge } from "@/components/ui/SkillBadge"

const Github = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" /></svg>
)

const Linkedin = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
)

const projects = [
  {
    title: "Hulubeje Website",
    description: "A landing page for the HuluBeje E-commerce Website. It features a modern and responsive design with a focus on user experience.",
    tags: ["Next.js", "Framer Motion", "React", "TypeScript", "Tailwind CSS"],
    imageUrl: "/hb.png",
    liveUrl: "https://hulubeje.com",
    // repoUrl: "https://github.com/OritSamuel/Hulubeje-landingpage",
  },
  {
    title: "Amra Loyalty & Rewards System",
    description: "Multi-layered customer retention platform featuring spending analytics and automated reward tier calculation.",
    tags: ["React", "PostgreSQL", "Next.js", "Server Actions"],
    imageUrl: "/amra.png",
    liveUrl: "https://amra-loyalty-system.vercel.app/",
    repoUrl: "https://github.com/oritsamuel/loyalty-system.git",
  },
  {
    title: "Waiter Tipping Platform",
    description: "Waiter’s tipping platform is a web application that enables customers to tip waiters directly through the platform. It also provides a dashboard for waiters to track their tips and manage their earnings.",
    tags: ["Stripe", "Next.js", "Authentication", "Framer Motion"],
    imageUrl: "/waiter.png",
    liveUrl: "https://tip.hulubeje.com/",
    //repoUrl: "#",
  },
  {
    title: "Branded QR Generator",
    description: "Customizable QR code generation with your brand identity",
    tags: ["Stripe", "Next.js", "Authentication", "Framer Motion"],
    imageUrl: "/qr.png",
    liveUrl: "https://branded-qr-generator-xi.vercel.app/",
    //repoUrl: "#",
  },
  {
    title: "Hager Fikir Website",
    description: "A website for the Hager Fikir theatre, showcasing its history, shows, and upcoming schedules.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    imageUrl: "/hf.png",
    liveUrl: "https://hager-fikir-demo-website.vercel.app/",
    //repoUrl: "#",
  },
]

const skills = [
  { name: "Frontend", icon: <Layout className="h-4 w-4" />, tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { name: "Backend", icon: <Database className="h-4 w-4" />, tools: ["Node.js", "Supabase", "Server Actions", "API Development"] },
  { name: "Tools", icon: <Code2 className="h-4 w-4" />, tools: ["Git", "Docker", "Vercel", "ESLint"] },
]

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background selection:bg-primary selection:text-primary-foreground">
      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 bg-grid-white" />
      <div className="fixed inset-0 -z-10 bg-gradient-to-t from-background via-transparent to-transparent" />
      <div className="fixed top-0 left-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px] opacity-20" />
      <div className="fixed bottom-0 right-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[100px] opacity-10" />

      {/* Navigation (Simplified for one-page) */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-12">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <Sparkles className="h-5 w-5 text-primary" />
            <span>OritSamuel</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground hover:text-foreground">
            <a href="#projects" className="transition-colors hover:text-foreground">Projects</a>
          //  <a href="#skills" className="transition-colors hover:text-foreground">Skills</a>
            <a href="#contact" className="transition-colors hover:text-foreground">Contact</a>
          </nav>
          <div className="flex items-center gap-4">
            <Button size="sm" variant="outline" className="hidden sm:flex">
              Resume
            </Button>
            <Button size="sm">Hire Me</Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <Section className="relative pt-32 pb-20 md:pt-48 md:pb-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for new projects
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
              Crafting <span className="text-primary italic">scalable</span> digital <br className="hidden md:block" /> experiences.
            </h1>
            <p className="mx-auto max-w-2xl text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
              Junior Frontend Engineer specializing in Next.js, TypeScript, and high-fidelity interface design. Focused on building production-ready SaaS products.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" className="h-12 px-8 rounded-full group">
                View My Work
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <div className="flex items-center gap-2">
                <Button size="icon" variant="ghost" className="rounded-full h-12 w-12 hover:bg-secondary">
                  <Github className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="rounded-full h-12 w-12 hover:bg-secondary">
                  <Linkedin className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </motion.div>
        </Section>

        {/* Projects Section */}
        <Section id="projects">
          <div className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Featured Projects</h2>
            <p className="text-muted-foreground">A selection of my recent work in SaaS and FinTech.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </Section>

        {/* Skills Section */}
        {/* <Section id="skills" className="bg-secondary/20 rounded-3xl my-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-6">Technical Arsenal</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                I build robust, performant web applications using modern technologies. My focus is on clean architecture and reusable component systems.
              </p>
              <div className="space-y-6">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center gap-2 mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
                      {skill.icon}
                      {skill.name}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skill.tools.map((tool) => (
                        <SkillBadge key={tool} name={tool} className="bg-background" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-tr from-primary/10 to-primary/5 border border-primary/20 flex flex-col items-center justify-center p-12 text-center">
                <Code2 className="h-20 w-20 text-primary/40 mb-6" />
                <h3 className="text-xl font-bold mb-2">Hireable Talent</h3>
                <p className="text-muted-foreground text-sm">
                  Ready to contribute to high-impact teams and ship production-quality code from day one.
                </p>
              </div>
              <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-primary/20 blur-2xl" />
              <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
            </div>
          </div>
        </Section> */}

        {/* Contact Section */}
        <Section id="contact" className="text-center">
          <div className="mx-auto max-w-2xl py-12 px-8 rounded-3xl border border-border bg-card shadow-2xl">
            <h2 className="text-3xl font-bold mb-6">Ready to start a project?</h2>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button size="lg" className="rounded-full w-full sm:w-auto h-14 px-8">
                <Mail className="mr-2 h-5 w-5" />
                Shoot me an email
              </Button>
              <a href="www.linkedin.com/in/orit-samuel" className="font-medium hover:text-primary transition-colors flex items-center gap-1 group">
                View LinkedIn
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border/40 py-12 px-6">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6 text-muted-foreground text-sm text-center">
          <p>© 2026 Developer Portfolio. Built with Next.js & Tailwind CSS.</p>
          <div className="flex items-center gap-6">
          //  <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
            <a href="https://github.com/oritsamuel" className="hover:text-foreground transition-colors">GitHub</a>
            <a href="www.linkedin.com/in/orit-samuel" className="hover:text-foreground transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
