import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET() {
  try {
    const result = await pool.query("SELECT * FROM employees ORDER BY id DESC");

    return NextResponse.json(result.rows);
  } catch (error) {
    console.error("GET EMPLOYEES ERROR:", error);

    return NextResponse.json(
      { error: "Failed to fetch employees" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, position, salary } = body;

    if (!name || !email || !position || !salary) {
      return NextResponse.json(
        { error: "All fields required" },
        { status: 400 },
      );
    }

    const result = await pool.query(
      `INSERT INTO employees (name,email,position,salary)
       VALUES ($1,$2,$3,$4)
       RETURNING *`,
      [name, email, position, Number(salary)],
    );

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error("CREATE EMPLOYEE ERROR:", error);

    return NextResponse.json(
      { error: "Failed to create employee" },
      { status: 500 },
    );
  }
}
