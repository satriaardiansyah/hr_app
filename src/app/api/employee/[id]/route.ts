import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const result = await pool.query(
    "SELECT * FROM employees WHERE id=$1",
    [params.id]
  );

  return NextResponse.json(result.rows[0]);
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  const { name, email, position, salary } = body;

  const result = await pool.query(
    "UPDATE employees SET name=$1, email=$2, position=$3, salary=$4 WHERE id=$5 RETURNING *",
    [name, email, position, salary, params.id]
  );

  return NextResponse.json(result.rows[0]);
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  await pool.query("DELETE FROM employees WHERE id=$1", [params.id]);
  return NextResponse.json({ message: "Deleted successfully" });
}