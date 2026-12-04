import { NextResponse } from "next/server";
import { INITIAL_BLESSINGS, RsvpBlessing } from "@/data/royalWeddingData";

let blessingsStore: RsvpBlessing[] = [...INITIAL_BLESSINGS];

export async function GET() {
  return NextResponse.json({ entries: blessingsStore });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawName = typeof body?.name === "string" ? body.name.trim() : "";

    if (!rawName) {
      return NextResponse.json(
        { error: "Kindly share your name to record your RSVP." },
        { status: 400 }
      );
    }

    const allowedSides: RsvpBlessing["side"][] = [
      "Bride · Singhania",
      "Groom · Rathore",
      "Dear Friends",
    ];
    const side: RsvpBlessing["side"] = allowedSides.includes(body?.side)
      ? body.side
      : "Dear Friends";

    const attending: "yes" | "no" = body?.attending === "no" ? "no" : "yes";
    const guests =
      attending === "yes"
        ? Math.min(8, Math.max(1, Number(body?.guests) || 1))
        : 0;
    const ceremonies = Array.isArray(body?.ceremonies)
      ? body.ceremonies.filter((c: unknown) => typeof c === "string").slice(0, 6)
      : [];
    const message =
      typeof body?.message === "string" ? body.message.trim().slice(0, 500) : "";

    const entry: RsvpBlessing = {
      id: `b-${Date.now()}`,
      name: rawName.slice(0, 100),
      side,
      attending,
      guests,
      ceremonies,
      message,
      createdAt: new Date().toISOString(),
    };

    blessingsStore = [entry, ...blessingsStore].slice(0, 30);
    return NextResponse.json({ entry, entries: blessingsStore }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to read your invitation response." },
      { status: 400 }
    );
  }
}
