"use client";

import Image from "next/image";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { useModal } from "@/components/modal/ModalProvider";

export default function PuneSpacesPage() {
  const { openModal } = useModal();

  const spaces = [
  { name: "Awfis", location: "Baner / Viman Nagar", no_of_branches: "10", image: "/pune/awfis.png" },
  { name: "WeWork", location: "Futura / Koregaon Park", no_of_branches: "10", image: "/pune/wework.png" },
  { name: "91Springboard", location: "Yerawada / Baner", no_of_branches: "10", image: "/pune/91spring.png" },
  { name: "Regus", location: "Baner / WTC / Kalyani Nagar", no_of_branches: "10", image: "/pune/regus.png" },
  { name: "IndiQube", location: "Vascon Almonte / Baner", no_of_branches: "10", image: "/pune/indiqube.png" },
  { name: "Smartworks", location: "Nyati Unitree / Baner", no_of_branches: "10", image: "/pune/smartworks.png" },
  { name: "Cowrks", location: "Baner / OMR Pune", no_of_branches: "10", image: "/pune/cowrks.png" },
  { name: "DevX", location: "Shivaji Nagar", no_of_branches: "10", image: "/pune/devx.png" },
  { name: "Cowerkz Coworking Space", location: "Aundh", no_of_branches: "5–10", image: "/pune/cowerkz.png" },
  { name: "315 Work Avenue", location: "Kalyani Nagar", no_of_branches: "5–10", image: "/pune/315work.png" },
  { name: "Red Bricks", location: "Pune (Multiple)", no_of_branches: "5–10", image: "/pune/redbricks.png" },
  { name: "iSprout", location: "Balewadi", no_of_branches: "2", image: "/pune/isprout.png" },
  { name: "Starthub Cowork", location: "Baner", no_of_branches: "3", image: "/pune/start.png" },
  { name: "Bootstart", location: "Aundh", no_of_branches: "5–10", image: "/pune/bootstart.png" },
  { name: "EFC Limited", location: "Baner / Hinjawadi", no_of_branches: "5–10", image: "/pune/efc.png" },
  { name: "CCW Coworking", location: "Balewadi", no_of_branches: "5–10", image: "/pune/ccw.png" },
  { name: "The Hive Pune", location: "Pune (Multiple)", no_of_branches: "5–10", image: "/pune/hive.png" },
  { name: "Trios", location: "Hinjawadi", no_of_branches: "1–4", image: "/pune/trios.png" },
  { name: "CoWork Studio", location: "Viman Nagar", no_of_branches: "1–4", image: "/pune/coworkstudio.png" },
  { name: "TBL Space", location: "Nanded City", no_of_branches: "1–4", image: "/pune/tblspace.png" },
  { name: "Workflo Icon Tower", location: "Baner", no_of_branches: "1–4", image: "/pune/workflo.png" },
  { name: "The Kode Coworking", location: "Baner", no_of_branches: "1–4", image: "/pune/thekode.png" },
  { name: "Urban Nomads", location: "Koregaon Park", no_of_branches: "1–4", image: "/pune/urbannomads.png" },
  { name: "11Cowork", location: "Pimple Saudagar / Baner", no_of_branches: "1–4", image: "/pune/11cowork.png" },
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
            Pune <span className="text-yellow-400">Spaces</span>
          </h1>
          <p className="text-xl text-white/90">
            Explore coworking spaces across all major business hubs of Pune.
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
