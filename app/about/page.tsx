"use client"

import { useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Target, Award, Globe } from "lucide-react"
import { Linkedin, Instagram, Github } from "lucide-react"

export default function AboutPage() {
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

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* About Section with Background Video */}
      <section className="relative pt-24 pb-16 flex items-center justify-center overflow-hidden">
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

        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 text-balance">
              About <span className="text-yellow-400">Ally Spaces</span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed text-pretty">
              We're revolutionizing the way people work by creating inspiring spaces that foster collaboration,
              innovation, and growth.
            </p>
          </div>
        </div>
      </section>


      {/* Who We Are */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="fade-in-up">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-balance">
                Who <span className="text-secondary">We Are</span>
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  We help people, teams and organizations find best places to excel in their business processes. 
                  A research study presented in Harvard Business Review finds that employees who work in co-working spaces perform 10-15% higher than employees in regular private offices.

                </p>
                <p>
                  Our mission is to create spaces where professionals, entrepreneurs, and teams can thrive. We combine
                  cutting-edge design with thoughtful amenities to provide an unparalleled work experience.
                </p>
                <p>
                  But can any co-working office create this magic for you and your team? Quite possibly not :) 
                  As one of the leading coworking space aggregator platforms we work to ensure that when you are looking for co-working options we help identify and close the ones that best meet your requirements.

                </p>
              </div>
            </div>
            <div className="fade-in-up">
              <img
                src="/ally.png"
                alt="Team collaboration"
                className="w-full h-auto rounded-2xl shadow-2xl hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
<section className="py-20 bg-gradient-to-br from-muted/30 to-muted/10">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16 fade-in-up">
      <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
        What <span className="text-secondary">We Do</span>
      </h2>
      <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
        We provide comprehensive workspace solutions designed to meet the diverse needs of modern professionals.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

      {[
        {
          image: "about/community.jpeg",
          icon: Users,
          title: "Community Building",
          description:
            "We foster connections through networking events, workshops, and collaborative spaces that bring people together.",
          features: [
            "Monthly networking events",
            "Professional workshops",
            "Mentorship programs",
            "Industry meetups",
          ],
        },
        {
          image: "about/sol.png",
          icon: Target,
          title: "Flexible Solutions",
          description:
            "From hot desks to private offices, we offer flexible workspace solutions that scale with your needs.",
          features: ["Hot desk memberships", "Dedicated desks", "Private offices", "Meeting rooms"],
        },
        {
          image: "about/premium.png",
          icon: Award,
          title: "Premium Experience",
          description:
            "Every detail is crafted to provide a premium experience that enhances productivity and well-being.",
          features: ["Premium amenities", "Concierge services", "Wellness programs", "Tech support"],
        },
        {
          image: "about/global.jpg",
          icon: Globe,
          title: "Global Network",
          description:
            "Access our worldwide network of locations, giving you flexibility to work wherever your business takes you.",
          features: ["35+ locations", "Seamless booking", "Consistent experience", "Local partnerships"],
        },
      ].map((service, index) => (
        <div
          key={index}
          className="relative rounded-3xl overflow-hidden shadow-xl group fade-in-up hover:scale-[1.02] transition-all duration-500"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-all duration-700"
            style={{ backgroundImage: `url(${service.image})` }}
          ></div>

          {/* Black Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>

          {/* Content */}
          <div className="relative p-8 flex flex-col justify-end h-[350px]">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-semibold text-white">{service.title}</h3>
            </div>

            <p className="text-white/90 mb-4 text-lg">{service.description}</p>

            <ul className="space-y-2">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-center text-white/80 text-sm">
                  <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}

    </div>
  </div>
</section>



      {/* Our Story Section */}
<section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5 relative overflow-hidden">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      
      {/* Left — Story Text */}
      <div className="fade-in-up space-y-8">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Our <span className="text-secondary">Story</span>
        </h2>

        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            Ally Spaces was founded in 2019. We've helped countless startups, entrepreneurs, 
            and enterprises find their ideal office space that matches their business goals.
          </p>
          <p>
            We noticed the traditional office setup wasn’t working anymore — remote work was rising, 
            startups needed flexibility, and professionals craved community. Ally Spaces bridges 
            that gap by offering flexible, inspiring spaces designed for productivity and connection.
          </p>
          <p>
            Today, we’ve grown to 35+ locations across India, hosting 50,000+ members — but our mission
            remains the same: build spaces where innovation thrives, communities flourish, and dreams take shape.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 pt-4">
          <div>
            <div className="text-3xl font-bold text-secondary">35+</div>
            <div className="text-sm text-muted-foreground">Locations</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-secondary">50K+</div>
            <div className="text-sm text-muted-foreground">Members</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-secondary">6</div>
            <div className="text-sm text-muted-foreground">Years</div>
          </div>
        </div>
      </div>

      {/* Right — True Infinite Scrolling Carousel */}
      <div className="fade-in-up h-full flex flex-col gap-10 items-center justify-center">

        {/* Row 1 — Left Scroll */}
        <div className="overflow-hidden w-full rounded-2xl relative">
          <div className="flex gap-6 scroll-track-left">
            {[
              "/cowork1.jpg",
              "/cowork2.jpeg",
              "/cowork3.png",
              "/cowork4.jpg",
            ].concat([
              "/cowork1.jpg",
              "/cowork2.jpeg",
              "/cowork3.png",
              "/cowork4.jpg",
            ]).map((src, index) => (
              <div
                key={`row1-${index}`}
                className="flex-shrink-0 w-72 h-56 sm:w-80 sm:h-64 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-500"
              >
                <img
                  src={src}
                  alt={`Office ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 — Right Scroll */}
        <div className="overflow-hidden w-full rounded-2xl relative">
          <div className="flex gap-6 scroll-track-right">
            {[
              "/workspace1.jpg",
              "/workspace2.jpg",
              "/workspace3.png",
              "/workspace4.png",
            ].concat([
              "/workspace1.jpg",
              "/workspace2.jpg",
              "/workspace3.png",
              "/workspace4.png",
            ]).map((src, index) => (
              <div
                key={`row2-${index}`}
                className="flex-shrink-0 w-72 h-56 sm:w-80 sm:h-64 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-500"
              >
                <img
                  src={src}
                  alt={`Workspace ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
</section>



<section className="py-20 bg-gradient-to-br from-secondary/5 to-primary/5">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    {/* Heading */}
    <div className="text-center mb-16 fade-in-up">
      <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
        Our <span className="text-secondary">Leadership</span>
      </h2>
      <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
        Visionary leaders driving innovation and transformation in the modern workspace industry.
      </p>
    </div>

    {/* Founders Section */}
    <div className="flex flex-col items-center gap-10 max-w-3xl mx-auto">
      {[
        {
          name: "Lakshmi Sravanthi Pakalapati",
          title: "Founder & CEO",
          bio: "Lakshmisravanthi, a Management post-graduate from Symbiosis and a Harvard alumna, hails from the renowned Pavani Group in construction. With extensive experience in Real Estate, Marketing, Sales, and HR, she brings a global perspective and sharp business insight. Driven by passion and determination, she left a successful corporate career to pioneer a venture in rental office spaces—turning vision into a bold movement for the new economy.",
          image: "/Sravanthi Mam.jpg",
          social: [
            { icon: <Linkedin className="w-4 h-4" />, url: "https://www.linkedin.com/in/lakshmi-sravanthi-pakalapati-7a950136?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
            { icon: <Instagram className="w-4 h-4" />, url: "#" },
          ],
        },
        {
          name: "Shantam",
          title: "COO",
          bio: "Shantam leads the Business Strategy and Operations team with over 15 years of experience across IT, Manufacturing, Automotive, and eCommerce. An IIM Ahmedabad alumnus with a PhD in Business Policy and Strategy, he specializes in building sustainable business strategies. A passionate educator and researcher, he teaches strategy at IIM and publishes in leading journals. Outside work, he enjoys lawn tennis, music, and engaging conversations on almost any topic.",
          image: "/Santham COO.png",
          social: [
            { icon: <Linkedin className="w-4 h-4" />, url: "#" },
            { icon: <Instagram className="w-4 h-4" />, url: "#" },
          ],
        },
        {
          name: "Pratap B",
          title: "Business Head",
          bio: "Prathap heads Business and Growth, driving the company’s expansion, enterprise relationships, and strategic partnerships. With a Master’s in MCA and over a decade of experience across IT, textile, and real estate, he brings a strong cross-industry perspective to building scalable businesses. Coming from an entrepreneurial textile background, he combines market intelligence with execution excellence and a client-first mindset. Deeply involved in shaping expansion strategy and partnerships across developers, operators, and enterprises, Prathap believes that sustainable success is built on trust, strong fundamentals, and creating value for all stakeholders.",
          image: "/pratap.png",
          social: [
            { icon: <Linkedin className="w-4 h-4" />, url: "https://www.linkedin.com/in/prathap-b-b2350151?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" },
            { icon: <Instagram className="w-4 h-4" />, url: "#" },
          ],
        },
      ].map((founder, index) => (
        <div
          key={index}
          className="fade-in-up group w-full"
          style={{ animationDelay: `${index * 0.15}s` }}
        >
          <Card className="flex flex-col md:flex-row items-center md:items-start gap-8 border-0 bg-card/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 rounded-2xl overflow-hidden">
            
            {/* Image - Portrait */}
            <div className="w-full md:w-1/3 flex justify-center items-center p-6">
              <div className="w-48 h-64 md:w-56 md:h-72 rounded-xl overflow-hidden shadow-lg border border-secondary/30">
                <img
                  src={founder.image || "/placeholder.svg"}
                  alt={founder.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>


            {/* Text content */}
            <CardContent className="flex-1 p-6 text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2 group-hover:text-secondary transition-colors">
                {founder.name}
              </h3>
              <p className="text-secondary font-semibold mb-4 text-xs md:text-sm uppercase tracking-wide">
                {founder.title}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6 text-sm md:text-base">
                {founder.bio}
              </p>

              {/* Social Icons */}
              <div className="flex justify-center md:justify-start gap-3 pt-4 border-t border-border">
                {founder.social.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.url}
                    className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-secondary/10 hover:bg-secondary/20 flex items-center justify-center text-secondary hover:text-secondary transition-all duration-300 group-hover:scale-110"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>

    {/* Quote Section */}
    <div className="mt-20 max-w-3xl mx-auto text-center fade-in-up">
      <div className="bg-gradient-to-r from-secondary/10 to-primary/10 rounded-2xl p-10 border border-secondary/20">
        <p className="text-xl md:text-2xl font-semibold text-foreground mb-4 italic text-balance">
          "We believe that the right workspace can unlock human potential. Our mission is to create environments
          where innovation thrives and communities flourish."
        </p>
        <p className="text-muted-foreground">— The WorkSpace Founding Team</p>
      </div>
    </div>
  </div>
</section>
      <Footer/>
    </div>
  )
}
