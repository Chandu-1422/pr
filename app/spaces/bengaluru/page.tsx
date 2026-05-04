"use client";

import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { useModal } from "@/components/modal/ModalProvider";

export default function BangaloreSpacesPage() {
  const { openModal } = useModal();

  const spaces = [
  { name: "Awfis", location: "MG Road", no_of_branches: "50", image: "/blr/awfis.png" },
  { name: "WeWork", location: "Residency Road", no_of_branches: "40", image: "/blr/wework.png" },
  { name: "IndiQube", location: "Koramangala", no_of_branches: "30", image: "/blr/indiqube.png" },
  { name: "GoodWorks", location: "Whitefield", no_of_branches: "10", image: "/blr/goodworks.png" },
  { name: "Bhive", location: "HSR Layout", no_of_branches: "10", image: "/blr/bhive.png" },
  { name: "91Springboard", location: "Koramangala", no_of_branches: "10", image: "/blr/91spring.png" },
  { name: "iSprout", location: "ORR / GR Tech Park", no_of_branches: "10", image: "/blr/isprout.png" },
  { name: "Gopalan Coworks", location: "Bellandur", no_of_branches: "10", image: "/blr/gopalan.png" },
  { name: "315 Work Avenue", location: "HSR Layout", no_of_branches: "10", image: "/blr/315work.png" },
  { name: "Incubex", location: "HSR Layout", no_of_branches: "5–10", image: "/blr/incubex.png" },
  { name: "Cowrks", location: "Ecoworld", no_of_branches: "5–10", image: "/blr/cowrks.png" },
  { name: "Attic Space", location: "Indiranagar", no_of_branches: "5–10", image: "/blr/attic.png" },
  { name: "Clayworks", location: "Koramangala", no_of_branches: "5–10", image: "/blr/clayworks.png" },
  { name: "Golden Square", location: "Vittal Mallya Road", no_of_branches: "5–10", image: "/blr/goldensquare.png" },
  { name: "Hustle Hub", location: "HSR Layout", no_of_branches: "5–10", image: "/blr/hustlehub.png" },
  { name: "Evoma", location: "EPIP Zone (Whitefield)", no_of_branches: "5–10", image: "/blr/evoma.png" },
  { name: "2gethr Coworking", location: "Rajajinagar", no_of_branches: "5–10", image: "/blr/2gethr.png" },
  { name: "Innov8", location: "Koramangala", no_of_branches: "5–10", image: "/blr/innov8.png" },
  { name: "Hoda Workspace", location: "Indiranagar", no_of_branches: "1–4", image: "/blr/hoda.png" },
  { name: "Aurbis Business Park", location: "Bellandur", no_of_branches: "1–4", image: "/blr/aurbis.png" },
  { name: "Anthill IQ Workspace", location: "Whitefield", no_of_branches: "1–4", image: "/blr/anthill.png" },
  { name: "GoodWorks Cowork", location: "Whitefield", no_of_branches: "1–4", image: "/blr/goodworks.png" },
  { name: "CRE Space / CRE Spacez", location: "JP Nagar", no_of_branches: "1–4", image: "/blr/cre.png" },
  { name: "Bizz Hub", location: "Rajajinagar", no_of_branches: "1–4", image: "/blr/bizzhub.png" },
  { name: "Hubstairs", location: "JP Nagar", no_of_branches: "1–4", image: "/blr/hubstairs.png" },
];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* HERO SECTION */}
      <section className="relative pt-24 pb-20 flex items-center justify-center overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-70 blur-[2px]"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/grady.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Bangalore <span className="text-yellow-400">Spaces</span>
          </h1>
          <p className="text-xl text-white/90">
            Explore coworking spaces across all major areas of Bangalore.
          </p>
        </div>
      </section>

      {/* CARDS GRID */}
      <section className="py-20 px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {spaces.map((space, index) => (
            <div
              key={index}
              className="group bg-white/70 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden"
            >
              <div className="h-56 w-full overflow-hidden">
                <Image
                  src={space.image}
                  alt={space.name}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              <div className="p-6 space-y-2">
                <h3 className="text-lg font-semibold group-hover:text-yellow-500 transition-all duration-300">
                  {space.name}
                </h3>
                <p className="text-sm text-gray-600">{space.location}</p>
                <p className="text-sm text-primary font-bold">
                  {space.no_of_branches}+ Locations
                </p>

                {/* 🔥 CONNECT NOW → OPEN POPUP FORM */}
                <Button
                  onClick={openModal}
                  className="mt-4 w-full py-5 text-base font-semibold rounded-xl bg-primary hover:bg-yellow-400 hover:text-black transition-all duration-300"
                >
                  Connect Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
