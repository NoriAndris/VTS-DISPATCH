// POST /api/login   body: { "id": "3571" }
export async function onRequestPost({ request, env }) {
  let id;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (typeof id !== "string") {
    return Response.json({ ok: false }, { status: 401 });
  }

  const user = await env.DB.prepare("SELECT name FROM users WHERE id = ?")
    .bind(id)
    .first();

  if (!user) return Response.json({ ok: false }, { status: 401 });
  return Response.json({ ok: true, name: user.name });
}
