"use client"

import { Github, Linkedin, Mail, MapPin, Phone, ArrowDown, Download } from "lucide-react"

const roles = ["Software Developer", "Data Analyst", "Full-Stack Developer", "UI/UX Designer"]

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background pattern */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
      </div>

      {/* Main content */}
      <div className="relative flex min-h-screen flex-col justify-center py-20">
        <div className="mb-8">
          <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
            Open for Work 
          </span>
        </div>

        {/* Name - Large typography */}
        <h1 className="mb-6 text-6xl font-bold tracking-tight text-foreground sm:text-7xl lg:text-8xl xl:text-9xl">
          <span className="block">Hamda</span>
          <span className="block text-primary">Zahir</span>
        </h1>

        {/* Roles marquee */}
        <div className="relative mb-8 h-12 overflow-hidden">
          <div className="animate-marquee flex whitespace-nowrap">
            {[...roles, ...roles, ...roles, ...roles].map((role, i) => (
              <span key={i} className="mx-4 flex items-center text-xl text-muted-foreground lg:text-2xl">
                <span className="mr-4 h-2 w-2 rounded-full bg-accent" />
                {role}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground lg:text-xl">
          Software engineer and MSc Business Analytics student passionate about building 
          data-driven solutions. Skilled in Python, SQL, and full-stack development with 
          expertise in Power BI, Azure, and modern analytics tools.
        </p>

        {/* Contact info row */}
        <div className="mb-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
          <a href="mailto:hamdazahir01@gmail.com" className="flex items-center gap-2 transition-colors hover:text-primary">
            <Mail className="h-4 w-4" />
            hamdazahir01@gmail.com
          </a>
          <span className="flex items-center gap-2">
            <Phone className="h-4 w-4" />
            +358 449 843448
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Oulu, Finland
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            <Mail className="h-4 w-4" />
            Get in Touch
          </a>
          <a
            href="https://linkedin.com/in/hamda-zahir"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-foreground/20 px-8 py-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href="https://github.com/hamda-zahir"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-foreground/20 px-8 py-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-border pt-8 sm:grid-cols-4">
          <div>
            <p className="text-4xl font-bold text-foreground">~1</p>
            <p className="text-sm text-muted-foreground">Year Experience</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-foreground">8+</p>
            <p className="text-sm text-muted-foreground">Projects Built</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-foreground">2</p>
            <p className="text-sm text-muted-foreground">Certifications</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-foreground">3</p>
            <p className="text-sm text-muted-foreground">Languages</p>
          </div>
        </div>

        {/* Scroll indicator */}
        <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground">
          <ArrowDown className="h-6 w-6" />
        </a>
      </div>
    </section>
  )
}
