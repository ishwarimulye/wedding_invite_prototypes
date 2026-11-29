import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { INITIAL_RSVPS, RsvpEntry } from "@/data/marathiWeddingData";

const DATA_FILE = path.join(process.cwd(), "data", "rsvps.json");

interface StoreState {
  entries: RsvpEntry[];
  akshataCount: number;
}

let memoryStore: StoreState = {
  entries: [...INITIAL_RSVPS],
  akshataCount: 151,
};

async function readStore(): Promise<StoreState> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.entries)) {
      memoryStore = {
        entries: parsed.entries,
        akshataCount:
          typeof parsed.akshataCount === "number" ? parsed.akshataCount : 151,
      };
      return memoryStore;
    }
  } catch {
    try {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.writeFile(DATA_FILE, JSON.stringify(memoryStore, null, 2), "utf8");
    } catch {
      // Read-only serverless fallback
    }
  }
  return memoryStore;
}

async function writeStore(nextState: StoreState) {
  memoryStore = nextState;
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(nextState, null, 2), "utf8");
  } catch {
    // In-memory fallback on read-only hosts
  }
}

export async function GET() {
  const state = await readStore();
  return NextResponse.json(state);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const state = await readStore();

    if (body?.action === "akshata") {
      const updated = { ...state, akshataCount: state.akshataCount + 1 };
      await writeStore(updated);
      return NextResponse.json(updated, { status: 201 });
    }

    const name = String(body?.name ?? "").trim();
    const attending = body?.attending === "no" ? "no" : "yes";
    const guests = Math.max(1, Math.min(12, Number(body?.guests ?? 2) || 2));
    const dietary = String(body?.dietary ?? "Traditional Pure Veg").trim();
    const note = String(body?.note ?? "").trim();

    if (!name) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    const entry: RsvpEntry = {
      id: `m-${Date.now()}`,
      name,
      attending,
      guests: attending === "yes" ? guests : 0,
      dietary: attending === "yes" ? dietary : undefined,
      note:
        note ||
        (attending === "yes"
          ? "Sending heartfelt blessings for Saee & Atharva's Shubhmangal."
          : "Sending warm blessings from afar."),
    };

    const updated: StoreState = {
      ...state,
      entries: [entry, ...state.entries].slice(0, 30),
    };
    await writeStore(updated);

    return NextResponse.json({ entry, ...updated }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to save response." }, { status: 400 });
  }
}
