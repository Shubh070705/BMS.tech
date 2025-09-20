"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Star,
  Code,
  Database,
  TrendingUp,
  Phone,
  Mail,
  MessageCircle,
  ArrowRight,
  Zap,
  Menu,
  X,
  Globe,
  BarChart3,
  Shield,
  Clock,
  Users,
  CheckCircle,
  Lightbulb,
  Rocket,
  Target,
  Settings,
} from "lucide-react"
import { useEffect, useState, useRef } from "react"
import Image from "next/image"

export default function HomePage() {
  const [typedText, setTypedText] = useState("")
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [visibleSections, setVisibleSections] = useState(new Set())
  const [counters, setCounters] = useState({ projects: 0, clients: 0, years: 0 })
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showAllReviews, setShowAllReviews] = useState(false)

  const words = ["Powerful Digital", "Modern Web", "Scalable Backend", "Smart Marketing"]
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({})

  const allReviews = [
    {
      name: "Ravi Sharma",
      role: "Startup Founder",
      review:
        "BMS Tech delivered an exceptional website that perfectly captured our brand vision. The team's attention to detail and technical expertise is outstanding.",
    },
    {
      name: "Sneha Patel",
      role: "E-commerce Owner",
      review:
        "Our online store's performance improved dramatically after BMS Tech's optimization. Sales increased by 40% within the first month!",
    },
    {
      name: "Amit Verma",
      role: "Digital Agency",
      review:
        "Professional, reliable, and innovative. BMS Tech has become our go-to partner for complex full-stack projects. Highly recommended!",
    },
    {
      name: "Priya Singh",
      role: "Restaurant Owner",
      review:
        "The online ordering system they built for us is fantastic! Our customers love the smooth experience and we've seen a 60% increase in online orders.",
    },
    {
      name: "Rajesh Kumar",
      role: "Manufacturing Business",
      review:
        "BMS Tech transformed our outdated website into a modern, mobile-friendly platform. The lead generation has improved significantly.",
    },
    {
      name: "Kavya Reddy",
      role: "Fashion Designer",
      review:
        "They created a stunning portfolio website that perfectly showcases my work. The design is elegant and the site loads incredibly fast.",
    },
    {
      name: "Vikram Joshi",
      role: "Tech Startup",
      review:
        "The full-stack application they developed exceeded our expectations. Clean code, great performance, and delivered on time!",
    },
    {
      name: "Meera Gupta",
      role: "Healthcare Clinic",
      review:
        "Our appointment booking system is now seamless thanks to BMS Tech. Patients can easily book online and we've reduced administrative work.",
    },
    {
      name: "Arjun Nair",
      role: "Real Estate Agent",
      review:
        "The property listing website they built has helped me showcase properties beautifully. I'm getting more inquiries than ever before.",
    },
    {
      name: "Deepika Sharma",
      role: "Educational Institute",
      review:
        "BMS Tech developed our learning management system with great attention to user experience. Both students and teachers love using it.",
    },
    {
      name: "Rohit Agarwal",
      role: "Fitness Trainer",
      review:
        "The workout tracking app they created is exactly what I needed for my clients. It's user-friendly and has all the features we requested.",
    },
    {
      name: "Anita Desai",
      role: "Event Planner",
      review:
        "Their event management platform has streamlined our entire business process. We can now handle multiple events efficiently.",
    },
    {
      name: "Suresh Patel",
      role: "Automobile Dealer",
      review:
        "The inventory management system they built has revolutionized how we track our vehicles. Everything is organized and accessible.",
    },
    {
      name: "Pooja Mehta",
      role: "Interior Designer",
      review:
        "My new portfolio website is absolutely gorgeous! BMS Tech understood my aesthetic vision and brought it to life perfectly.",
    },
    {
      name: "Karan Singh",
      role: "Digital Marketer",
      review:
        "The analytics dashboard they developed gives us incredible insights into our campaigns. Data visualization is top-notch!",
    },
  ]

  const displayedReviews = showAllReviews ? allReviews : allReviews.slice(0, 3)

  const handleGetWebsite = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const subject = encodeURIComponent(`New Project Inquiry from ${formData.name}`)
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
      )
      const mailtoLink = `mailto:bmstechs.help@gmail.com?subject=${subject}&body=${body}`

      window.location.href = mailtoLink

      setFormData({ name: "", email: "", message: "" })
      alert("Email client opened! Please send the email to complete your inquiry.")
    } catch (error) {
      alert("There was an error. Please try again or contact us directly at bmstechs.help@gmail.com")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  useEffect(() => {
    const currentWord = words[currentWordIndex]
    const typingSpeed = isDeleting ? 50 : 100

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentWord) {
        setTimeout(() => setIsDeleting(true), 2000)
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false)
        setCurrentWordIndex((prev) => (prev + 1) % words.length)
      } else {
        setTypedText((prev) => (isDeleting ? prev.slice(0, -1) : currentWord.slice(0, prev.length + 1)))
      }
    }, typingSpeed)

    return () => clearTimeout(timer)
  }, [typedText, isDeleting, currentWordIndex, words])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]))
          }
        })
      },
      { threshold: 0.1 },
    )

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (visibleSections.has("stats")) {
      const animateCounter = (target: number, key: keyof typeof counters) => {
        let current = 0
        const increment = target / 50
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            current = target
            clearInterval(timer)
          }
          setCounters((prev) => ({ ...prev, [key]: Math.floor(current) }))
        }, 30)
      }

      animateCounter(50, "projects")
      animateCounter(100, "clients")
      animateCounter(3, "years")
    }
  }, [visibleSections])

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-md border-b-2 border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="BMS.tech Logo" width={40} height={40} className="rounded-full" />
              <span className="text-xl font-bold text-primary">BMS.tech</span>
            </div>

            <nav className="hidden md:flex items-center gap-6">
              <a href="#services" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Services
              </a>
              <a href="#pricing" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Pricing
              </a>
              <a href="/internship" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Internship
              </a>
              <a href="#reviews" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Reviews
              </a>
              <a href="#contact" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Contact
              </a>
              <Button onClick={handleGetWebsite} className="bg-primary text-white hover:bg-primary/90 px-4 py-2">
                Get Started
              </Button>
            </nav>

            <button
              className="md:hidden p-2 text-gray-700 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden border-t border-gray-100 bg-white">
              <div className="px-4 py-4 space-y-4">
                <a
                  href="#services"
                  className="block text-gray-700 hover:text-primary transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Services
                </a>
                <a
                  href="#pricing"
                  className="block text-gray-700 hover:text-primary transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Pricing
                </a>
                <a
                  href="/internship"
                  className="block text-gray-700 hover:text-primary transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Internship
                </a>
                <a
                  href="#reviews"
                  className="block text-gray-700 hover:text-primary transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Reviews
                </a>
                <a
                  href="#contact"
                  className="block text-gray-700 hover:text-primary transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </a>
                <Button
                  onClick={() => {
                    handleGetWebsite()
                    setMobileMenuOpen(false)
                  }}
                  className="w-full bg-primary text-white hover:bg-primary/90"
                >
                  Get Started
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      <section
        ref={(el) => (sectionRefs.current["hero"] = el)}
        id="hero"
        className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8 mt-16"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card opacity-50"></div>
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className={`space-y-8 transition-all duration-1000 ${visibleSections.has("hero") ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}
            >
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance leading-tight">
                  Transform Ideas into <span className="text-primary glow-text">{typedText}</span>
                  <span className="animate-pulse">|</span> Experiences
                </h1>
                <p className="text-xl text-muted-foreground text-pretty max-w-2xl">
                  Affordable websites, robust backends & data-driven marketing solutions. From concept to conversion, we
                  build digital experiences that drive results.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="text-lg px-8 py-6 bg-primary text-white hover:bg-primary/90 border-2 border-primary hover:scale-105 transition-all"
                  onClick={handleGetWebsite}
                >
                  Get Website <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Badge variant="secondary" className="px-3 py-1 animate-bounce">
                  Starts at ₹5,000
                </Badge>
                <span>•</span>
                <span className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer">
                  <Phone className="h-4 w-4" />
                  +91 8789115227
                </span>
              </div>
            </div>
            <div
              className={`relative transition-all duration-1000 delay-300 ${visibleSections.has("hero") ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"}`}
            >
              <div className="relative bg-card rounded-2xl p-8 neon-border hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                      <div
                        className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"
                        style={{ animationDelay: "0.5s" }}
                      ></div>
                      <div
                        className="w-3 h-3 bg-green-500 rounded-full animate-pulse"
                        style={{ animationDelay: "1s" }}
                      ></div>
                    </div>
                    <Badge variant="outline" className="animate-pulse">
                      Live Dashboard
                    </Badge>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Server Status</span>
                      <span className="text-green-500 flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        Online
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Performance</span>
                        <span className="text-primary">98.5%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full animate-pulse" style={{ width: "98.5%" }}></div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Load Time</span>
                        <span className="text-green-500">0.8s</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 rounded-full animate-pulse" style={{ width: "85%" }}></div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Security Score</span>
                        <span className="text-blue-500">A+</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full animate-pulse" style={{ width: "100%" }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="bg-primary/20 p-4 rounded-lg hover:bg-primary/30 transition-colors cursor-pointer">
                      <div className="flex items-center gap-2 mb-2">
                        <Globe className="h-5 w-5 text-primary hover:rotate-12 transition-transform" />
                        <span className="text-xs text-foreground font-medium">Active Users</span>
                      </div>
                      <div className="text-lg font-bold text-primary">1,247</div>
                    </div>
                    <div className="bg-secondary/20 p-4 rounded-lg hover:bg-secondary/30 transition-colors cursor-pointer">
                      <div className="flex items-center gap-2 mb-2">
                        <BarChart3 className="h-5 w-5 text-secondary hover:rotate-12 transition-transform" />
                        <span className="text-xs text-foreground font-medium">Conversions</span>
                      </div>
                      <div className="text-lg font-bold text-secondary">23.4%</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Shield className="h-4 w-4" />
                      <span>SSL Secured</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>99.9% Uptime</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={(el) => (sectionRefs.current["stats"] = el)}
        id="stats"
        className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30"
      >
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div
              className={`transition-all duration-700 ${visibleSections.has("stats") ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
            >
              <div className="text-4xl font-bold text-primary mb-2">{counters.projects}+</div>
              <div className="text-muted-foreground">Projects Completed</div>
            </div>
            <div
              className={`transition-all duration-700 delay-200 ${visibleSections.has("stats") ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
            >
              <div className="text-4xl font-bold text-primary mb-2">{counters.clients}+</div>
              <div className="text-muted-foreground">Happy Clients</div>
            </div>
            <div
              className={`transition-all duration-700 delay-400 ${visibleSections.has("stats") ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
            >
              <div className="text-4xl font-bold text-primary mb-2">{counters.years}+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={(el) => (sectionRefs.current["services"] = el)}
        id="services"
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div
            className={`text-center mb-16 transition-all duration-700 ${visibleSections.has("services") ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Our <span className="text-primary">Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From stunning websites to powerful backends, we deliver complete digital solutions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Code,
                title: "Web Development",
                description: "Modern, responsive websites built with cutting-edge technologies",
                price: "₹5,000 - ₹8,000",
                delay: 0,
              },
              {
                icon: Database,
                title: "Full-Stack & Backend",
                description: "Scalable backend solutions with robust database architecture",
                price: "₹10,000 - ₹15,000",
                delay: 200,
              },
              {
                icon: TrendingUp,
                title: "Digital Marketing",
                description: "Data-driven marketing strategies to grow your online presence",
                price: "Custom Quote",
                delay: 400,
              },
            ].map((service, i) => (
              <Card
                key={i}
                className={`card-hover bg-card border-border transition-all duration-700 hover:scale-105 group ${
                  visibleSections.has("services") ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                }`}
                style={{ transitionDelay: `${service.delay}ms` }}
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-8 w-8 text-primary hover:scale-110 transition-transform" />
                  </div>
                  <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-muted-foreground text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <div className="mt-3">
                    <span className="text-lg font-bold text-primary">{service.price}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="pt-4">
                    <a
                      href={`https://wa.me/918789115227?text=Hi%20BMS.tech!%20I%20need%20a%20full%20quotation%20for%20${service.title}%20services.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-3 rounded-lg text-sm font-medium transition-all hover:scale-105 w-full"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Get Full Quotation
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Our <span className="text-primary">Development Process</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From initial consultation to final deployment, we follow a proven process to deliver exceptional results
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-8">
              {[
                {
                  step: "01",
                  icon: Lightbulb,
                  title: "Discovery & Planning",
                  description:
                    "We start by understanding your business goals, target audience, and project requirements through detailed consultation.",
                  duration: "1-2 days",
                  deliverables: ["Project scope document", "Technical requirements", "Timeline & milestones"],
                },
                {
                  step: "02",
                  icon: Target,
                  title: "Design & Prototyping",
                  description:
                    "Our team creates wireframes, mockups, and interactive prototypes to visualize your project before development begins.",
                  duration: "3-5 days",
                  deliverables: ["UI/UX designs", "Interactive prototype", "Design system"],
                },
                {
                  step: "03",
                  icon: Code,
                  title: "Development & Testing",
                  description:
                    "We build your project using modern technologies, following best practices and conducting thorough testing throughout.",
                  duration: "1-3 weeks",
                  deliverables: ["Functional application", "Quality assurance", "Performance optimization"],
                },
                {
                  step: "04",
                  icon: Rocket,
                  title: "Launch & Support",
                  description:
                    "We deploy your project to production and provide ongoing support to ensure everything runs smoothly.",
                  duration: "1-2 days",
                  deliverables: ["Live deployment", "Documentation", "Training & support"],
                },
              ].map((process, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <process.icon className="h-8 w-8 text-primary" />
                    </div>
                    {i < 3 && <div className="w-0.5 h-16 bg-primary/20 mx-auto mt-4"></div>}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-bold text-white bg-primary px-3 py-1 rounded-full">
                        {process.step}
                      </span>
                      <span className="text-sm text-muted-foreground">{process.duration}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{process.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{process.description}</p>
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-foreground">Key Deliverables:</h4>
                      <ul className="space-y-1">
                        {process.deliverables.map((deliverable, j) => (
                          <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                            {deliverable}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="bg-card rounded-2xl p-8 border border-border shadow-lg">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold mb-2">Project Timeline</h3>
                  <p className="text-sm text-muted-foreground">Typical 2-4 week delivery</p>
                </div>

                <div className="space-y-4">
                  {[
                    { phase: "Discovery", progress: 100, color: "bg-green-500" },
                    { phase: "Design", progress: 100, color: "bg-blue-500" },
                    { phase: "Development", progress: 75, color: "bg-primary" },
                    { phase: "Testing", progress: 50, color: "bg-yellow-500" },
                    { phase: "Launch", progress: 25, color: "bg-secondary" },
                  ].map((phase, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{phase.phase}</span>
                        <span className="text-muted-foreground">{phase.progress}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full ${phase.color} rounded-full transition-all duration-1000`}
                          style={{ width: `${phase.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Settings className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-primary">Current Status</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Development phase in progress. Regular updates provided via WhatsApp and email.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Collaborative Approach",
                description:
                  "We work closely with you throughout the entire process, ensuring your vision is realized.",
              },
              {
                icon: Shield,
                title: "Quality Assurance",
                description:
                  "Rigorous testing and quality checks at every stage to deliver bug-free, high-performance solutions.",
              },
              {
                icon: Clock,
                title: "On-Time Delivery",
                description: "We respect deadlines and deliver projects on time without compromising on quality.",
              },
            ].map((benefit, i) => (
              <Card key={i} className="text-center p-6 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">
            Simple, <span className="text-primary">Transparent</span> Pricing
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="px-6 py-3 text-base">
              <Zap className="h-4 w-4 mr-2" />
              Basic Website: ₹5,000
            </Badge>
            <Badge variant="outline" className="px-6 py-3 text-base">
              <Database className="h-4 w-4 mr-2" />
              Full-Stack App: ₹12,000
            </Badge>
            <Badge variant="outline" className="px-6 py-3 text-base">
              <TrendingUp className="h-4 w-4 mr-2" />
              Marketing Package: Custom
            </Badge>
          </div>
        </div>
      </section>

      <section id="reviews" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What Our <span className="text-primary">Clients Say</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {displayedReviews.map((testimonial, i) => (
              <Card key={i} className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">"{testimonial.review}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button onClick={() => setShowAllReviews(!showAllReviews)} variant="outline" className="px-6 py-2">
              {showAllReviews ? "Show Less" : "Show More Reviews"}
            </Button>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to <span className="text-primary">Start Your Project?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Get in touch today and let's transform your ideas into reality
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-8">
              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                <span className="text-lg">+91 8789115227</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-lg">bmstechs.help@gmail.com</span>
              </div>
            </div>
          </div>

          <Card className="bg-card border-border max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-center">Start Your Project</CardTitle>
              <CardDescription className="text-center">
                Tell us about your project and we'll get back to you within 24 hours. Messages are sent directly to
                bmstechs.help@gmail.com
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input
                    name="name"
                    placeholder="Your Name"
                    className="bg-input border-border"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    className="bg-input border-border"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <Textarea
                  name="message"
                  placeholder="Brief description of your project..."
                  className="bg-input border-border min-h-[100px]"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                />
                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isSubmitting}
                  style={{
                    backgroundColor: "#2563eb",
                    color: "#ffffff",
                    border: "1px solid #2563eb",
                  }}
                >
                  {isSubmitting ? "Sending..." : "Send Message"} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Image src="/logo.png" alt="BMS.tech Logo" width={32} height={32} className="rounded-full" />
                <h3 className="text-xl font-bold text-primary">BMS.tech</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Transforming ideas into powerful digital experiences since 2020.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Web Development</li>
                <li>Full-Stack Solutions</li>
                <li>Digital Marketing</li>
                <li>SEO Optimization</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>About Us</li>
                <li>Portfolio</li>
                <li>Contact</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 BMS.tech. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/918789115227?text=Hi%20BMS.tech!%20I'm%20interested%20in%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float fixed bottom-6 right-6 z-50 rounded-full w-14 h-14 shadow-lg neon-border hover:scale-110 transition-transform animate-bounce"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  )
}
