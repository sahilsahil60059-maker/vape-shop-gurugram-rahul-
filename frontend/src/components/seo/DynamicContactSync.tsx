"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const API_URL =
  "https://analog-mediumvioletred-starling-21.hostingersite.com/api/public/sites/vape-shop-gurgon-rahul";

function extractDigits(value: string): string {
  return value.replace(/\D/g, "");
}

function formatDisplayPhone(raw: string): string {
  const digits = extractDigits(raw);
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return raw;
}

export function DynamicContactSync() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;

    async function syncFromApi() {
      try {
        const res = await fetch(API_URL, { cache: "no-store" });
        if (!res.ok || cancelled) return;
        const data = await res.json();

        const rawPhone: string | undefined =
          data?.phone || data?.phoneNumber || data?.mobile || data?.site?.phone;
        const rawWhatsapp: string | undefined =
          data?.whatsapp ||
          data?.whatsappNumber ||
          data?.site?.whatsapp ||
          rawPhone;

        if (rawPhone) {
          const formatted = formatDisplayPhone(String(rawPhone));
          document.querySelectorAll("[data-phone]").forEach((el) => {
            el.textContent = formatted;
          });
        }

        if (rawWhatsapp) {
          const waDigits = extractDigits(String(rawWhatsapp));
          const finalWa = waDigits.length === 10 ? `91${waDigits}` : waDigits;
          if (finalWa) {
            document.querySelectorAll<HTMLAnchorElement>("[data-whatsapp-link]").forEach((el) => {
              const text = el.getAttribute("data-whatsapp-text") || "Hi, I want to order";
              el.href = `https://wa.me/${finalWa}?text=${encodeURIComponent(text)}`;
            });
          }
        }
      } catch {
        // Fallback to static href / phone rendered in HTML
      }
    }

    syncFromApi();
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
