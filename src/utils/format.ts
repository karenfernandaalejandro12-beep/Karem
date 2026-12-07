import { AvailabilityStatus } from '../types/store';

export function formatPEN(amount: number): string {
  return `S/ ${amount.toFixed(2)}`;
}

export function normalizeWhatsAppDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string | null {
  const clean = normalizeWhatsAppDigits(phoneDigits);
  if (clean.length < 9) return null;
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}

export function getAvailabilityMeta(status: AvailabilityStatus): {
  label: string;
  textClass: string;
  canBuy: boolean;
} {
  switch (status) {
    case 'disponible':
      return {
        label: 'Disponible',
        textClass: 'text-[#062134]',
        canBuy: true,
      };
    case 'pocas_unidades':
      return {
        label: 'Pocas unidades',
        textClass: 'text-[#1E98A0]',
        canBuy: true,
      };
    case 'agotado':
      return {
        label: 'Agotado temporalmente',
        textClass: 'text-[#6B7C8D]',
        canBuy: false,
      };
  }
}

export function calcDiscountPercent(price: number, compareAt?: number): number | null {
  if (!compareAt || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}
