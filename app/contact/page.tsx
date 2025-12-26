"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    phone: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = document.querySelectorAll(".fade-in-up")
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setIsSubmitting(true)
  setSubmitStatus("idle")

  try {
    const formBody = new URLSearchParams({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message,
    })

    await fetch(
      "https://script.google.com/macros/s/AKfycbxkG8tMJ6SfnseXbSQ3Dhb6F6xwUEYvPEEKE0UPFK_Y2xbB74ZAT3PFGypz-gHncnio_Q/exec",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formBody.toString(),
      }
    )

    setSubmitStatus("success")
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    })

  } catch (error) {
    console.error(error)
    setSubmitStatus("error")
  } finally {
    setIsSubmitting(false)
  }
}





  const faqData = [
    {
      question: "Can I book meeting rooms and event spaces?",
      answer:
        "Yes, all members have access to our meeting rooms which can be booked through our mobile app or website up to 30 days in advance. We also have event spaces available for workshops, networking events, and corporate functions.",
    },
    {
      question: "Is there parking and transportation access?",
      answer:
        "Most of our locations offer parking facilities. We're strategically located near public transportation hubs, and many locations offer bike storage and EV charging stations.",
    },
    {
      question: "What amenities and services are included?",
      answer:
        "All memberships include high-speed WiFi, printing services, premium coffee/tea, phone booths, lounge areas, and mail handling. Premium locations offer additional amenities like fitness centers, rooftop terraces, and concierge services.",
    },
    {
      question: "Can I access multiple locations worldwide?",
      answer:
        "Yes, our Global Access membership allows you to work from any of our 35+ locations worldwide. Day passes at partner locations are included, and you can book workspace in advance through our app.",
    },
    {
      question: "Do you offer day passes and trial periods?",
      answer:
        "Day passes are available depending on location. We also offer a 7-day free trial for new members to experience our workspace before committing to a membership plan.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Get in Touch Section with Background Video */}
<section className="relative pt-24 pb-16 flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/5">
  {/* Background Video */}
  <video
    className="absolute inset-0 w-full h-full object-cover opacity-70 blur-[2px]"
    autoPlay
    loop
    muted
    playsInline
  >
    <source src="/grady.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* Soft overlay for readability */}
  <div className="absolute inset-0 bg-black/50"></div>

  {/* Floating gradient elements (kept from your original design) */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute top-20 right-20 w-64 h-64 bg-secondary rounded-full blur-3xl animate-float"></div>
    <div
      className="absolute bottom-20 left-20 w-80 h-80 bg-primary rounded-full blur-3xl animate-float"
      style={{ animationDelay: "2s" }}
    ></div>
  </div>

  {/* Content */}
  <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
    <div className="max-w-4xl mx-auto text-center fade-in-up">
      <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 text-balance">
        Get in <span className="text-secondary">Touch</span>
      </h1>
      <p className="text-xl text-white/90 leading-relaxed text-pretty">
        Ready to transform your work experience? We're here to help you find the perfect workspace solution.
      </p>
    </div>
  </div>
</section>


      {/* Contact Section */}
<section className="py-20 bg-background">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
      
      {/* Contact Form */}
      <div className="fade-in-up">
        <Card className="hover-lift border-0 shadow-xl">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-card-foreground mb-6">Send us a Message</h2>

            {submitStatus === "success" && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-800 font-medium">
                  ✓ Message sent successfully! We'll get back to you within 24 hours.
                </p>
              </div>
            )}

            {submitStatus === "error" && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-800 font-medium">
                  ✗ Something went wrong. Please try again or contact us directly.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Full Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full transition-all duration-300 focus:ring-2 focus:ring-secondary"
                    placeholder="Your full name"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full transition-all duration-300 focus:ring-2 focus:ring-secondary"
                    placeholder="your.email@example.com"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                  Phone Number
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  pattern="[0-9]{10}"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full transition-all duration-300 focus:ring-2 focus:ring-secondary"
                  placeholder="Enter your 10-digit number"
                  disabled={isSubmitting}
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full transition-all duration-300 focus:ring-2 focus:ring-secondary"
                  placeholder="What can we help you with?"
                  disabled={isSubmitting}
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full min-h-32 transition-all duration-300 focus:ring-2 focus:ring-secondary"
                  placeholder="Tell us more about your workspace needs..."
                  disabled={isSubmitting}
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-primary to-primary/90 text-primary-foreground hover:from-primary/90 hover:to-primary font-semibold py-3 hover-lift group disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

            {/* Contact Info & Map */}
            <div className="space-y-8 fade-in-up">
              {/* Contact Information */}
              <Card className="hover-lift border-0 shadow-xl">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold text-card-foreground mb-6">Contact Information</h2>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4 group">
                      <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/80 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <MapPin className="w-6 h-6 text-secondary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-card-foreground mb-1">Headquarters</h3>
                        <p className="text-muted-foreground">
                          1st Cross Rd, Green Garden Layout,
                          <br />
                          Silver Springs Layout, Munnekollal,
                          <br />
                          Bengaluru, Karnataka 560037
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 group">
                      <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/80 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Phone className="w-6 h-6 text-secondary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-card-foreground mb-1">Phone</h3>
                        <p className="text-muted-foreground">
                          <a href="tel:+91-9980087792" className="hover:text-secondary transition-colors">
                            +91-9980087792
                          </a>
                          <br />
                          <a href="tel:+91-9989607572" className="hover:text-secondary transition-colors">
                            +91-9989607572
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 group">
                      <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/80 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Mail className="w-6 h-6 text-secondary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-card-foreground mb-1">Email</h3>
                        <p className="text-muted-foreground">
                          <a href="enquiries@ally-spaces.com" className="hover:text-secondary transition-colors">
                            enquiries@ally-spaces.com
                          </a>
                          <br />
                          <a href="mailto:support@ally-spaces.com" className="hover:text-secondary transition-colors">
                            support@ally-spaces.com
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 group">
                      <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/80 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Clock className="w-6 h-6 text-secondary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-card-foreground mb-1">Business Hours</h3>
                        <p className="text-muted-foreground">
                          Monday - Friday: 9:00 AM - 8:00 PM
                          <br />
                          Saturday - Sunday: 9:00 AM - 6:00 PM
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Interactive Map */}
              <Card className="hover-lift border-0 shadow-xl">
                <CardContent className="p-0">
                  <div className="relative h-64 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg overflow-hidden group">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3891.000000!2d77.7155193!3d12.9528439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1xxxxxxx%3A0xyourplaceid!2s1st%20Cross%20Rd%2C%20Green%20Garden%20Layout%2C%20Silver%20Springs%20Layout%2C%20Munnekollal%2C%20Bengaluru%2C%20Karnataka%20560037!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-lg transition-all duration-300 group-hover:brightness-110"
                    ></iframe>

                    {/* Overlay Gradient + Label */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none"></div>
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                      <p className="text-sm font-medium text-gray-800">📍 Bengaluru</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-muted/30 to-muted/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Frequently Asked <span className="text-secondary">Questions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Find quick answers to common questions about our co-working spaces and services.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqData.map((faq, index) => (
              <Card
                key={index}
                className="hover-lift fade-in-up border-0 shadow-lg overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-0">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full p-6 text-left hover:bg-muted/20 transition-colors duration-300 flex items-center justify-between group"
                  >
                    <h3 className="text-lg font-semibold text-card-foreground group-hover:text-secondary transition-colors">
                      {faq.question}
                    </h3>
                    <div
                      className={`w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center transition-transform duration-300 ${openFaq === index ? "rotate-180" : ""}`}
                    >
                      <div className="w-3 h-3 border-r-2 border-b-2 border-secondary rotate-45 transform origin-center"></div>
                    </div>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${openFaq === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
                  >
                    <div className="px-6 pb-6">
                      <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
