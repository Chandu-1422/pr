"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  MapPin,
  Phone,
  Clock,
  Star,
  Heart,
  Share2,
  ExternalLink,
} from "lucide-react"

export function Footer() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const testimonials = [
    {
      name: "Sarah",
      role: "Startup Founder",
      company: "TechFlow",
      content: "WorkSpace transformed how we work. The community here is incredible!",
      rating: 5,
    },
    {
      name: "Ravi Kumar",
      role: "Freelance Designer",
      company: "Creative Studio",
      content: "Best co-working space in the city. Amazing amenities and perfect atmosphere.",
      rating: 5,
    },
    {
      name: "Preethi",
      role: "Marketing Director",
      company: "Growth Co",
      content: "Our team productivity increased 40% since joining WorkSpace. Highly recommended!",
      rating: 5,
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  return (
    <footer className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-64 h-64 bg-secondary rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-20 left-20 w-80 h-80 bg-secondary/50 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "3s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">What Our Members Say</h3>
            <p className="text-white/80">Join thousands of satisfied professionals</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 overflow-hidden">
              <CardContent className="p-8">
                <div className="relative h-32">
                  {testimonials.map((testimonial, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-all duration-700 ${
                        currentTestimonial === index ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                      }`}
                    >
                      <div className="text-center">
                        <div className="flex justify-center mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 text-secondary fill-current" />
                          ))}
                        </div>
                        <p className="text-white text-lg mb-4 italic">"{testimonial.content}"</p>
                        <div className="text-white/80">
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm">
                            {testimonial.role} at {testimonial.company}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-center mt-6 space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        currentTestimonial === index ? "bg-secondary" : "bg-white/30"
                      }`}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
  {/* Col 1: Logo + Company Info (2 cols wide) */}
  <div className="lg:col-span-2 space-y-6">
  <div className="flex items-center space-x-2">
    <Image
      src="/Ally LOGO.png" // <-- replace with your logo path
      alt="Ally Spaces Logo"
      width={160}      // adjust width as needed
      height={50}      // adjust height as needed
      className="object-contain"
    />
    </div>
    <p className="text-white/80 text-sm leading-relaxed">
      Empowering professionals with premium co-working spaces designed for productivity, collaboration, and
      growth across 35+ locations.
    </p>

    <div className="space-y-3">
      <div className="flex items-center space-x-3 text-white/80 text-sm">
        <MapPin className="w-6 h-6 text-secondary" />
        <span>1st Cross Rd, Green Garden Layout, Silver Springs Layout, Munnekollal, Bengaluru, Karnataka 560037</span>
      </div>
      <div className="flex items-center space-x-3 text-white/80 text-sm">
        <Phone className="w-4 h-4 text-secondary" />
        <span>+91-9980087792 / +91-9989607572</span>
      </div>
      <div className="flex items-center space-x-3 text-white/80 text-sm">
        <Mail className="w-4 h-4 text-secondary" />
        <span>enquiries@ally-spaces.com</span>
      </div>
    </div>

    <div className="flex space-x-4">
      {[
        { icon: Facebook, href: "https://www.facebook.com/allyspaces/", label: "Facebook" },
        { icon: Youtube, href: "https://www.youtube.com/channel/UCFNZFb56RIHPdonlGTjec4w", label: "Youtube" },
        { icon: Instagram, href: "https://www.instagram.com/allyspaces.in/?igsh=bzV3c2djYnZlc2lq#", label: "Instagram" },
        { icon: Linkedin, href: "https://in.linkedin.com/company/allycoworkingapp", label: "LinkedIn" },
      ].map(({ icon: Icon, href, label }) => (
        <a
          key={label}
          href={href}
          className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-secondary hover:scale-110 transition-all duration-300 group"
          aria-label={label}
        >
          <Icon className="w-5 h-5 text-white/80 group-hover:text-primary" />
        </a>
      ))}
    </div>
  </div>

  {/* Col 2: Quick Links + Services (1 col wide) */}
  <div className="lg:col-span-1 space-y-6">
    <h3 className="font-semibold text-lg text-white">Quick Links</h3>
    <div className="space-y-3">
      {[
        { href: "/", label: "Home" },
        { href: "/about", label: "About Us" },
        { href: "/services", label: "Our Services" },
        { href: "/blog", label: "Blog & Insights" },
        { href: "/contact", label: "Contact" },
      ].map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="block text-white/80 hover:text-secondary transition-colors text-sm hover:translate-x-1 transform duration-300"
        >
          {label}
        </Link>
      ))}
    </div>

    <div className="pt-4">
      <h4 className="font-semibold text-white mb-3">Services</h4>
      <div className="space-y-2">
        {["Hot Desks", "Private Offices", "Meeting Rooms", "Virtual Offices", "Event Spaces"].map((service) => (
          <p key={service} className="text-white/70 text-sm">
            {service}
          </p>
        ))}
      </div>
    </div>
  </div>

  {/* Col 3: Newsletter (2 cols wide) */}
  <div className="lg:col-span-2 space-y-6">
    <h3 className="font-semibold text-lg text-white">Stay Connected</h3>
    <p className="text-white/80 text-sm leading-relaxed">
      Get exclusive updates, workspace tips, and member-only offers delivered to your inbox.
    </p>

    <form onSubmit={handleSubscribe} className="space-y-4">
      <div className="relative">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-white/10 border-white/30 text-white placeholder:text-white/60 focus:border-secondary focus:ring-2 focus:ring-secondary/20"
          required
        />
      </div>
      <Button
        type="submit"
        className="w-full bg-gradient-to-r from-secondary to-secondary/90 text-secondary-foreground hover:from-secondary/90 hover:to-secondary font-semibold hover-lift shadow-lg"
        disabled={isSubscribed}
      >
        {isSubscribed ? (
          <>
            <span className="mr-2">✓</span>
            Subscribed!
          </>
        ) : (
          <>
            <Mail className="w-4 h-4 mr-2" />
            Subscribe Now
          </>
        )}
      </Button>
    </form>

    <div className="pt-4">
      <h4 className="font-semibold text-white mb-3">Prime Locations</h4>
      <div className="space-y-2">
        {["Hyderabad", "Bangalore", "Chennai", "NCR Delhi", "Pune"].map(
          (benefit) => (
            <div key={benefit} className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
              <span className="text-white/70 text-sm">{benefit}</span>
            </div>
          ),
        )}
      </div>
    </div>
  </div>

  {/* Col 4: Member Benefits (1 col wide) */}
  <div className="lg:col-span-1 space-y-6">
    <h4 className="font-semibold text-white mb-3">Member Benefits</h4>
    <div className="space-y-2">
      {["24/7 Access", "Global Network", "Premium Amenities", "Community Events", "Business Support"].map(
        (benefit) => (
          <div key={benefit} className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
            <span className="text-white/70 text-sm">{benefit}</span>
          </div>
        ),
      )}
    </div>
  </div>
</div>


        <div className="border-t border-white/20 pt-8">
        <div className="flex justify-center">
          <p className="text-white/60 text-sm">
            © 2023 Ally Spaces. All rights reserved.
          </p>
        </div>
      </div>
      </div>
    </footer>
  )
}
