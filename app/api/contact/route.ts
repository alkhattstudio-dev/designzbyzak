import { Client } from "@notionhq/client";
import { NextResponse } from "next/server";

// Notion needs the Node runtime (not edge).
export const runtime = "nodejs";

const notion = new Client({ auth: process.env.NOTION_TOKEN });

// The Inbound Enquiries database. The env var holds the DATA SOURCE id (new
// Notion API); we also keep the DATABASE id for older SDKs as a fallback.
const DATA_SOURCE_ID = process.env.NOTION_ENQUIRIES_DB || "422ccddb-ebd8-8175-810a-000b63c4971e";
const DATABASE_ID = "422ccddb-ebd8-81c9-bcfb-fce3fecf0b65";

export async function POST(req: Request) {
  if (!process.env.NOTION_TOKEN) {
    return NextResponse.json({ error: "Server not configured" }, { status: 500 });
  }

  try {
    const d = await req.json();

    // Server-side validation of the required fields.
    if (
      !d.name ||
      !d.email ||
      !d.website ||
      !d.brand ||
      !Array.isArray(d.typeOfWork) ||
      d.typeOfWork.length === 0 ||
      !d.deadline ||
      !d.budget
    ) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Property names must match the Notion database exactly.
    const properties = {
      Name: { title: [{ text: { content: String(d.name) } }] },
      "Your email": { email: String(d.email) },
      "Website or Instagram": { url: String(d.website) },
      "Brand or company": { rich_text: [{ text: { content: String(d.brand) } }] },
      "What's the product or project?": {
        rich_text: d.project ? [{ text: { content: String(d.project) } }] : [],
      },
      "Type of work": {
        multi_select: (d.typeOfWork as string[]).map((name) => ({ name })),
      },
      Deadline: { date: { start: String(d.deadline) } },
      "Budget range": { select: { name: String(d.budget) } },
      "Event location (live calligraphy only)": {
        rich_text: d.eventLocation ? [{ text: { content: String(d.eventLocation) } }] : [],
      },
    };

    // Newer Notion API uses data_source_id; older SDKs use database_id. Try the
    // new shape first, fall back to the old one.
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await notion.pages.create({ parent: { data_source_id: DATA_SOURCE_ID }, properties } as any);
    } catch {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await notion.pages.create({ parent: { database_id: DATABASE_ID }, properties } as any);
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Notion enquiry failed:", e);
    return NextResponse.json({ error: "Could not submit" }, { status: 500 });
  }
}
