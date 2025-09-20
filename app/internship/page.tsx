"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Code,
  Database,
  TrendingUp,
  Phone,
  Mail,
  MessageCircle,
  ArrowRight,
  Clock,
  Users,
  Award,
  BookOpen,
  Laptop,
  Target,
} from "lucide-react"
import { useState } from "react"
import Image from "next/image"

export default function InternshipPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const whatsappMessage = `Hi BMS.tech! I'm interested in the ${formData.course} internship program.%0A%0AName: ${formData.name}%0AEmail: ${formData.email}%0APhone: ${formData.phone}%0A%0AMessage: ${formData.message}`
    window.open(`https://wa.me/918789115227?text=${whatsappMessage}`, "_blank")
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-md border-b-2 border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="BMS.tech Logo" width={40} height={40} className="rounded-full" />
              <span className="text-xl font-bold text-primary">BMS.tech</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="/" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Home
              </a>
              <a href="/#services" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Services
              </a>
              <a href="/#contact" className="text-gray-700 hover:text-primary transition-colors font-medium">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-7xl mx-auto text-center">
          <div className="space-y-6">
            <Badge variant="outline" className="px-4 py-2 text-base">
              <Award className="h-4 w-4 mr-2" />
              Industry-Ready Training
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance leading-tight">
              Launch Your <span className="text-primary">Tech Career</span> with BMS.tech
            </h1>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Get hands-on experience with real projects, mentorship from industry experts, and build a portfolio that
              stands out. Join our comprehensive internship programs in Web Development, Full-Stack Development, and
              Digital Marketing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-6 bg-primary text-white hover:bg-primary/90">
                Apply Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 bg-transparent"
                onClick={() => {
                  window.open(
                    "https://wa.me/918789115227?text=Hi%20BMS.tech!%20I%20want%20to%20know%20more%20about%20your%20internship%20programs.",
                    "_blank",
                  )
                }}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Chat with Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Internship Programs */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Our <span className="text-primary">Internship Programs</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose from our specialized programs designed to give you real-world experience
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Code,
                title: "Web Development",
                duration: "3-6 Months",
                description: "Master modern web technologies and build responsive, user-friendly websites",
                skills: [
                  "HTML5 & CSS3",
                  "JavaScript & React",
                  "Responsive Design",
                  "Version Control (Git)",
                  "Web Performance",
                ],
                projects: "5+ Real Projects",
              },
              {
                icon: Database,
                title: "Full-Stack Development",
                duration: "4-6 Months",
                description: "Learn both frontend and backend development to become a complete developer",
                skills: [
                  "React & Next.js",
                  "Node.js & Express",
                  "Database Design",
                  "API Development",
                  "Cloud Deployment",
                ],
                projects: "3+ Full-Stack Apps",
              },
              {
                icon: TrendingUp,
                title: "Digital Marketing",
                duration: "2-4 Months",
                description: "Master digital marketing strategies and grow businesses online",
                skills: [
                  "SEO & SEM",
                  "Social Media Marketing",
                  "Content Strategy",
                  "Analytics & Reporting",
                  "Campaign Management",
                ],
                projects: "Real Campaign Experience",
              },
            ].map((program, i) => (
              <Card key={i} className="bg-card border-border hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <program.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{program.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">{program.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">{program.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">{program.projects}</span>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Skills You'll Learn:</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {program.skills.map((skill, j) => (
                        <li key={j}>• {skill}</li>
                      ))}
                    </ul>
                  </div>
                  <Button className="w-full mt-4" onClick={() => setFormData({ ...formData, course: program.title })}>
                    Apply for {program.title}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Why Choose <span className="text-primary">BMS.tech Internship?</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Laptop,
                title: "Hands-on Projects",
                description: "Work on real client projects and build a professional portfolio",
              },
              {
                icon: Users,
                title: "Expert Mentorship",
                description: "Learn from experienced developers and marketers in the industry",
              },
              {
                icon: Award,
                title: "Certificate",
                description: "Receive industry-recognized completion certificate",
              },
              {
                icon: BookOpen,
                title: "Flexible Learning",
                description: "Part-time and full-time options available to fit your schedule",
              },
            ].map((feature, i) => (
              <Card key={i} className="text-center bg-card border-border">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to <span className="text-primary">Start Your Journey?</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Fill out the form below and we'll get back to you within 24 hours
            </p>
          </div>

          <Card className="bg-card border-border max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-center">Apply for Internship</CardTitle>
              <CardDescription className="text-center">
                Choose your preferred program and tell us about yourself
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input
                    name="name"
                    placeholder="Your Full Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="bg-input border-border"
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-input border-border"
                  />
                </div>
                <Input
                  name="phone"
                  placeholder="Your Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="bg-input border-border"
                />
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleInputChange}
                  required
                  className="w-full p-3 rounded-md border border-border bg-input text-foreground"
                >
                  <option value="">Select Internship Program</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Full-Stack Development">Full-Stack Development</option>
                  <option value="Digital Marketing">Digital Marketing</option>
                </select>
                <Textarea
                  name="message"
                  placeholder="Tell us about your background, goals, and why you want to join this program..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className="bg-input border-border min-h-[120px]"
                />
                <Button type="submit" className="w-full" size="lg">
                  Submit Application <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="text-center mt-8">
            <p className="text-muted-foreground mb-4">Have questions? Contact us directly:</p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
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
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Image src="/logo.png" alt="BMS.tech Logo" width={32} height={32} className="rounded-full" />
            <h3 className="text-xl font-bold text-primary">BMS.tech</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-4">Transforming careers through quality internship programs</p>
          <div className="text-center text-sm text-muted-foreground">
            <p>&copy; 2024 BMS.tech. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/918789115227?text=Hi%20BMS.tech!%20I'm%20interested%20in%20your%20internship%20programs."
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
