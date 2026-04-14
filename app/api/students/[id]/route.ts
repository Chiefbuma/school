import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createApiResponse, createApiError } from "@/utils/helpers";

/**
 * Example endpoint for getting student details by ID
 * GET /api/students/[id]
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const connection = await db.getConnection();
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        createApiError("Student ID is required"),
        { status: 400 }
      );
    }

    // Query database for student
    const [students] = await connection.execute(
      "SELECT id, student_no, first_name, last_name, email, phone, gender, date_of_birth, status, admission_date FROM students WHERE id = ? LIMIT 1",
      [id]
    );

    if (!students || students.length === 0) {
      return NextResponse.json(
        createApiError("Student not found"),
        { status: 404 }
      );
    }

    const student = students[0];

    return NextResponse.json(createApiResponse(student), { status: 200 });
  } catch (error) {
    console.error("Error fetching student:", error);
    return NextResponse.json(
      createApiError("Internal server error"),
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}

/**
 * Example endpoint for updating student
 * PUT /api/students/[id]
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const connection = await db.getConnection();
  try {
    const { id } = params;
    const body = await request.json();

    if (!id) {
      return NextResponse.json(
        createApiError("Student ID is required"),
        { status: 400 }
      );
    }

    // Verify student exists
    const [existing] = await connection.execute(
      "SELECT id FROM students WHERE id = ?",
      [id]
    );

    if (!existing || existing.length === 0) {
      return NextResponse.json(
        createApiError("Student not found"),
        { status: 404 }
      );
    }

    // Build dynamic UPDATE query
    const allowedFields = ['first_name', 'last_name', 'email', 'phone', 'gender', 'status'];
    const updates: string[] = [];
    const values: any[] = [];

    Object.entries(body).forEach(([key, value]) => {
      if (allowedFields.includes(key)) {
        updates.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (updates.length === 0) {
      return NextResponse.json(
        createApiError("No valid fields to update"),
        { status: 400 }
      );
    }

    values.push(id);
    await connection.execute(
      `UPDATE students SET ${updates.join(', ')}, updated_at = NOW() WHERE id = ?`,
      values
    );

    return NextResponse.json(
      createApiResponse(
        { id, ...body },
        "Student updated successfully"
      ),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating student:", error);
    return NextResponse.json(
      createApiError("Internal server error"),
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}

/**
 * Example endpoint for deleting student
 * DELETE /api/students/[id]
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const connection = await db.getConnection();
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        createApiError("Student ID is required"),
        { status: 400 }
      );
    }

    // Verify student exists
    const [existing] = await connection.execute(
      "SELECT id FROM students WHERE id = ?",
      [id]
    );

    if (!existing || existing.length === 0) {
      return NextResponse.json(
        createApiError("Student not found"),
        { status: 404 }
      );
    }

    // Soft delete - mark as deleted
    await connection.execute(
      "UPDATE students SET status = 'deleted', updated_at = NOW() WHERE id = ?",
      [id]
    );

    return NextResponse.json(
      createApiResponse({ id }, "Student deleted successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting student:", error);
    return NextResponse.json(
      createApiError("Internal server error"),
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}
  } catch (error) {
    console.error("Error deleting student:", error);
    return NextResponse.json(
      createApiError("Internal server error"),
      { status: 500 }
    );
  }
}
