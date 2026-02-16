"use client"

import { ArrowUpRight } from "lucide-react"

const experiences = [
  {
    period: "2024 — 2025",
    title: "Junior Software Engineer",
    company: "Revive Medical Technologies",
    location: "Rawalpindi, Pakistan",
    description: "Worked on MERN-based applications with real-time audio and video integration. Contributed to UI/UX design and Agile software development practices.",
    skills: ["React", "Node.js", "MongoDB", "WebRTC", "Agile"],
  },
  {
    period: "2024",
    title: "Associate Software Engineer",
    company: "VentureDive",
    location: "Islamabad, Pakistan",
    description: "Developed MERN applications and WordPress-based solutions. Worked with Git, Linux, and Docker for application deployment.",
    skills: ["MERN Stack", "WordPress", "Docker", "Git", "Linux"],
  },
  {
    period: "2023",
    title: "Trainee Intern",
    company: "Quest Lab",
    location: "Islamabad, Pakistan",
    description: "Built Python automation scripts and web scraping pipelines. Improved workflow efficiency through process optimization.",
    skills: ["Python", "Web Scraping", "Automation"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-24">
      {/* Section header */}
      <div className="mb-16 flex items-end justify-between border-b border-border pb-6">
        <h2 className="text-4xl font-bold text-foreground lg:text-5xl">Experience</h2>
        <p className="hidden text-right text-sm text-muted-foreground md:block">
          Where I've worked
        </p>
      </div>

      {/* Experience list */}
      <div className="space-y-0">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="group grid grid-cols-1 gap-4 border-b border-border py-8 transition-colors hover:bg-secondary/30 lg:grid-cols-[200px_1fr] lg:gap-12 lg:px-4"
          >
            <div className="text-sm text-muted-foreground">
              {exp.period}
            </div>
            <div className="flex-1">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-foreground lg:text-2xl">
                    {exp.title}
                  </h3>
                  <p className="mt-1 text-primary">
                    {exp.company}
                    <span className="text-muted-foreground"> · {exp.location}</span>
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 -translate-x-2 translate-y-2 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
              </div>
              <p className="mb-4 text-muted-foreground">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
