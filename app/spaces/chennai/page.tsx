"use client";

import Image from "next/image";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { useModal } from "@/components/modal/ModalProvider";

export default function ChennaiSpacesPage() {
  const { openModal } = useModal();

  const spaces = [
  { name: "Awfis", location: "Guindy", no_of_branches: "8", image: "/chn/awfis.png" },
  { name: "WeWork", location: "Perungudi", no_of_branches: "5", image: "/chn/wework.png" },
  { name: "IndiQube", location: "OMR", no_of_branches: "6", image: "/chn/indiqube.png" },
  { name: "iSprout", location: "Guindy", no_of_branches: "4", image: "/chn/isprout.png" },
  { name: "Regus", location: "Teynampet", no_of_branches: "6", image: "/chn/regus.png" },
  { name: "Smartworks", location: "OMR", no_of_branches: "7", image: "/chn/smartworks.png" },
  { name: "Workafella", location: "Nungambakkam", no_of_branches: "5", image: "/chn/workafella.png" },
  { name: "Doxa Business Centre", location: "Nungambakkam", no_of_branches: "2", image: "/chn/doxa.png" },
  { name: "The Executive Centre", location: "Guindy", no_of_branches: "2", image: "/chn/executivecentre.png" },
  { name: "Urban Vault", location: "OMR", no_of_branches: "3", image: "/chn/urban.png" },
  { name: "Cowrks", location: "OMR", no_of_branches: "4", image: "/chn/cowrks.png" },
  { name: "Hubstairs", location: "Velachery", no_of_branches: "2", image: "/chn/hubstairs.png" },
  { name: "BHIVE", location: "OMR", no_of_branches: "3", image: "/chn/bhive.png" },
  { name: "Connekt Coworking", location: "T Nagar", no_of_branches: "2", image: "/chn/connekt.png" },
  { name: "Trend Works", location: "OMR", no_of_branches: "6", image: "/chn/trend.png" },
  { name: "Senate Space", location: "Anna Nagar", no_of_branches: "3", image: "/chn/senate.png" },
  { name: "Atrium Coworks", location: "Teynampet", no_of_branches: "1", image: "/chn/atrium.png" },
  { name: "Spacelance", location: "Velachery", no_of_branches: "1", image: "/chn/lance.png" },
  { name: "WorkEZ", location: "OMR", no_of_branches: "4", image: "/chn/workez.png" },
  { name: "Helix Coworking", location: "Velachery", no_of_branches: "1", image: "/chn/helix.png" },
  { name: "The Hive Workspace", location: "Guindy", no_of_branches: "2", image: "/chn/hive.png" },
  { name: "WorkVilla", location: "Tambaram", no_of_branches: "1", image: "/chn/workvilla.png" },
  { name: "Karya Space", location: "OMR", no_of_branches: "1", image: "/chn/karya.png" },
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
            Chennai <span className="text-yellow-400">Spaces</span>
          </h1>
          <p className="text-xl text-white/90">
            Explore coworking spaces across all major areas of Chennai.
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
