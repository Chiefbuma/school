import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createApiResponse, createApiError } from "@/utils/helpers";
import type { Student } from "@/types/student.types";

export async function GET(request: NextRequest) {
  const connection = await db.getConnection();
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const offset = (page - 1) * limit;

    // Get total count
    const [countResult] = await connection.execute(
      "SELECT COUNT(*) as total FROM students"
    );
    const total = (countResult as any)[0].total;

    // Get paginated students
    const [students] = await connection.execute(
      "SELECT id, student_no, first_name, last_name, email, phone, gender, status, admission_date FROM students LIMIT ? OFFSET ?",
      [limit, offset]
    );

    return NextResponse.json(
      createApiResponse({
        data: students,
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit),
        },
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching students:", error);
    return NextResponse.json(
      createApiError("Internal server error"),
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}

export async function POST(request: NextRequest) {
  const connection = await db.getConnection();
  try {
    const body = await request.json();

    if (!body.firstName || !body.lastName || !body.email) {
      return NextResponse.json(
        createApiError("Missing required fields (firstName, lastName, email)"),
        { status: 400 }
      );
    }

    // Insert new student into database
    const [result] = await connection.execute(
      `INSERT INTO students (student_no, first_name, last_name, email, phone, gender, status, admission_date, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW(), NOW())`,
      [
        `STU-${Date.now()}`,
        body.firstName,
        body.lastName,
        body.email,
        body.phone || null,
        body.gender || "m",
        "applicant"
      ]
    );

    const insertResult = result as any;
    
    return NextResponse.json(
      createApiResponse(
        {
          id: insertResult.insertId,
          firstName: body.firstName,
          lastName: body.lastName,
          email: body.email,
          status: "applicant",
          createdAt: new Date(),
        },
        "Student created successfully"
      ),
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating student:", error);
    return NextResponse.json(
      createApiError("Internal server error"),
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}
      createApiResponse(newStudent, "Student created successfully"),
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating student:", error);
    return NextResponse.json(
      createApiError("Internal server error"),
      { status: 500 }
    );
  }
}
