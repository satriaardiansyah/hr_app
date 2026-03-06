import { NextResponse } from "next/server";
import pool from "@/lib/db";

type Context = {
  params: Promise<{ id: string }>;
};

export async function GET(request: Request, context: Context) {
  try {
    const { id } = await context.params;
    const employeeId = Number(id);

    const result = await pool.query("SELECT * FROM employees WHERE id=$1", [
      employeeId,
    ]);

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: "Employee not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error("GET EMPLOYEE ERROR:", error);

    return NextResponse.json(
      { error: "Failed to fetch employee" },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request, context: Context) {
  try {
    const { id } = await context.params;
    const employeeId = Number(id);

    const body = await request.json();
    const { name, email, position, salary } = body;

    const result = await pool.query(
      `UPDATE employees
       SET name=$1, email=$2, position=$3, salary=$4
       WHERE id=$5
       RETURNING *`,
      [name, email, position, Number(salary), employeeId],
    );

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error("UPDATE ERROR:", error);

    return NextResponse.json(
      { error: "Failed to update employee" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request, context: Context) {
  try {
    const { id } = await context.params;
    const employeeId = Number(id);

    const result = await pool.query(
      "DELETE FROM employees WHERE id=$1 RETURNING *",
      [employeeId],
    );

    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error("DELETE ERROR:", error);

    return NextResponse.json(
      { error: "Failed to delete employee" },
      { status: 500 },
    );
  }
}
