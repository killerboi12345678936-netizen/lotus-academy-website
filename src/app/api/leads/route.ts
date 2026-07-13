import { db } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, grade, phone } = body;

    if (!name || !grade || !phone) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Validate grade is 1-10
    const gradeNum = parseInt(grade, 10);
    if (isNaN(gradeNum) || gradeNum < 1 || gradeNum > 10) {
      return NextResponse.json(
        { error: "Grade must be between 1 and 10" },
        { status: 400 }
      );
    }

    // Validate phone (allow digits, spaces, dashes, + prefix)
    const cleanedPhone = phone.replace(/[\s\-()]/g, "");
    if (!/^\+?\d{7,15}$/.test(cleanedPhone)) {
      return NextResponse.json(
        { error: "Invalid phone number" },
        { status: 400 }
      );
    }

    const lead = await db.lead.create({
      data: {
        name: name.trim(),
        grade: gradeNum.toString(),
        phone: cleanedPhone,
      },
    });

    return NextResponse.json(
      { success: true, id: lead.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const leads = await db.lead.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return NextResponse.json({ leads });
  } catch (error) {
    console.error("Leads fetch error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}