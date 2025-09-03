import { NextResponse } from "next/server";
import pool from "@/lib/db";


export async function GET() {
  const result = await pool.query("SELECT * FROM events ORDER BY id ASC");
  return NextResponse.json(result.rows);
}

export async function POST(req: Request) {
  const { name, description, startDate,endDate } = await req.json();
  const result = await pool.query(
    "INSERT INTO events (name, descripcion,fecha_inicio,fecha_fin) VALUES ($1, $2, $3, $4)",
    [name, description, startDate, endDate]
  );
  return NextResponse.json({message: "Evento creado con exito", status: 201 });
}
