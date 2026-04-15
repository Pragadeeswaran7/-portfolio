"use client"

import { GraduationCap, Target, Code2 } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              {"I'm a passionate web developer currently pursuing my Master of Computer Applications (MCA) at Dhanalakshmi Srinivasan University, Trichy. My journey in technology started with a curiosity about how websites work, and it has evolved into a deep passion for creating meaningful digital experiences."}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I specialize in building web applications using modern technologies and frameworks. I believe in writing clean, maintainable code and constantly learning new skills to stay updated with the ever-evolving tech landscape.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {"When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing knowledge with fellow developers."}
            </p>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Education</h3>
                  <p className="text-muted-foreground text-sm">
                    Master of Computer Applications (MCA)
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Dhanalakshmi Srinivasan University, Trichy
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Target size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Career Goals</h3>
                  <p className="text-muted-foreground text-sm">
                    Aspiring to become a full-stack developer and contribute to innovative projects that make a positive impact.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Code2 size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Interests</h3>
                  <p className="text-muted-foreground text-sm">
                    Web Development, Database Design, UI/UX, Machine Learning, and Open Source Contribution
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
