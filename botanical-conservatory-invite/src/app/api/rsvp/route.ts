import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { INITIAL_RSVPS, RsvpEntry } from "@/data/conservatoryData";

const DATA_FILE = path.join(process.cwd(), "data", "rsvps.json");

let memoryEntries: RsvpEntry[] = [...INITIAL_RSVPS];

async function readEntries(): Promise<RsvpEntry[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      memoryEntries = parsed;
      return parsed;
    }
    if (parsed && Array.isArray(parsed.entries)) {
      memoryEntries = parsed.entries;
      return parsed.entries;
    }
  } catch {
    try {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.writeFile(
        DATA_FILE,
        JSON.stringify(memoryEntries, null, 2),
        "utf8"
      );
    } catch {
      // Read-only serverless fallback
    }
  }
  return memoryEntries;
}

export async function GET() {
  const entries = await readEntries();
  return NextResponse.json({ entries });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const attending = body?.attending === "no" ? "no" : "yes";
    const guests = Math.max(1, Math.min(12, Number(body?.guests ?? 2) || 2));
    const ferrySlot = String(body?.ferrySlot ?? "Fri 4:00 PM Jetty").trim();
    const dietary = String(body?.dietary ?? "Pure Vegetarian").trim();
    const blessing = String(body?.blessing ?? "").trim();

    if (!name) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    const entry: RsvpEntry = {
      id: `b-${Date.now()}`,
      name,
      attending,
      guests: attending === "yes" ? guests : 0,
      ferrySlot: attending === "yes" ? ferrySlot : undefined,
      dietary: attending === "yes" ? dietary : undefined,
      blessing:
        blessing ||
        (attending === "yes"
          ? "Thrilled to celebrate Saanj & Devansh in Alibaug."
          : "Sending warmest wishes across the miles."),
    };

    const current = await readEntries();
    const updated = [entry, ...current].slice(0, 30);
    memoryEntries = updated;

    try {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.writeFile(DATA_FILE, JSON.stringify(updated, null, 2), "utf8");
    } catch {
      // In-memory fallback on read-only hosts
    }

    return NextResponse.json({ entry, entries: updated }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to record RSVP." },
      { status: 400 }
    );
  }
}
