"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Clock, Send, ChevronDown } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import WhatsAppButton, { WhatsAppIcon } from "@/components/common/WhatsAppButton";
import Reveal from "@/components/common/Reveal";

const ENQUIRY_CATEGORIES = [
  "Product Enquiry",
  "Repair & Service",
  "Custom PC Build",
  "CCTV Installation",
  "General Question",
];

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .max(15, "Please enter a valid phone number")
    .regex(/^[+\d][\d\s-]*$/, "Please enter a valid phone number"),
  category: z.enum(ENQUIRY_CATEGORIES, { required_error: "Please choose a category" }),
  message: z.string().min(10, "Tell us a little more (at least 10 characters)"),
});

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), mode: "onBlur" });

  const onSubmit = (data) => {
    const text = [
      "Hello Elegant Computers, I have an enquiry.",
      "",
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Category: ${data.category}`,
      "",
      `Message: ${data.message}`,
    ].join("\n");
    window.open(`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSubmitted(true);
  };

  const inputClass = (error) =>
    `w-full rounded-xl border bg-white px-4 py-3.5 text-sm font-medium text-ink placeholder:text-slate-400 outline-none transition-colors ${
      error ? "border-red-400 focus:border-red-500" : "border-ink/12 focus:border-volt"
    }`;

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <Reveal className="lg:col-span-2">
        <div className="flex h-full flex-col gap-4" data-testid="contact-info-cards">
          {[
            {
              icon: Phone,
              title: "Call / WhatsApp",
              lines: [BUSINESS.phoneDisplay, "Fastest way to reach us"],
            },
            {
              icon: MapPin,
              title: "Visit the shop",
              lines: [BUSINESS.addressLine],
            },
            {
              icon: Clock,
              title: "Shop hours",
              lines: BUSINESS.hours.map((h) => `${h.days}: ${h.time}`),
            },
          ].map((card) => (
            <div key={card.title} className="rounded-2xl border border-ink/8 bg-white p-6 shadow-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-volt/10 text-volt">
                <card.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-ink">{card.title}</h3>
              {card.lines.map((line) => (
                <p key={line} className="mt-1.5 text-sm text-slate-600">
                  {line}
                </p>
              ))}
            </div>
          ))}
          <WhatsAppButton size="md" label="Chat on WhatsApp" testId="contact-info-whatsapp" className="w-full" />
          <p className="font-mono text-[10px] uppercase tracking-wider2 text-slate-400">
            Phone number is a placeholder — to be confirmed by the business
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-3">
        <div className="rounded-3xl border border-ink/8 bg-white p-7 shadow-sm sm:p-10">
          <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">Send an enquiry</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Fill this in and we'll open WhatsApp with your message ready to send. Nothing is stored on any server.
          </p>

          {submitted && (
            <div
              role="status"
              data-testid="contact-form-success"
              className="mt-6 rounded-xl border border-[#1FBF66]/30 bg-[#1FBF66]/10 px-5 py-4 text-sm font-semibold text-ink"
            >
              WhatsApp opened with your message. If it didn't, tap the WhatsApp button — or call us directly.
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" data-testid="contact-form" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-xs font-bold uppercase tracking-wider2 text-slate-500">
                  Name
                </label>
                <input id="contact-name" type="text" placeholder="Your full name" autoComplete="name" data-testid="contact-form-name" className={inputClass(errors.name)} {...register("name")} />
                {errors.name && <p className="mt-1.5 text-xs font-semibold text-red-500" role="alert">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="contact-phone" className="mb-2 block text-xs font-bold uppercase tracking-wider2 text-slate-500">
                  Phone Number
                </label>
                <input id="contact-phone" type="tel" placeholder="+91 …" autoComplete="tel" data-testid="contact-form-phone" className={inputClass(errors.phone)} {...register("phone")} />
                {errors.phone && <p className="mt-1.5 text-xs font-semibold text-red-500" role="alert">{errors.phone.message}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="contact-category" className="mb-2 block text-xs font-bold uppercase tracking-wider2 text-slate-500">
                Enquiry Category
              </label>
              <div className="relative">
                <select id="contact-category" data-testid="contact-form-category" defaultValue="" className={`${inputClass(errors.category)} appearance-none pr-11`} {...register("category")}>
                  <option value="" disabled>
                    Choose a category…
                  </option>
                  {ENQUIRY_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
              {errors.category && <p className="mt-1.5 text-xs font-semibold text-red-500" role="alert">{errors.category.message}</p>}
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-xs font-bold uppercase tracking-wider2 text-slate-500">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                placeholder="Tell us what you need — a product, a repair, a build, a CCTV quote…"
                data-testid="contact-form-message"
                className={`${inputClass(errors.message)} resize-none`}
                {...register("message")}
              />
              {errors.message && <p className="mt-1.5 text-xs font-semibold text-red-500" role="alert">{errors.message.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              data-testid="contact-form-submit-button"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-accent-gradient px-8 py-4 text-sm font-bold text-obsidian shadow-glow transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"
            >
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              Send via WhatsApp
            </button>
          </form>
        </div>
      </Reveal>
    </div>
  );
}
