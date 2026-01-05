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
        px-3
        bg-black/60 backdrop-blur-md
        animate-fade-in
      "
      onClick={closeModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          relative w-full
          max-w-[360px] sm:max-w-[420px]
          rounded-2xl
          bg-white/95 backdrop-blur-xl
          shadow-2xl border border-white/30
          animate-scale-in
        "
      >
        {/* Close Button */}
        <button
          onClick={closeModal}
          className="
            absolute top-3 right-3
            rounded-full p-2
            hover:bg-black/10 transition
          "
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Form */}
        <div className="p-4 sm:p-5">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
