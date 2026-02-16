import { GraduationCap, Award, ExternalLink } from "lucide-react"

const education = [
  {
    degree: "Master's in Business Analytics",
    field: "Computer Science and Engineering",
    institution: "University of Oulu",
    location: "Oulu, Finland",
    period: "2025 — 2027",
    gpa: "4.6/5.00",
    highlights: ["Data Analytics", "Machine Learning", "Statistical Modeling"],
    current: true,
  },
  {
    degree: "Bachelor's in Software Engineering",
    field: "Software Engineering",
    institution: "NUCES FAST",
    location: "Islamabad, Pakistan",
    period: "2020 — 2024",
    gpa: "3.23/4.00",
    highlights: ["Software Engineering", "Algorithms", "Mathematics"],
    current: false,
  },
]

const certifications = [
  {
    title: "AWS Certified Cloud Foundations",
    issuer: "Amazon Web Services",
  },
  {
    title: "Google Data Analytics",
    issuer: "Google",
  },
]

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 py-24">
      {/* Section header */}
      <div className="mb-16 flex items-end justify-between border-b border-border pb-6">
        <h2 className="text-4xl font-bold text-foreground lg:text-5xl">Education</h2>
        <p className="hidden text-right text-sm text-muted-foreground md:block">
          Academic background
        </p>
      </div>

      {/* Education timeline */}
      <div className="mb-12 space-y-6">
        {education.map((edu, index) => (
          <div
            key={index}
            className={`relative rounded-2xl border bg-card p-6 transition-all hover:shadow-lg lg:p-8 ${edu.current ? 'border-primary' : 'border-border hover:border-primary/50'}`}
          >
            {edu.current && (
              <div className="absolute -top-3 right-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-foreground" />
                  Current
                </span>
              </div>
            )}
            
            <div className="grid gap-6 lg:grid-cols-[1fr_auto]">
              <div>
                <div className="mb-4 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{edu.degree}</h3>
                    <p className="text-muted-foreground">{edu.field}</p>
                  </div>
                </div>
                
                <div className="mb-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="font-medium text-primary">{edu.institution}</span>
                  <span>{edu.location}</span>
                  <span>{edu.period}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {edu.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center">
                <div className="rounded-xl bg-secondary px-6 py-4 text-center">
                  <p className="text-2xl font-bold text-foreground">{edu.gpa}</p>
                  <p className="text-xs text-muted-foreground">CGPA</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div>
        <h3 className="mb-6 text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Certifications
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-foreground">{cert.title}</p>
                <p className="text-sm text-muted-foreground">{cert.issuer}</p>
              </div>
              <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
