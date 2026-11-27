import { NextResponse } from "next/server";
import { contactMessageSchema } from "@/lib/validations/schemas";
import { getLocalStore } from "@/lib/services/content";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactMessageSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data tidak valid." },
        { status: 400 }
      );
    }

    const store = getLocalStore();
    store.auditLogs.unshift({
      id: `log-${Date.now()}`,
      actor_id: null,
      actor_name: parsed.data.name,
      action: "CONTACT_MESSAGE",
      entity_type: "contact",
      entity_id: null,
      details: `Pesan masuk (${parsed.data.email}): ${parsed.data.subject}`,
      created_at: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
