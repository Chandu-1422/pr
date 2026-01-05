"use client";

import { X } from "lucide-react";
import ContactForm from "./ContactForm";
import { useModal } from "./ModalProvider";
import { useEffect } from "react";

export default function PopupModal() {
  const { closeModal } = useModal();

  // 🔒 Lock background scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[999]
      flex items-center justify-center
      bg-black/60 backdrop-blur-md
      px-4 sm:px-6
      animate-fade-in"
      onClick={closeModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          relative w-full
          max-w-lg sm:max-w-xl
          rounded-3xl
          bg-white/90 backdrop-blur-xl
          shadow-2xl border border-white/30
          animate-scale-in
          max-h-[90vh] overflow-y-auto
        "
      >
        {/* Close Button */}
        <button
          onClick={closeModal}
          className="
            absolute top-4 right-4 z-10
            rounded-full p-2
            hover:bg-black/10 transition
          "
        >
          <X className="w-5 h-5" />
        </button>

        {/* Form Container */}
        <div className="p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
