import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET() {
  const result = await pool.query("SELECT * FROM employees ORDER BY id DESC");
  return NextResponse.json(result.rows);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, position, salary } = body;

  const result = await pool.query(
    "INSERT INTO employees (name, email, position, salary) VALUES ($1,$2,$3,$4) RETURNING *",
    [name, email, position, salary]
  );

  return NextResponse.json(result.rows[0]);
}