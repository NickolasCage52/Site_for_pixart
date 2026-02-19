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

export function validateLeadForm(data: LeadFormData): LeadFormErrors {
  const errors: LeadFormErrors = {};
  if (!data.name.trim()) errors.name = "Введите имя";
  if (!data.phone.trim()) errors.phone = "Введите телефон";
  else if (!/^[\d\s\-+()]{7,}$/.test(data.phone)) errors.phone = "Неверный формат телефона";
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Неверный формат email";
  return errors;
}
