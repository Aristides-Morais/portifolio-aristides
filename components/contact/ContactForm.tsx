"use client";

import { useState } from "react";
import { Send, MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const body = `Nome: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(
      subject || `Contacto de ${name}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSent(true);
  }

  function handleWhatsAppSend() {
    const text = [
      `Olá Aristides! Sou ${name || "um visitante do portfólio"}.`,
      subject ? `Assunto: ${subject}` : "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${site.contact.whatsapp.replace(
      /\D/g,
      ""
    )}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full h-11 px-4 rounded-lg bg-[#171717] border border-border text-white placeholder:text-[#8E8E8E] focus:border-[#0C7A3F] focus:ring-1 focus:ring-[#0C7A3F] focus:outline-none transition-colors text-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
            Nome
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="O teu nome"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="teu.email@exemplo.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-white mb-2">
          Serviço ou Assunto
        </label>
        <input
          id="subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Site, Sistema, Planilha Excel, Suporte TI ou Vaga..."
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
          Mensagem
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Explica brevemente o que precisas..."
          className={`${inputClass} h-auto py-3 resize-y`}
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-[#DC143C] hover:bg-[#B81032] text-white text-sm font-bold shadow-lg shadow-[#DC143C]/20 transition-all cursor-pointer"
        >
          <Send size={16} />
          Enviar por Email
        </button>

        <button
          type="button"
          onClick={handleWhatsAppSend}
          className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg border border-[#0C7A3F] bg-[#0C7A3F]/15 hover:bg-[#0C7A3F] text-white text-sm font-semibold transition-all cursor-pointer"
        >
          <MessageCircle size={16} />
          Enviar por WhatsApp
        </button>
      </div>

      {sent && (
        <p className="text-sm text-[#0C7A3F] font-medium">
          ✓ O teu programa de email foi aberto com a mensagem pronta.
        </p>
      )}
    </form>
  );
}
