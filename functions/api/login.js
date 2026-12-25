// POST /api/login   body: { "id": "3571" }
// This file runs on Cloudflare, so the ID list is never sent to the browser.

const USERS = {
  "0": "REPLACEMENT",
  "3571": "GULYAS_LEVES357",
  "1428": "NORIANDRIS",
};

export async function onRequestPost({ request }) {
  let id;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // hasOwn stops inputs like "toString" from matching
  if (typeof id !== "string" || !Object.hasOwn(USERS, id)) {
    return Response.json({ ok: false }, { status: 401 });
  }

  return Response.json({ ok: true, name: USERS[id] });
}í