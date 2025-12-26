"use client";

import Image from "next/image";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { useModal } from "@/components/modal/ModalProvider";

export default function HyderabadSpacesPage() {
  const { openModal } = useModal();

  const spaces = [
  { name: "Awfis", location: "Hitech City", no_of_branches: "10", image: "/hyd/awfis.png" },
  { name: "WeWork", location: "Madhapur", no_of_branches: "6", image: "/hyd/wework.png" },
  { name: "iKeva", location: "Madhapur", no_of_branches: "3", image: "/hyd/ikeva.png" },
  { name: "Regus", location: "Gachibowli", no_of_branches: "5", image: "/hyd/regus.png" },
  { name: "CoKarma", location: "Hitech City", no_of_branches: "2", image: "/hyd/cokarma.png" },
  { name: "Dwaraka", location: "Hitech City", no_of_branches: "4", image: "/hyd/dwaraka.png" },
  { name: "Work Wild", location: "Kondapur", no_of_branches: "2", image: "/hyd/work wild.png" },
  { name: "Smartworks", location: "Raidurg", no_of_branches: "7", image: "/hyd/smartworks.png" },
  { name: "IndiQube", location: "Gachibowli", no_of_branches: "5", image: "/hyd/indiqube.png" },
  { name: "iSprout", location: "Hitech City", no_of_branches: "8", image: "/hyd/isprout.png" },
  { name: "MyBranch", location: "Banjara Hills", no_of_branches: "3", image: "/hyd/mybranch.png" },
  { name: "Workafella", location: "Hitech City", no_of_branches: "3", image: "/hyd/workafella.png" },
  { name: "NestVault", location: "Jubilee Hills", no_of_branches: "3", image: "/hyd/nestvault.png" },
  { name: "Space2Work", location: "Hitech City", no_of_branches: "2", image: "/hyd/space2work.png" },
  { name: "Unispace", location: "Madhapur", no_of_branches: "6", image: "/hyd/unispace.png" },
  { name: "Rent A Desk", location: "Kondapur", no_of_branches: "1", image: "/hyd/rentadesk.png" },
  { name: "The Hive", location: "Gachibowli", no_of_branches: "2", image: "/hyd/thevalley.png" },
  { name: "Workden", location: "Hitech City", no_of_branches: "2", image: "/hyd/hive.png" },
  { name: "Symbyont coworks", location: "Madhapur", no_of_branches: "2", image: "/hyd/symbyont.png" },
  { name: "Wellwork", location: "Ameerpet", no_of_branches: "2", image: "/hyd/wellwork.png" },
  { name: "TechHub Spaces", location: "Hitech City", no_of_branches: "3", image: "/hyd/thub.png" },
  { name: "Segment Spaces", location: "Ameerpet", no_of_branches: "2", image: "/hyd/seg.png" },
  { name: "Urban Vault", location: "Madhapur", no_of_branches: "2", image: "/hyd/urban.png" },
  { name: "The CorpWork", location: "Kondapur", no_of_branches: "2", image: "/hyd/corp.png" },
  { name: "GroWork", location: "Gachibowli", no_of_branches: "2", image: "/hyd/gro.png" },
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
            Hyderabad <span className="text-yellow-400">Spaces</span>
          </h1>
          <p className="text-xl text-white/90">
            Explore coworking spaces across all major areas of Hyderabad.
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

                {/* CONNECT NOW → POPUP FORM */}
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
