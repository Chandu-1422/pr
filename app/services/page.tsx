"use client";

import { useEffect } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  Users,
  Video,
  Lightbulb,
  Globe,
  Zap,
  Wifi,
  Clock,
  ParkingCircle,
  Coffee,
  Shield,
  Headphones,
} from "lucide-react";

// 👇 import your common modal hook
import { useModal } from "@/components/modal/ModalProvider";

export default function ServicesPage() {
  const { openModal } = useModal(); // 👈 popup trigger

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting &&
            entry.target.classList.add("animate-fade-in-up")
        ),
      { threshold: 0.15 }
    );

    document.querySelectorAll(".fade-in-up").forEach((el, i) => {
      (el as HTMLElement).style.animationDelay = `${i * 0.08}s`;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  /* ---------- DATA ---------- */

  const services = [
    {
      icon: Briefcase,
      title: "Private Offices",
      desc: "Secure, enclosed offices designed for focused teams.",
      image: "/privateoffice.png",
    },
    {
      icon: Users,
      title: "Coworking Desks",
      desc: "Open, flexible desks for freelancers and remote teams.",
      image: "/coworking.png",
    },
    {
      icon: Video,
      title: "Meeting Rooms",
      desc: "Smart rooms with conferencing & presentation tech.",
      image: "/meeting.png",
    },
    {
      icon: Lightbulb,
      title: "Event Spaces",
      desc: "Purpose-built spaces for workshops & launches.",
      image: "/eventspace.jpg",
    },
    {
      icon: Globe,
      title: "Virtual Offices",
      desc: "Business address, GST & mail handling solutions.",
      image: "/virtual.jpg",
    },
    {
      icon: Zap,
      title: "Custom Solutions",
      desc: "Tailored workspaces for enterprises & startups.",
      image: "/custom.jpeg",
    },
  ];

  const amenities = [
    { icon: Wifi, label: "High-Speed Internet" },
    { icon: Clock, label: "24/7 Access" },
    { icon: Coffee, label: "Cafe & Pantry" },
    { icon: ParkingCircle, label: "Parking" },
    { icon: Shield, label: "Security & CCTV" },
    { icon: Headphones, label: "Reception Support" },
  ];

  const steps = [
    { step: "01", title: "Discover", desc: "Browse curated spaces across top cities." },
    { step: "02", title: "Compare", desc: "Evaluate locations, pricing & amenities." },
    { step: "03", title: "Visit", desc: "Schedule guided tours with our experts." },
    { step: "04", title: "Move In", desc: "Finalize & start working immediately." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* HERO */}
      <section className="relative pt-28 pb-24 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        >
          <source src="/grady.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Workspace <span className="text-yellow-400">Solutions</span>
          </h1>
          <p className="text-xl text-white/90 leading-relaxed">
            Everything you need to work better, scale faster, and grow smarter.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((s, i) => (
              <div
                key={i}
                className="fade-in-up relative group h-[380px] rounded-3xl overflow-hidden shadow-xl"
              >
                <img
                  src={s.image}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                <div className="relative z-10 p-8 h-full flex flex-col justify-end">
                  <div className="w-12 h-12 mb-4 rounded-xl bg-secondary/20 flex items-center justify-center">
                    <s.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    {s.title}
                  </h3>
                  <p className="text-white/80 text-sm">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AMENITIES */}
<section className="py-24 bg-muted/40">
  <div className="container mx-auto px-6 text-center">
    <h2 className="text-6xl font-bold mb-12 fade-in-up">
      Premium <span className="text-secondary">Amenities</span>
    </h2>

    <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
      {amenities.map((a, i) => (
        <div
          key={i}
          className="fade-in-up flex items-center gap-3 px-6 py-4 rounded-full 
                     bg-white/70 backdrop-blur shadow-md 
                     hover:shadow-lg transition"
        >
          <a.icon className="w-5 h-5 text-secondary" />
          <span className="text-sm font-medium">{a.label}</span>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* HOW IT WORKS */}
      <section className="relative py-28 overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{
            backgroundImage: "url('/ally pattern.png')",
            opacity: 0.1, 
          }}
        />

        {/* Content */}
        <div className="relative container mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-20 fade-in-up">
            How It <span className="text-secondary">Works</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-6xl mx-auto">
            {steps.map((s, i) => (
              <div key={i} className="fade-in-up text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                  <span className="font-bold text-secondary">{s.step}</span>
                </div>

                <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA – ONLY TALK TO EXPERT */}
      <section className="py-28 relative overflow-hidden bg-background">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] 
            -translate-x-1/2 -translate-y-1/2 
            bg-muted/40 blur-3xl rounded-full opacity-60" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Find your perfect <span className="text-secondary">workspace</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-10">
              Flexible offices, transparent pricing, and expert guidance —
              everything you need to work better.
            </p>

            <Button
              size="lg"
              onClick={openModal}
              className="px-12 py-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
            >
              Talk to Expert
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
