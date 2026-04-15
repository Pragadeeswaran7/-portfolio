"use client"

import { Briefcase, Calendar } from "lucide-react"

const experiences = [
  {
    title: "Intern",
    company: "To be updated",
    period: "Coming Soon",
    description:
      "Currently seeking internship opportunities in web development and software engineering to gain industry experience and apply my skills in real-world projects.",
    isPlaceholder: true,
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Experience
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My professional journey and work experience
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-8 pb-8 last:pb-0">
              {/* Timeline line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
              
              {/* Timeline dot */}
              <div className="absolute left-0 top-0 w-2 h-2 -translate-x-1/2 rounded-full bg-primary" />

              <div className={`p-6 rounded-lg border ${exp.isPlaceholder ? 'bg-card/50 border-dashed border-border' : 'bg-card border-border hover:border-primary/50'} transition-colors`}>
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {exp.title}
                    </h3>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <Briefcase size={14} />
                      {exp.company}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm px-3 py-1 rounded-full bg-secondary">
                    <Calendar size={14} />
                    {exp.period}
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
