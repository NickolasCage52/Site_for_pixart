import { NextRequest, NextResponse } from "next/server";

export interface LeadBody {
  name: string;
  phone: string;
  email?: string;
  consentPersonalData: boolean;
  consentMarketing?: boolean;
  source?: string;
  productId?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as LeadBody;
    const { name, phone, email, consentPersonalData } = body;

    if (!name?.trim() || !phone?.trim()) {
      return NextResponse.json(
        { error: "Имя и телефон обязательны" },
        { status: 400 }
      );
    }
    if (!consentPersonalData) {
      return NextResponse.json(
        { error: "Необходимо согласие на обработку персональных данных" },
        { status: 400 }
      );
    }

    // Mock: log server-side (no external storage)
    console.log("[Lead]", {
      name: name.trim(),
      phone: phone.trim(),
      email: email?.trim() || null,
      consentMarketing: body.consentMarketing ?? false,
      source: body.source ?? "site",
      productId: body.productId ?? null,
      at: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Ошибка обработки заявки" },
      { status: 500 }
    );
  }
}
