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
      className="
        fixed inset-0 z-[999]
        flex items-center justify-center
        px-3 sm:px-6
        bg-black/60 backdrop-blur-md
        transition-opacity animate-fade-in
      "
      onClick={closeModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          relative w-full
          max-w-sm sm:max-w-md md:max-w-lg
          max-h-[85vh] sm:max-h-[90vh]
          overflow-y-auto
          rounded-2xl sm:rounded-3xl
          bg-white/90 backdrop-blur-xl
          shadow-2xl border border-white/30
          animate-scale-in
        "
      >
        {/* Close Button */}
        <button
          onClick={closeModal}
          className="
            absolute top-3 right-3 sm:top-4 sm:right-4 z-10
            rounded-full p-1.5 sm:p-2
            hover:bg-black/10
            transition
          "
          aria-label="Close modal"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Form */}
        <div className="p-4 sm:p-6 md:p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
