export interface LeadFormData {
  name: string;
  phone: string;
  email: string;
}

export interface LeadFormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

/** Нормализует телефон к цифрам: 7XXXXXXXXXX (11 цифр для РФ). */
function normalizeRuPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("7")) return digits;
  if (digits.length === 10) return "7" + digits;
  if (digits.length === 11 && digits.startsWith("8")) return "7" + digits.slice(1);
  return digits;
}

export function validateLeadForm(data: LeadFormData): LeadFormErrors {
  const errors: LeadFormErrors = {};
  if (!data.name.trim()) errors.name = "Введите имя";
  if (!data.phone.trim()) errors.phone = "Введите телефон";
  else {
    const normalized = normalizeRuPhone(data.phone);
    if (normalized.length !== 11 || !normalized.startsWith("7"))
      errors.phone = "Введите корректный номер: +7 (XXX) XXX-XX-XX";
  }
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Неверный формат email";
  return errors;
}
