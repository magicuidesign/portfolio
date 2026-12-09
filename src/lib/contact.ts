import type { ContactDetails } from "@/types/portfolio";

export function emailHref(email: string): string {
  return `mailto:${email}`;
}

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(number: string): string {
  return `https://wa.me/${number.replace(/\D/g, "")}`;
}

/** Formats an E.164 Pakistani number for display, e.g. +92 326 6044442. */
export function formatPhone(phone: string): string {
  const match = phone.match(/^\+(92)(\d{3})(\d{7})$/);
  return match ? `+${match[1]} ${match[2]} ${match[3]}` : phone;
}

export interface ContactChannel {
  id: "email" | "phone" | "whatsapp";
  label: string;
  value: string;
  href: string;
  external: boolean;
}

export function getContactChannels(contact: ContactDetails): ContactChannel[] {
  return [
    {
      id: "email",
      label: "Email",
      value: contact.email,
      href: emailHref(contact.email),
      external: false,
    },
    {
      id: "phone",
      label: "Phone",
      value: formatPhone(contact.phone),
      href: phoneHref(contact.phone),
      external: false,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: "Message on WhatsApp",
      href: whatsappHref(contact.whatsapp),
      external: true,
    },
  ];
}
