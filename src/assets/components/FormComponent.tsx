"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import emailjs from "emailjs-com";
import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .length(10, "Phone number must be exactly 10 digits")
    .regex(/^\d+$/, "Numeric characters only"),
  service: z.string().min(1, "Service selection is required"),
  message: z.string().min(1, "Message is required"),
});

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const onSubmit = (data: any) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    console.log("Transmission initialized with data:", data);

    emailjs
      .send(
        "service_c0y4r0f",
        "template_so6z8mp",
        {
          to_name: "Admin",
          from_name: data.name,
          email: data.email,
          phone: data.phone,
          service: data.service,
          message: data.message,
        },
        "wmFyjJQo0RbXyAU5j"
      )
      .then(
        (response) => {
          console.log("Success:", response.status, response.text);
          setIsSent(true);
          reset();
          setIsSubmitting(false);
          setTimeout(() => setIsSent(false), 5000);
        },
        (error) => {
          console.error("Transmission Failed:", error);
          alert(`Error: ${error.text || "Failed to send inquiry"}`);
          setIsSubmitting(false);
        }
      );
  };

  if (Object.keys(errors).length > 0) {
    console.log("Validation Errors:", errors);
  }

  return (
    <div className="relative w-full max-w-[1000px] mx-auto">
      {/* Success Notification */}
      {isSent && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-8 right-8 z-[100] bg-white text-black px-6 py-4 flex items-center gap-4 shadow-2xl border-l-4 border-emerald-500"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <div>
            <p className="font-league font-bold uppercase tracking-widest text-sm">Transmission Successful</p>
            <p className="text-[10px] font-mono opacity-60">LOG.INQUIRY_RECEIVED</p>
          </div>
        </motion.div>
      )}

      <form 
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 bg-neutral-950/50 border border-white/5 p-8 md:p-16 backdrop-blur-sm relative overflow-hidden"
      >
        {/* Technical Corner Marking */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/20" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/20" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/20" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/20" />

        {/* Name Input */}
        <div className="space-y-2">
          <label className="block font-mono text-[10px] text-white/40 uppercase tracking-[0.2em]">Full Name</label>
          <input
            {...register("name")}
            placeholder="John Doe"
            className={clsx(
              "w-full bg-transparent border-b border-white/10 py-3 text-white focus:border-white transition-colors outline-none font-barlow text-lg",
              errors.name && "border-red-500/50"
            )}
          />
          {errors.name && <p className="text-[10px] font-mono text-red-500 uppercase">{errors.name.message as string}</p>}
        </div>

        {/* Email Input */}
        <div className="space-y-2">
          <label className="block font-mono text-[10px] text-white/40 uppercase tracking-[0.2em]">Signal Address</label>
          <input
            {...register("email")}
            placeholder="john@example.com"
            className={clsx(
              "w-full bg-transparent border-b border-white/10 py-3 text-white focus:border-white transition-colors outline-none font-barlow text-lg",
              errors.email && "border-red-500/50"
            )}
          />
          {errors.email && <p className="text-[10px] font-mono text-red-500 uppercase">{errors.email.message as string}</p>}
        </div>

        {/* Phone Input */}
        <div className="space-y-2">
          <label className="block font-mono text-[10px] text-white/40 uppercase tracking-[0.2em]">Comm Channel</label>
          <input
            {...register("phone")}
            placeholder="10 Digit Number"
            className={clsx(
              "w-full bg-transparent border-b border-white/10 py-3 text-white focus:border-white transition-colors outline-none font-barlow text-lg",
              errors.phone && "border-red-500/50"
            )}
          />
          {errors.phone && <p className="text-[10px] font-mono text-red-500 uppercase">{errors.phone.message as string}</p>}
        </div>

        {/* Service Select */}
        <div className="space-y-2">
          <label className="block font-mono text-[10px] text-white/40 uppercase tracking-[0.2em]">Request Subsystem</label>
          <div className="relative">
            <select
              {...register("service")}
              className={clsx(
                "w-full bg-transparent border-b border-white/10 py-3 text-white focus:border-white transition-colors outline-none font-barlow text-lg appearance-none cursor-pointer",
                errors.service && "border-red-500/50"
              )}
            >
              <option value="" className="bg-neutral-900">Select Service</option>
              <option value="Logo design" className="bg-neutral-900">Logo Design</option>
              <option value="Website Development" className="bg-neutral-900">Website Development</option>
              <option value="Digital / Influencer Marketing" className="bg-neutral-900">Digital Marketing</option>
              <option value="Video editing" className="bg-neutral-900">Video Editing</option>
              <option value="Advertisement shoot" className="bg-neutral-900">AD Shoot</option>
              <option value="Social media management" className="bg-neutral-900">SMM</option>
              <option value="Meta / Google ads" className="bg-neutral-900">ADS Management</option>
            </select>
            <div className="absolute right-0 bottom-4 pointer-events-none opacity-40">
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor"><path d="M1 1L5 5L9 1" /></svg>
            </div>
          </div>
          {errors.service && <p className="text-[10px] font-mono text-red-500 uppercase">{errors.service.message as string}</p>}
        </div>

        {/* Message Input */}
        <div className="md:col-span-2 space-y-2">
          <label className="block font-mono text-[10px] text-white/40 uppercase tracking-[0.2em]">Project Debrief</label>
          <textarea
            {...register("message")}
            placeholder="Tell us about your objectives..."
            rows={4}
            className={clsx(
              "w-full bg-neutral-900/30 border border-white/10 p-4 text-white focus:border-white transition-colors outline-none font-barlow text-lg resize-none",
              errors.message && "border-red-500/50"
            )}
          />
          {errors.message && <p className="text-[10px] font-mono text-red-500 uppercase">{errors.message.message as string}</p>}
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 flex justify-center pt-8">
          <button
            type="submit"
            disabled={isSubmitting}
            className="group relative px-12 py-4 bg-white text-black font-league font-bold text-lg uppercase tracking-[0.2em] overflow-hidden hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">{isSubmitting ? "Transmitting..." : "Initialize Launch"}</span>
            <div className="absolute inset-0 bg-neutral-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>

      </form>
    </div>
  );
}
