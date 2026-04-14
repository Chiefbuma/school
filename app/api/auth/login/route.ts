import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createApiResponse, createApiError } from "@/utils/helpers";
import { generateAccessToken, comparePassword } from "@/lib/auth";
import type { LoginRequest, User, UserRole } from "@/types/auth.types";


export async function POST(request: NextRequest) {
  const connection = await db.getConnection();
  try {
    const body: LoginRequest = await request.json();

    if (!body.email || !body.password) {
      return NextResponse.json(
        createApiError("Email and password are required"),
        { status: 400 }
      );
    }

    // Query database for user
    const [users] = await connection.execute(
      "SELECT id, email, password_hash, first_name, last_name, phone, role, status FROM users WHERE email = ? LIMIT 1",
      [body.email]
    );

    if (!users || users.length === 0) {
      return NextResponse.json(createApiError("Invalid credentials"), {
        status: 401,
      });
    }

    const user = users[0] as any;

    // Verify password
    const isValidPassword = await comparePassword(body.password, user.password_hash);
    if (!isValidPassword) {
      return NextResponse.json(createApiError("Invalid credentials"), {
        status: 401,
      });
    }

    // Update last login timestamp
    await connection.execute(
      "UPDATE users SET last_login_at = NOW() WHERE id = ?",
      [user.id]
    );

    const userData: User = {
      id: String(user.id),
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      phone: user.phone,
      role: user.role as UserRole,
      isActive: user.status === "active",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const accessToken = generateAccessToken(userData);

    return NextResponse.json(
      createApiResponse(
        {
          user: userData,
          accessToken,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        },
        "Login successful"
      ),
      { status: 200 }
    );
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      createApiError("Internal server error"),
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}
