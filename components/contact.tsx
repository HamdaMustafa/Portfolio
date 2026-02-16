import { Mail, Github, Linkedin, MapPin, Phone, ArrowUpRight, Send } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-24">
      {/* Section header */}
      <div className="mb-16 flex items-end justify-between border-b border-border pb-6">
        <h2 className="text-4xl font-bold text-foreground lg:text-5xl">Contact</h2>
        <p className="hidden text-right text-sm text-muted-foreground md:block">
          {"Let's connect"}
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Left - Big CTA */}
        <div>
          <h3 className="mb-6 text-3xl font-bold text-foreground lg:text-4xl">
            {"Interested in working together? Let's talk."}
          </h3>
          <p className="mb-8 text-lg text-muted-foreground">
            {"I'm currently looking for opportunities where I can contribute to reporting, AI initiatives, and modern data environments."}
          </p>
          
          <a
            href="mailto:hamdazahir01@gmail.com"
            className="group mb-8 inline-flex items-center gap-3 text-xl font-medium text-foreground transition-colors hover:text-primary"
          >
            hamdazahir01@gmail.com
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>

          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:hamdazahir01@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Send className="h-4 w-4" />
              Send Email
            </a>
            <a
              href="https://linkedin.com/in/hamda-zahir"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Right - Contact cards */}
        <div className="space-y-4">
          <a
            href="mailto:hamdazahir01@gmail.com"
            className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
              <Mail className="h-5 w-5 text-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium text-foreground">hamdazahir01@gmail.com</p>
            </div>
            <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </a>

          <a
            href="tel:+358449843448"
            className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
              <Phone className="h-5 w-5 text-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium text-foreground">+358 449 843448</p>
            </div>
            <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </a>

          <a
            href="https://linkedin.com/in/hamda-zahir"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
              <Linkedin className="h-5 w-5 text-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">LinkedIn</p>
              <p className="font-medium text-foreground">hamda-zahir</p>
            </div>
            <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </a>

          <a
            href="https://github.com/hamda-zahir"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
              <Github className="h-5 w-5 text-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">GitHub</p>
              <p className="font-medium text-foreground">hamda-zahir</p>
            </div>
            <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </a>

          <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
              <MapPin className="h-5 w-5 text-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Location</p>
              <p className="font-medium text-foreground">Oulu, Finland</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Hamda Zahir
        </p>
        <div className="flex items-center gap-6">
          <a href="https://github.com/hamda-zahir" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
            <Github className="h-5 w-5" />
          </a>
          <a href="https://linkedin.com/in/hamda-zahir" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href="mailto:hamdazahir01@gmail.com" className="text-muted-foreground transition-colors hover:text-foreground">
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </footer>
    </section>
  )
}
