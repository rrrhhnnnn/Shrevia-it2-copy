import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    console.log("🚀 API Hit: Request received");

    // 1. Check Body
    const body = await request.json(); 
    console.log("📦 Body Data:", body);
    
    const { Name, Email, Number, Message } = body;

    // 2. Check Env Variable
    const APP_SCRIPT_URL = process.env.APP_SCRIPT_URL;
    console.log("🔑 API Key Status:", APP_SCRIPT_URL ? "Loaded ✅" : "Missing ❌");

    if (!APP_SCRIPT_URL) {
      console.error("❌ Error: API Key missing in .env.local");
      return NextResponse.json({ error: 'Server Config Error: API Key Missing' }, { status: 500 });
    }

    // 3. Sending to Google
    console.log("📡 Sending to Google Script...");
    const upstream = await fetch(APP_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ Name, Email, Number, Message }).toString()
    });

    console.log("🔙 Google Response Status:", upstream.status);

    // Note: Google Script often returns 302 Redirect, which fetch follows automatically.
    // Sometimes text response causes JSON parse error, so we check 'ok' status.
    if (!upstream.ok) {
        const text = await upstream.text();
        console.error("❌ Google Error Response:", text);
        return NextResponse.json({ error: 'Google Script Error' }, { status: 502 });
    }

    console.log("✅ Success!");
    return NextResponse.json({ ok: true, message: 'Message sent successfully' });

  } catch (e) {
    console.error("🔥 CRITICAL SERVER ERROR:", e);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}