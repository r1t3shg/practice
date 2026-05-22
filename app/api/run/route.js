// Server route that proxies code to JetBrains' Kotlin Playground compiler API.
// Doing this server-side avoids any CORS issues and keeps the client simple.
//
// Upstream API (used by play.kotlinlang.org): https://api.kotlinlang.org
// Request:  POST /api/<kotlin_version>/compiler/run?filename=File.kt
//           { files: [{ name: "File.kt", text: "<code>", publicId: "" }], confType: "java" }
// Response: { text: "<outStream>...</outStream><errStream>...</errStream>",
//             errors: { "File.kt": [...] }, exception: null | { ... } }

const KOTLIN_VERSION = "1.9.0";
const ENDPOINT = `https://api.kotlinlang.org/api/${KOTLIN_VERSION}/compiler/run?filename=File.kt`;

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const code = typeof body?.code === "string" ? body.code : "";
  if (!code.trim()) {
    return Response.json({ error: "Empty code" }, { status: 400 });
  }

  try {
    const upstream = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        files: [{ name: "File.kt", text: code, publicId: "" }],
        confType: "java",
      }),
    });

    if (!upstream.ok) {
      const text = await upstream.text().catch(() => "");
      return Response.json(
        { error: `Compiler service returned ${upstream.status}`, detail: text.slice(0, 500) },
        { status: 502 }
      );
    }

    const data = await upstream.json();
    return Response.json(data);
  } catch (e) {
    return Response.json(
      { error: "Failed to reach compiler service", detail: String(e?.message ?? e) },
      { status: 502 }
    );
  }
}
