// GET /api/trips - list trips
export async function onRequestGet({ env }) {
  const { results } = await env.DB.prepare(
    `SELECT trips.id, trips.route, trips.departure, trips.status,
            users.name AS driver, vehicles.plate AS vehicle
     FROM trips
     LEFT JOIN users ON users.id = trips.driver_id
     LEFT JOIN vehicles ON vehicles.id = trips.vehicle_id
     ORDER BY trips.departure`
  ).all();
  return Response.json(results);
}

// POST /api/trips - add a trip
export async function onRequestPost({ request, env }) {
  const body = await request.json().catch(() => null);
  if (!body?.route || !body?.departure) {
    return Response.json({ error: "route and departure are required" }, { status: 400 });
  }

  const trip = await env.DB.prepare(
    "INSERT INTO trips (route, departure, driver_id, vehicle_id) VALUES (?, ?, ?, ?) RETURNING id"
  )
    .bind(body.route, body.departure, body.driver_id ?? null, body.vehicle_id ?? null)
    .first();

  return Response.json(trip, { status: 201 });
}
