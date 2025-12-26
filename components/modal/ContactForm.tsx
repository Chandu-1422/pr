"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useModal } from "./ModalProvider";

export default function ContactForm() {
  const { closeModal } = useModal();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    officeType: "",
    seats: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    const res = await fetch(
      "https://script.google.com/macros/s/AKfycby50MfzEXcBVQcAdiYAX7PC4Of-stoz3xBbV-sT86E5hBXUYDIbMws7o0uPvuI5N63G3A/exec",
      {
        method: "POST",
        body: JSON.stringify(formData), // ✅ send raw JSON
      }
    );

    const text = await res.text(); // ✅ Apps Script sometimes returns text
    const result = JSON.parse(text);

    if (!result.success) {
      throw new Error("Backend error");
    }

    closeModal();
    alert("Form submitted successfully!");

  } catch (err: any) {
    console.error(err);
    setError("Submission failed. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold">Let’s Connect</h2>
        <p className="text-muted-foreground mt-2">
          Tell us your workspace needs — we’ll handle the rest.
        </p>
      </div>

      <input
        name="name"
        placeholder="Full Name"
        required
        value={formData.name}
        onChange={handleChange}
        className="w-full p-4 rounded-xl border bg-white/80 focus:ring-2 focus:ring-secondary"
      />

      <input
        name="email"
        type="email"
        placeholder="Email Address"
        required
        value={formData.email}
        onChange={handleChange}
        className="w-full p-4 rounded-xl border bg-white/80 focus:ring-2 focus:ring-secondary"
      />

      <input
        name="phone"
        placeholder="Phone Number"
        required
        value={formData.phone}
        onChange={handleChange}
        className="w-full p-4 rounded-xl border bg-white/80 focus:ring-2 focus:ring-secondary"
      />

      <select
        name="officeType"
        required
        value={formData.officeType}
        onChange={handleChange}
        className="w-full p-4 rounded-xl border bg-white/80 focus:ring-2 focus:ring-secondary"
      >
        <option value="">Select Office Type</option>
        <option value="Coworking Spaces">Coworking Spaces</option>
        <option value="Private Cabins">Private Cabins</option>
        <option value="Warm Shell Office Spaces">Warm Shell Office Spaces</option>
        <option value="Virtual Offices">Virtual Offices</option>
        <option value="Meeting Rooms">Meeting Rooms</option>
        <option value="Day Passes">Day Passes</option>
      </select>

      <select
        name="seats"
        required
        value={formData.seats}
        onChange={handleChange}
        className="w-full p-4 rounded-xl border bg-white/80 focus:ring-2 focus:ring-secondary"
      >
        <option value="">No. of Seats</option>
        <option value="1-5">1–5</option>
        <option value="5-10">5–10</option>
        <option value="10-25">10–25</option>
        <option value="25-50">25–50</option>
        <option value="50-100">50–100</option>
        <option value="100+">100+</option>
      </select>

      <textarea
        name="message"
        placeholder="Describe your requirement"
        rows={4}
        value={formData.message}
        onChange={handleChange}
        className="w-full p-4 rounded-xl border bg-white/80 focus:ring-2 focus:ring-secondary"
      />

      {error && (
        <p className="text-sm text-red-500 text-center">{error}</p>
      )}

      <Button
        type="submit"
        disabled={loading}
        className="w-full py-5 text-lg rounded-xl bg-primary hover:bg-secondary transition"
      >
        {loading ? "Submitting..." : "Submit Request"}
      </Button>
    </form>
  );
}
