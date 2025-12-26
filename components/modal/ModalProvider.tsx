"use client";

import { createContext, useContext, useState } from "react";
import PopupModal from "./PopupModal";

type ModalData = {
  city?: string;
  space?: string;
};

type ModalContextType = {
  openModal: (data?: ModalData) => void;
  closeModal: () => void;
  modalData: ModalData;
};

const ModalContext = createContext<ModalContextType | null>(null);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [modalData, setModalData] = useState<ModalData>({});

  const openModal = (data?: ModalData) => {
    setModalData(data ?? {});
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setModalData({});
  };

  return (
    <ModalContext.Provider value={{ openModal, closeModal, modalData }}>
      {children}
      {isOpen && <PopupModal />}
    </ModalContext.Provider>
  );
}

export const useModal = () => {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModal must be used inside ModalProvider");
  }
  return ctx;
};
