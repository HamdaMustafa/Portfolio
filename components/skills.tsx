"use client"

const skillGroups = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "SQL", "Java", "C++", "PHP", "HTML/CSS"],
  },
  {
    title: "Data & ML",
    skills: ["Power BI", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch", "MATLAB"],
  },
  {
    title: "Cloud & Databases",
    skills: ["PostgreSQL", "MongoDB", "AWS S3", "AWS Lambda", "AWS EC2", "Azure"],
  },
  {
    title: "Tools & DevOps",
    skills: ["Git", "Docker", "Jenkins", "GitHub Actions", "VS Code", "Postman", "Linux"],
  },
  {
    title: "Methods",
    skills: ["Agile", "Scrum", "CI/CD", "Data Modeling", "Data Privacy", "Technical Docs"],
  },
]

const spokenLanguages = [
  { name: "English", level: "Fluent" },
  { name: "Urdu", level: "Native" },
  { name: "Finnish", level: "A1.3+" },
]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-24">
      {/* Section header */}
      <div className="mb-16 flex items-end justify-between border-b border-border pb-6">
        <h2 className="text-4xl font-bold text-foreground lg:text-5xl">Skills</h2>
        <p className="hidden text-right text-sm text-muted-foreground md:block">
          Technologies I work with
        </p>
      </div>

      {/* Skills grid */}
      <div className="mb-12 space-y-8">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 text-sm font-medium uppercase tracking-widest text-muted-foreground">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Languages spoken */}
      <div className="rounded-2xl border border-border bg-card p-6 lg:p-8">
        <h3 className="mb-6 text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Languages Spoken
        </h3>
        <div className="grid gap-6 sm:grid-cols-3">
          {spokenLanguages.map((lang) => (
            <div key={lang.name} className="text-center">
              <p className="text-2xl font-bold text-foreground">{lang.name}</p>
              <p className="text-sm text-muted-foreground">{lang.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
