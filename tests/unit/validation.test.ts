import { describe, it, expect } from "vitest";
import { validateLeadForm } from "@/lib/validation";

describe("validateLeadForm", () => {
  it("returns no errors for valid data", () => {
    const errors = validateLeadForm({
      name: "Иван",
      phone: "+7 999 123-45-67",
      email: "ivan@example.com",
    });
    expect(errors).toEqual({});
  });

  it("returns name error when name is empty", () => {
    const errors = validateLeadForm({ name: "", phone: "+79991234567", email: "" });
    expect(errors.name).toBe("Введите имя");
  });

  it("returns name error when name is whitespace", () => {
    const errors = validateLeadForm({ name: "   ", phone: "+79991234567", email: "" });
    expect(errors.name).toBe("Введите имя");
  });

  it("returns phone error when phone is empty", () => {
    const errors = validateLeadForm({ name: "Иван", phone: "", email: "" });
    expect(errors.phone).toBe("Введите телефон");
  });

  it("returns phone format error for too short phone", () => {
    const errors = validateLeadForm({ name: "Иван", phone: "123", email: "" });
    expect(errors.phone).toBe("Неверный формат телефона");
  });

  it("returns phone format error for letters in phone", () => {
    const errors = validateLeadForm({ name: "Иван", phone: "abc1234567", email: "" });
    expect(errors.phone).toBe("Неверный формат телефона");
  });

  it("accepts various valid phone formats", () => {
    const phones = [
      "+7 (999) 123-45-67",
      "89991234567",
      "+7-999-123-45-67",
      "8 999 123 45 67",
    ];
    for (const phone of phones) {
      const errors = validateLeadForm({ name: "Иван", phone, email: "" });
      expect(errors.phone).toBeUndefined();
    }
  });

  it("returns email error for invalid email", () => {
    const errors = validateLeadForm({ name: "Иван", phone: "+79991234567", email: "not-an-email" });
    expect(errors.email).toBe("Неверный формат email");
  });

  it("returns email error for email without domain", () => {
    const errors = validateLeadForm({ name: "Иван", phone: "+79991234567", email: "user@" });
    expect(errors.email).toBe("Неверный формат email");
  });

  it("does not return email error when email is empty (optional field)", () => {
    const errors = validateLeadForm({ name: "Иван", phone: "+79991234567", email: "" });
    expect(errors.email).toBeUndefined();
  });

  it("returns multiple errors at once", () => {
    const errors = validateLeadForm({ name: "", phone: "", email: "bad" });
    expect(errors.name).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.email).toBeDefined();
  });
});
