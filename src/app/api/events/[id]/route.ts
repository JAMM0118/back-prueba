import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const result = await pool.query("SELECT * FROM events WHERE id = $1", [params.id]);
  if (result.rows.length === 0) {
    return NextResponse.json({ error: "Evento no encontrado" }, { status: 404 });
  }
  return NextResponse.json(result.rows[0]);
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { name, description, startDate, endDate } = await req.json();
  const result = await pool.query(
    "UPDATE events SET name=$1, descripcion=$2, fecha_inicio=$3, fecha_fin=$4 WHERE id=$5 RETURNING *",
    [name, description, startDate, endDate, params.id]
  );
  return NextResponse.json(result.rows[0]);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  await pool.query("DELETE FROM events WHERE id=$1", [params.id]);
  return NextResponse.json({ message: "Evento eliminado" });
}
