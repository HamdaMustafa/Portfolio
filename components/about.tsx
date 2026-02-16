"use client"

import { Target, Lightbulb, Rocket, Code, Database, LineChart } from "lucide-react"

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24">
      {/* Section header */}
      <div className="mb-16 flex items-end justify-between border-b border-border pb-6">
        <h2 className="text-4xl font-bold text-foreground lg:text-5xl">About</h2>
        <p className="hidden text-right text-sm text-muted-foreground md:block">
          Get to know me
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Left - Big quote style */}
        <div>
          <p className="mb-8 text-3xl font-medium leading-snug text-foreground lg:text-4xl">
            {"I build "}
            <span className="text-primary">data-driven solutions</span>
            {" that bridge the gap between complex analytics and intuitive user experiences."}
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {"Currently pursuing my Master's in Business Analytics at the University of Oulu, I'm deepening my expertise in machine learning, statistical modeling, and modern data management. My journey spans from building real-time telemedicine platforms to crafting automation pipelines and developing cloud-based solutions."}
          </p>
        </div>

        {/* Right - Interest cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary hover:shadow-lg">
            <Code className="mb-4 h-8 w-8 text-primary" />
            <h3 className="mb-2 font-semibold text-foreground">Full-Stack Dev</h3>
            <p className="text-sm text-muted-foreground">
              Building end-to-end applications with React, Node.js, and modern frameworks
            </p>
          </div>
          
          <div className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary hover:shadow-lg">
            <Database className="mb-4 h-8 w-8 text-primary" />
            <h3 className="mb-2 font-semibold text-foreground">Data Engineering</h3>
            <p className="text-sm text-muted-foreground">
              Designing scalable data pipelines and cloud infrastructure
            </p>
          </div>
          
          <div className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary hover:shadow-lg">
            <LineChart className="mb-4 h-8 w-8 text-primary" />
            <h3 className="mb-2 font-semibold text-foreground">Analytics</h3>
            <p className="text-sm text-muted-foreground">
              Transforming raw data into actionable insights with Power BI and Python
            </p>
          </div>
          
          <div className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary hover:shadow-lg">
            <Rocket className="mb-4 h-8 w-8 text-primary" />
            <h3 className="mb-2 font-semibold text-foreground">AI Initiatives</h3>
            <p className="text-sm text-muted-foreground">
              Exploring ML models and AI-powered solutions for real-world problems
            </p>
          </div>
        </div>
      </div>

      {/* What I'm looking for */}
      <div className="mt-16 rounded-2xl border border-border bg-card p-8 lg:p-12">
        <div className="grid gap-8 lg:grid-cols-3">
          <div>
            <Target className="mb-4 h-8 w-8 text-primary" />
            <h3 className="mb-2 text-lg font-semibold text-foreground">Seeking</h3>
            <p className="text-muted-foreground">
              Oppurtunities      where I can apply analytical and technical skills in modern business contexts
            </p>
          </div>
          <div>
            <Lightbulb className="mb-4 h-8 w-8 text-primary" />
            <h3 className="mb-2 text-lg font-semibold text-foreground">Interested In</h3>
            <p className="text-muted-foreground">
              AI initiatives, reporting systems, Power BI, Azure, and modern data management environments
            </p>
          </div>
          <div>
            <Rocket className="mb-4 h-8 w-8 text-primary" />
            <h3 className="mb-2 text-lg font-semibold text-foreground">Goal</h3>
            <p className="text-muted-foreground">
              Contribute to impactful projects while growing expertise in analytics and data-driven environments
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
