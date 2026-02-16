"use client"

import { ArrowUpRight, Layers, Video, ShoppingCart, Cloud, Eye, Utensils, BarChart3, Database } from "lucide-react"

const featuredProjects = [
  {
    title: "Invision360",
    tagline: "2D to 3D Floor Plan Reconstruction",
    description: "Developed and evaluated a prototype system for automated 2D-to-3D floor plan reconstruction with <5% rendering error.",
    icon: Layers,
    skills: ["OpenCV", "Python", "3D Visualization"],
  },
  {
    title: "Telstroke",
    tagline: "Real-time Telemedicine Platform",
    description: "Built a real-time telemedicine platform analyzing system reliability and latency in remote consultation scenarios.",
    icon: Video,
    skills: ["WebRTC", "MERN Stack", "Real-time"],
  },
]

const projects = [
  {
    title: "FoodCart",
    description: "Distributed e-commerce web application using containerization and cloud deployment",
    icon: ShoppingCart,
    skills: ["Docker", "Cloud", "Full Stack"],
  },
  {
    title: "CustomerManagement",
    description: "Cloud-based system with secure data storage, access control, and automation",
    icon: Cloud,
    skills: ["AWS", "Security", "Automation"],
  },
  {
    title: "ImageSense",
    description: "Image classification model for visual data analysis with ML algorithms",
    icon: Eye,
    skills: ["Python", "ML", "Classification"],
  },
  {
    title: "MealMap",
    description: "Recipe & nutrition data analysis using Pandas/NumPy with dietary insights",
    icon: Utensils,
    skills: ["Python", "Pandas", "Data Analysis"],
  },
  {
    title: "Power BI Dashboard",
    description: "Interactive dashboards for KPI visualization with DAX measures",
    icon: BarChart3,
    skills: ["Power BI", "DAX", "Data Modeling"],
  },
  {
    title: "CustomerEye",
    description: "Cloud-based data management solution with secure storage and automation",
    icon: Database,
    skills: ["Cloud", "Automation", "Analytics"],
  },
]

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-24">
      {/* Section header */}
      <div className="mb-16 flex items-end justify-between border-b border-border pb-6">
        <h2 className="text-4xl font-bold text-foreground lg:text-5xl">Projects</h2>
        <p className="hidden text-right text-sm text-muted-foreground md:block">
          Selected work
        </p>
      </div>

      {/* Featured projects - Large cards */}
      <div className="mb-12 grid gap-6 lg:grid-cols-2">
        {featuredProjects.map((project) => {
          const Icon = project.icon
          return (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary hover:shadow-lg lg:p-10"
            >
              <div className="relative z-10">
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <ArrowUpRight className="h-6 w-6 -translate-x-2 translate-y-2 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                </div>
                <p className="mb-2 text-sm font-medium uppercase tracking-wider text-primary">{project.tagline}</p>
                <h3 className="mb-4 text-2xl font-bold text-foreground lg:text-3xl">{project.title}</h3>
                <p className="mb-6 text-muted-foreground">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-secondary px-3 py-1 text-sm font-medium text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Other projects - Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const Icon = project.icon
          return (
            <div
              key={project.title}
              className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary hover:shadow-lg"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
                  <Icon className="h-6 w-6 text-foreground" />
                </div>
                <ArrowUpRight className="h-5 w-5 -translate-x-2 translate-y-2 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{project.title}</h3>
              <p className="mb-4 text-sm text-muted-foreground">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-secondary px-2.5 py-1 text-xs text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
