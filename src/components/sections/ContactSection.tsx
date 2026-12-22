"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Mail,
  Phone,
  Clock,
  MapPin,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  CONTACT_SERVICE_OPTIONS,
  siteConfig,
} from "@/lib/site-config";
import type { CompanySettings } from "@/lib/cms-store";
import {
  EASE_OUT_EXPO,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

interface ContactSectionProps {
  initialService?: string;
  company?: CompanySettings;
}

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  website: string; // Honeypot field
}

export function ContactSection({
  initialService = "AI Implementation",
  company,
}: ContactSectionProps) {
  const address = company?.address || siteConfig.contact.address;
  const email = company?.email || siteConfig.contact.email;
  const phone = company?.phone || siteConfig.contact.phone;
  const hours = company?.hours || siteConfig.contact.hours;
  const waDigits = (company?.whatsappNumber || siteConfig.contact.whatsappNumber).replace(/\D/g, "");
  const waUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    "Halo tim PT Morris Megha Digital, saya ingin menjadwalkan konsultasi gratis mengenai proyek transformasi digital."
  )}`;
  const validInitial = CONTACT_SERVICE_OPTIONS.includes(
    initialService as (typeof CONTACT_SERVICE_OPTIONS)[number]
  )
    ? initialService
    : "AI Implementation";

  const [form, setForm] = useState<FormState>({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    service: validInitial,
    message: "",
    website: "",
  });

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState<string>("");

  useEffect(() => {
    if (
      initialService &&
      CONTACT_SERVICE_OPTIONS.includes(
        initialService as (typeof CONTACT_SERVICE_OPTIONS)[number]
      )
    ) {
      setForm((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setFeedback(
          data?.error ||
            "Pengiriman gagal. Periksa kembali data yang Anda masukkan dan coba lagi."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data?.message ||
          "Terima kasih. Pesan Anda telah kami terima dan tim PT Morris Megha Digital akan segera menghubungi Anda."
      );
      setForm({
        fullName: "",
        companyName: "",
        email: "",
        phone: "",
        service: form.service,
        message: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setFeedback(
        "Koneksi terputus saat mengirim pesan. Silakan coba kembali atau hubungi kami melalui WhatsApp."
      );
    }
  }

  return (
    <section id="kontak" className="bg-ice-surface py-20 text-slate-900 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Official Contact Information */}
          <div className="lg:col-span-5">
            <Reveal direction="left">
              <div className="consult-card p-8 sm:p-10">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-deep">
                  <span className="h-1.5 w-6 bg-cyan-electric" />
                  Informasi Kontak Resmi
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-navy-corporate sm:text-3xl">
                  Terhubung dengan Tim Kami
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Punya pertanyaan seputar layanan kami atau ingin mendiskusikan
                  kebutuhan khusus perusahaan? Tim kami siap membantu.
                </p>

                <StaggerGroup
                  staggerDelay={0.08}
                  className="mt-8 space-y-5 border-t border-slate-100 pt-7"
                >
                  <StaggerItem direction="left" distance={14}>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ice-surface text-cyan-deep">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Kantor
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-slate-700">
                          {address}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>

                  <StaggerItem direction="left" distance={14}>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ice-surface text-cyan-deep">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Email
                        </p>
                        <a
                          href={`mailto:${email}`}
                          className="mt-0.5 block text-sm font-semibold text-navy-corporate hover:text-cyan-deep"
                        >
                          {email}
                        </a>
                      </div>
                    </div>
                  </StaggerItem>

                  <StaggerItem direction="left" distance={14}>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ice-surface text-cyan-deep">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Telepon / WhatsApp
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-navy-corporate">
                          {phone}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>

                  <StaggerItem direction="left" distance={14}>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ice-surface text-cyan-deep">
                        <Clock className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Jam Operasional
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-slate-700">
                          {hours}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                </StaggerGroup>

                <div className="mt-8">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-navy-corporate px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-deep"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    Hubungi via WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Blueprint Contact Form */}
          <Reveal direction="right" delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="consult-card p-8 sm:p-10"
              noValidate
            >
              <h3 className="font-display text-2xl font-bold text-navy-corporate">
                Formulir Konsultasi
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Lengkapi informasi di bawah ini dan tim kami akan segera
                menghubungi Anda kembali.
              </p>

              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, website: e.target.value }))
                  }
                />
              </div>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    maxLength={120}
                    placeholder="Contoh: Budi Santoso"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/60 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="companyName"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Nama Perusahaan / Instansi
                  </label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    required
                    maxLength={160}
                    placeholder="Contoh: PT Maju Bersama"
                    value={form.companyName}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        companyName: e.target.value,
                      }))
                    }
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/60 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Alamat Email Bisnis
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    placeholder="nama@perusahaan.co.id"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/60 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Nomor Telepon / WhatsApp
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    maxLength={30}
                    placeholder="+62 812 xxxx xxxx"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/60 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="service"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Pilihan Layanan
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((prev) => ({ ...prev, service: val }));
                    }}
                    className="mt-2 h-11 w-full rounded-lg border border-slate-200 bg-ice-surface/60 px-4 text-sm text-slate-900 focus:border-cyan-deep focus:bg-white focus:outline-none"
                  >
                    {CONTACT_SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Ceritakan Kebutuhan Proyek Anda
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    maxLength={2500}
                    placeholder="Jelaskan secara singkat tujuan proyek, ruang lingkup, atau tantangan teknologi perusahaan Anda..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="mt-2 w-full rounded-lg border border-slate-200 bg-ice-surface/60 p-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-deep focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    role="status"
                    className="mt-6 flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <p>{feedback}</p>
                  </motion.div>
                ) : null}

                {status === "error" ? (
                  <motion.div
                    key="contact-error"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    role="alert"
                    className="mt-6 flex items-start gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                    <p>{feedback}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <div className="mt-7">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-cyan-electric px-8 text-sm font-semibold text-navy-deep transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#38e0ff] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === "submitting" ? "Mengirim..." : "Kirim Pesan"}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
