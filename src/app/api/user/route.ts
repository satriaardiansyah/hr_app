import { NextResponse } from "next/server";
import { verify } from "jsonwebtoken";
import { cookies } from "next/headers";
import pool from "@/lib/db";

export async function GET() {
  try {
    // cookies() mengembalikan Promise, jadi harus di-await
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Tidak terautentikasi" },
        { status: 401 },
      );
    }

    // Verifikasi token
    const decoded = verify(token, process.env.JWT_SECRET!) as {
      userId: number;
    };

    // Ambil data user dari database
    const result = await pool.query(
      "SELECT id, name, email FROM users WHERE id = $1",
      [decoded.userId],
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: "User tidak ditemukan" },
        { status: 404 },
      );
    }

    return NextResponse.json({ user: result.rows[0] });
  } catch (error) {
    console.error("Error verifikasi token:", error);
    return NextResponse.json({ error: "Token tidak valid" }, { status: 401 });
  }
}
