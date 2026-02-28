import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Automation from "@/models/Automation";

type RouteParams = { params: Promise<{ id: string }> };

// GET /api/automations/:id - Get a single automation
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    await connectDB();
    const { id } = await params;
    const automation = await Automation.findById(id);

    if (!automation) {
      return NextResponse.json(
        { error: "Automation not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(automation);
  } catch (error) {
    console.error("Error fetching automation:", error);
    return NextResponse.json(
      { error: "Failed to fetch automation" },
      { status: 500 }
    );
  }
}

// PUT /api/automations/:id - Update an automation
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    await connectDB();
    const { id } = await params;
    const body = await request.json();

    const automation = await Automation.findByIdAndUpdate(
      id,
      {
        name: body.name,
        description: body.description,
        nodes: body.nodes,
        edges: body.edges,
      },
      { new: true, runValidators: true }
    );

    if (!automation) {
      return NextResponse.json(
        { error: "Automation not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(automation);
  } catch (error) {
    console.error("Error updating automation:", error);
    return NextResponse.json(
      { error: "Failed to update automation" },
      { status: 500 }
    );
  }
}

// DELETE /api/automations/:id - Delete an automation
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    await connectDB();
    const { id } = await params;
    const automation = await Automation.findByIdAndDelete(id);

    if (!automation) {
      return NextResponse.json(
        { error: "Automation not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Automation deleted successfully" });
  } catch (error) {
    console.error("Error deleting automation:", error);
    return NextResponse.json(
      { error: "Failed to delete automation" },
      { status: 500 }
    );
  }
}
