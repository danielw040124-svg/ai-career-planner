import worker from "../dist/server/index.js";

// Vercel serverless entry: adapts the existing Worker website without any API key.
export default async function handler(request, response) {
  const page = await worker.fetch();
  response.setHeader("Content-Type", page.headers.get("content-type") || "text/html; charset=UTF-8");
  response.status(200).send(await page.text());
}
