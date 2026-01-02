import { NextResponse } from "next/server";

export async function GET() {
    console.log('PING API HIT');
    return NextResponse.json({ pong: true });
}