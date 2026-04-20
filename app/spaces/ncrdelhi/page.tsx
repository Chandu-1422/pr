"use client";

import Image from "next/image";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { useModal } from "@/components/modal/ModalProvider";

export default function NCRSpacesPage() {
  const { openModal } = useModal();

  const spaces = [
    { name: "Awfis", location: "Connaught Place", no_of_branches: "12", image: "/ncr/awfis.png" },
    { name: "WeWork", location: "DLF Cyber City", no_of_branches: "8", image: "/ncr/wework.png" },
    { name: "91springboard", location: "Okhla", no_of_branches: "5", image: "/ncr/91springboard.png" },
    { name: "Innov8", location: "Connaught Place", no_of_branches: "6", image: "/ncr/innov8.png" },
    { name: "Smartworks", location: "Noida", no_of_branches: "9", image: "/ncr/smartworks.png" },
    { name: "IndiQube", location: "Gurgaon", no_of_branches: "6", image: "/ncr/indiqube.png" },
    { name: "Cowrks", location: "Gurgaon", no_of_branches: "4", image: "/ncr/cowrks.png" },
    { name: "AltF Coworking", location: "Saket", no_of_branches: "3", image: "/ncr/altf.png" },
    { name: "BHIVE", location: "Noida", no_of_branches: "4", image: "/ncr/bhive.png" },
    { name: "Ofis Square", location: "Netaji Subhash Place", no_of_branches: "2", image: "/ncr/ofis.png" },
    { name: "DevX", location: "Gurgaon", no_of_branches: "3", image: "/ncr/devx.png" },
    { name: "Hub and Oak", location: "Udyog Vihar", no_of_branches: "2", image: "/ncr/hubandoak.png" },
    { name: "The Office Pass", location: "South Delhi", no_of_branches: "2", image: "/ncr/theofficepass.png" },
    { name: "Nukleus", location: "Noida", no_of_branches: "6", image: "/ncr/nukleus.png" },
    { name: "Spacetime", location: "Gurgaon", no_of_branches: "1", image: "/ncr/spacetime.png" },
    { name: "Regus", location: "Connaught Place", no_of_branches: "15", image: "/ncr/regus.png" },
    { name: "Vatika Business Centre", location: "Gurgaon", no_of_branches: "7", image: "/ncr/vatika.png" },
    { name: "Spring House", location: "Okhla", no_of_branches: "4", image: "/ncr/springhouse.png" },
    { name: "CoWrks Aerocity", location: "Aerocity", no_of_branches: "3", image: "/ncr/cowrks-aerocity.png" },
    { name: "Collab Cowork", location: "Noida", no_of_branches: "2", image: "/ncr/collab.png" },
    { name: "Fume Co", location: "Gurgaon", no_of_branches: "2", image: "/ncr/fumeco.png" }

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
            NCR <span className="text-yellow-400">Delhi Spaces</span>
          </h1>
          <p className="text-xl text-white/90">
            Discover premium coworking spaces across Delhi, Noida & Gurgaon.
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
                  className="w-full h-full object-cover group-hover:scale-100 transition-transform duration-700"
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
