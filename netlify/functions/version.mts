const headers = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
  "Content-Type": "application/json; charset=utf-8",
};

// Netlify mints a fresh DEPLOY_ID for every publish, so it changes exactly once
// per release. That makes it the signal the app uses to decide its cached copy
// is stale -- no manual version bump to remember before shipping.
function resolveVersion(): string {
  const deployId = Netlify.env.get("DEPLOY_ID");
  if (deployId && deployId !== "0") return deployId;
  const commit = Netlify.env.get("COMMIT_REF");
  if (commit) return commit.slice(0, 12);
  return "dev";
}

export default async function handler(req: Request) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return Response.json({ error: "Method not allowed." }, { status: 405, headers });
  }
  return Response.json(
    {
      version: resolveVersion(),
      context: Netlify.env.get("CONTEXT") ?? "dev",
    },
    { headers },
  );
}

export const config = { path: "/api/version" };
