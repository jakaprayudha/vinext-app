import db from "../../../lib/db";

export async function GET() {
  const products = db.prepare("SELECT * FROM products").all();

  return Response.json(products);
}

export async function POST(request) {
  const body = await request.json();

  db.prepare("INSERT INTO products (name, price) VALUES (?, ?)").run(
    body.name,
    body.price,
  );

  return Response.json({ success: true });
}
