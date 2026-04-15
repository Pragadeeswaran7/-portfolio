"use client"

import { useEffect, useState } from "react"
import { ArrowDown, Download, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

const roles = [
  "Web Developer",
  "Tech Enthusiast",
  "Problem Solver",
  "MCA Student",
]

export function HeroSection() {
  const [currentRole, setCurrentRole] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const role = roles[currentRole]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < role.length) {
            setDisplayText(role.slice(0, displayText.length + 1))
          } else {
            setTimeout(() => setIsDeleting(true), 2000)
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1))
          } else {
            setIsDeleting(false)
            setCurrentRole((prev) => (prev + 1) % roles.length)
          }
        }
      },
      isDeleting ? 50 : 100
    )
    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentRole])

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5 pointer-events-none" />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <p className="text-primary text-sm tracking-widest uppercase mb-4 animate-fade-in">
          Welcome to my portfolio
        </p>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
          <span className="text-balance">{"Hi, I'm "}</span>
          <span className="text-primary">Pragadeeswaran D</span>
        </h1>

        <div className="h-8 mb-8">
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground">
            MCA Student |{" "}
            <span className="text-primary">
              {displayText}
              <span className="animate-pulse">|</span>
            </span>
          </p>
        </div>

        <p className="text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
          Passionate about building innovative web solutions and exploring new technologies.
          Currently pursuing Master of Computer Applications at Dhanalakshmi Srinivasan University, Trichy.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="group"
            asChild
          >
            <a href="#contact">
              <Mail className="mr-2 h-4 w-4" />
              Contact Me
            </a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="group"
            asChild
          >
            <a href="/resume.pdf" download>
              <Download className="mr-2 h-4 w-4 group-hover:animate-bounce" />
              Download Resume
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
        aria-label="Scroll to about section"
      >
        <ArrowDown size={24} />
      </a>
    </section>
  )
}
