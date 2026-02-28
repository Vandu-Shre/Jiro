import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Automation from "@/models/Automation";

// GET /api/automations - List all automations
export async function GET() {
  try {
    await connectDB();
    const automations = await Automation.find({}).sort({ updatedAt: -1 });
    return NextResponse.json(automations);
  } catch (error) {
    console.error("Error fetching automations:", error);
    return NextResponse.json(
      { error: "Failed to fetch automations" },
      { status: 500 }
    );
  }
}

// POST /api/automations - Create a new automation
export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();

    const automation = await Automation.create({
      name: body.name || "Untitled Automation",
      description: body.description,
      nodes: body.nodes || [],
      edges: body.edges || [],
    });

    return NextResponse.json(automation, { status: 201 });
  } catch (error) {
    console.error("Error creating automation:", error);
    return NextResponse.json(
      { error: "Failed to create automation" },
      { status: 500 }
    );
  }
}
