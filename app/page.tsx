"use client"

import { useEffect, useRef, useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card"
import { ArrowDown, Users, Wifi, Coffee, Shield, Clock, MapPin, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [typedText, setTypedText] = useState("")
  const [currentCityIndex, setCurrentCityIndex] = useState(0)
  const fullText = "Work. Connect. Grow."

  useEffect(() => {
  let index = 0
  let timer: NodeJS.Timeout

    const words = ["Work.", "Connect.", "Grow."]
    const fullSentence = "Work. Connect. Grow."
    let step = 0

    const typeWord = (word: string, onComplete: () => void) => {
      index = 0
      timer = setInterval(() => {
        if (index <= word.length) {
          setTypedText(word.slice(0, index))
          index++
        } else {
          clearInterval(timer)
          setTimeout(onComplete, 700)
        }
      }, 120)
    }

    const startTyping = () => {
      if (step < words.length) {
        typeWord(words[step], () => {
          step++
          startTyping()
        })
      } else {
        // final retype full sentence
        typeWord(fullSentence, () => {})
      }
    }

    startTyping()

    return () => clearInterval(timer)
  }, [])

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

    const elements = document.querySelectorAll<HTMLElement>(".fade-in-up")
    elements.forEach((el, index) => {
      el.style.animationDelay = `${index * 0.1}s`
      observer.observe(el)
    })


    return () => observer.disconnect()
  }, [])

  const cities = [
    { city: "Bangalore", 
      image: "/mys.jpg", 
    },
    {
      city: "Hyderabad",
      image: "/char.jpg",
    },
    {
      city: "Chennai",
      image: "/chen.jpg",
    },
    { city: "NCR Delhi", 
      image: "/red.jpg", 
    },
    {
      city: "Pune",
      image: "/wada.png",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentCityIndex((prev) => (prev + 1) % cities.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const partners = [
    { name: "CoKarma", logo: "/cokarma.png" },
    { name: "awfis", logo: "awfis.png" },
    { name: "regus", logo: "regus.png" },
    { name: "91S", logo: "/91S.jpg" },
    { name: "innov8", logo: "/innov8.png" },
    { name: "isprout", logo: "/isprout.jpg" },
    { name: "Elite", logo: "/elite.jpg" },
    { name: "alt", logo: "/alt.png" },
    { name: "efc", logo: "/efc.png" },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Enhanced Hero Section with Subtle Video Background */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundColor: "#0A2342",
          backgroundImage:
            "linear-gradient(135deg, #0A2342 0%, #1a365d 25%, #2d4a6b 50%, #0A2342 100%)",
        }}
      >
        {/* Background Video */}
        <div className="absolute inset-0 overflow-hidden">
          <video
            src="/workspace video.mp4" // 👈 replace with your video file in /public
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center scale-105 brightness-[0.45] blur-[2px]"
          />
        </div>

        {/* Subtle Glass Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent backdrop-blur-[1px]"></div>

        {/* Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="max-w-4xl mx-auto space-y-8 fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-balance text-white min-h-[1.2em]">
              {typedText}
              <span className="animate-pulse text-white">|</span>
            </h1>

            <p
              className="text-xl md:text-2xl leading-relaxed text-pretty max-w-2xl mx-auto text-white/95 fade-in-up"
              style={{ animationDelay: "2s" }}
            >
              Experience the future of work in our premium coworking spaces designed
              for innovation, collaboration, and success.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-in-up"
              style={{ animationDelay: "2.5s" }}
            >

              <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const target = document.getElementById("tour-section");
                target?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className="font-semibold px-8 py-4 text-lg rounded-xl
                        hover:scale-105 transition-all duration-300
                        bg-primary/80 backdrop-blur-sm border-white/50
                        text-white hover:bg-primary/90 hover:text-white
                        hover:border-white/70"
            >
              Take a Tour
            </Button>

            </div>
          </div>
        </div>
      </section>

    
      {/* Enhanced Features Grid with microinteractions */}
      <section id="tour-section" className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* LEFT CONTENT */}
            <div className="fade-in-up space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                    Welcome To<span className="text-yellow-400"> Ally Spaces</span>
                  </h2>

              <p className="text-lg text-muted-foreground max-w-lg text-pretty">
                Discover modern, fully-equipped coworking spaces designed for teams,
                founders, and creators. Work smarter with flexible plans, premium
                amenities, and inspiring environments—only at Ally Spaces.
              </p>

              <Button
              size="lg"
              className="mt-4"
              onClick={() => {
                const target = document.getElementById("workspaces-section")
                target?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
              }}
            >
              Explore Workspaces
            </Button>

            </div>

            {/* RIGHT — IMAGE SLIDER */}
            <div className="relative w-full h-80 md:h-96 rounded-3xl overflow-hidden shadow-2xl">

              {[
                "/cowork1.jpg",
                "/cowork2.jpeg",
                "/cowork3.png",
              ].map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt="Ally Space"
                  className={`
                    absolute inset-0 w-full h-full object-cover
                    transition-opacity duration-[1200ms] ease-in-out
                    ${index === 0 ? "animate-fade-img-1" : ""}
                    ${index === 1 ? "animate-fade-img-2" : ""}
                    ${index === 2 ? "animate-fade-img-3" : ""}
                  `}
                />
              ))}
            </div>

          </div>
        </div>
      </section>


      {/* Minimal Explore Workspaces & Clean City Carousel */}
      <section id="workspaces-section" className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          {/* Heading */}
          <div className="text-center mb-14 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Explore <span className="text-primary">Workspaces</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Discover beautiful workspaces in the finest locations.
            </p>
          </div>

          {/* Carousel */}
          <div className="relative max-w-6xl mx-auto">

            {/* Cards */}
            <div className="flex items-center justify-center gap-6">
              {cities.map((location, index) => {
                const isActive = index === currentCityIndex

                return (
                  <div
                    key={index}
                    onClick={() => setCurrentCityIndex(index)}
                    className={`
                      cursor-pointer transition-all duration-500
                      rounded-2xl overflow-hidden bg-card shadow-sm border border-border/40
                      ${isActive ? "scale-100 opacity-100" : "scale-90 opacity-50 hidden sm:block"}
                    `}
                    style={{ width: "280px" }}
                  >
                    <div className="relative">
                      <img
                        src={location.image}
                        alt={location.city}
                        className="w-full h-56 object-cover"
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black/30" />

                      {/* City Name */}
                      <div className="absolute bottom-4 left-4">
                        <h3 className="text-white text-xl font-semibold">
                          {location.city}
                        </h3>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* MOBILE ONLY CONTROLS */}
            <div className="flex justify-between mt-8 sm:hidden">
              <button
                onClick={() =>
                  setCurrentCityIndex(
                    (prev) => (prev - 1 + cities.length) % cities.length
                  )
                }
                className="rounded-full border border-border p-3 bg-background shadow-sm"
              >
                <ChevronLeft className="w-5 h-5 text-primary" />
              </button>

              <button
                onClick={() =>
                  setCurrentCityIndex((prev) => (prev + 1) % cities.length)
                }
                className="rounded-full border border-border p-3 bg-background shadow-sm"
              >
                <ChevronRight className="w-5 h-5 text-primary" />
              </button>
            </div>
          </div>
        </div>
      </section>




    <section className="py-20 bg-background overflow-hidden">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16 fade-in-up">
      <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
        Our <span className="text-primary">Working Partners</span>
      </h2>
      <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
        Where your professional network becomes your professional family.
      </p>
    </div>

    {/* Continuous scrolling partner logos */}
    <div className="relative overflow-hidden">
      <div className="flex animate-infinite-scroll space-x-12 items-center whitespace-nowrap">
        {[...partners, ...partners, ...partners].map((partner, index) => (
          <div
            key={index}
            className="flex-shrink-0 transition-transform duration-300 hover:scale-110"
          >
            <img
              src={partner.logo || "/placeholder.svg"}
              alt={partner.name}
              className="h-30 w-auto opacity-100 hover:opacity-100 transition-opacity duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

      {/* Enhanced CTA Section with Subtle Video Background */}
      <section className="py-20 relative overflow-hidden flex items-center justify-center">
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

        {/* Dark gradient overlay for better readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(10, 35, 66, 0.9) 0%, rgba(26, 54, 93, 0.85) 25%, rgba(45, 74, 107, 0.8) 50%, rgba(10, 35, 66, 0.9) 100%)",
          }}
        ></div>

        {/* Floating glowing gradient circles */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full blur-3xl animate-float-reverse"></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-8 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white text-balance">
              Ready to Transform Your <span className="text-secondary">Work Experience?</span>
            </h2>
            <p className="text-xl text-white/90 leading-relaxed text-pretty">
              Join our community of innovators, entrepreneurs, and professionals. Book your space today and experience
              the future of work.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/services">
              <Button
                size="lg"
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-primary
                          hover:from-yellow-500 hover:to-yellow-600
                          font-semibold px-8 py-4 text-lg rounded-xl
                          hover:scale-105 transition-all duration-300
                          shadow-lg hover:shadow-xl"
              >
                Get Started Today
              </Button>
            </Link>
            </div>
          </div>
        </div>
      </section>


      <Footer />
    </div>
  )
}
