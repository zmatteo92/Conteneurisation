const http = require("http");
const { createClient } = require("redis");

// config (vient du docker-compose / .env)
const PORT = process.env.BACKEND_PORT || 3001;
const REDIS_HOST = process.env.REDIS_HOST || "cache";
const REDIS_PORT = process.env.REDIS_PORT || 6379;

// connexion a redis
const client = createClient({ url: `redis://${REDIS_HOST}:${REDIS_PORT}` });
client.on("error", (err) => console.error("erreur redis :", err.message));

// recupere toutes les taches (stockees dans un hash redis "tasks")
async function getTaches() {
  const all = await client.hGetAll("tasks");
  return Object.values(all).map((t) => JSON.parse(t)).sort((a, b) => a.id - b.id);
}

const server = http.createServer(async (req, res) => {
  // headers cors pour que le frontend puisse appeler l'api
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Content-Type", "application/json");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  const path = req.url;

  try {
    // healthcheck
    if (req.method === "GET" && path === "/health") {
      res.writeHead(200);
      res.end(JSON.stringify({ status: "ok" }));
      return;
    }

    // liste des taches
    if (req.method === "GET" && path === "/tasks") {
      const taches = await getTaches();
      res.writeHead(200);
      res.end(JSON.stringify(taches));
      return;
    }

    // ajouter une tache
    if (req.method === "POST" && path === "/tasks") {
      let body = "";
      req.on("data", (c) => (body += c));
      req.on("end", async () => {
        const { titre } = JSON.parse(body || "{}");
        if (!titre || !titre.trim()) {
          res.writeHead(400);
          res.end(JSON.stringify({ error: "titre vide" }));
          return;
        }
        const id = await client.incr("task_id");
        const tache = { id, titre: titre.trim(), fait: false, created_at: new Date().toISOString() };
        await client.hSet("tasks", String(id), JSON.stringify(tache));
        res.writeHead(201);
        res.end(JSON.stringify(tache));
      });
      return;
    }

    // cocher / decocher une tache (ex : PATCH /tasks/2)
    if (req.method === "PATCH" && path.startsWith("/tasks/")) {
      const id = path.split("/")[2];
      const raw = await client.hGet("tasks", id);
      if (!raw) {
        res.writeHead(404);
        res.end(JSON.stringify({ error: "tache introuvable" }));
        return;
      }
      const tache = JSON.parse(raw);
      tache.fait = !tache.fait;
      await client.hSet("tasks", id, JSON.stringify(tache));
      res.writeHead(200);
      res.end(JSON.stringify(tache));
      return;
    }

    // supprimer une tache
    if (req.method === "DELETE" && path.startsWith("/tasks/")) {
      const id = path.split("/")[2];
      const ok = await client.hDel("tasks", id);
      if (!ok) {
        res.writeHead(404);
        res.end(JSON.stringify({ error: "tache introuvable" }));
        return;
      }
      res.writeHead(200);
      res.end(JSON.stringify({ supprime: Number(id) }));
      return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({ error: "route introuvable" }));
  } catch (err) {
    res.writeHead(500);
    res.end(JSON.stringify({ error: err.message }));
  }
});

// on demarre seulement une fois connecte a redis
async function start() {
  await client.connect();
  console.log("connecte a redis");
  server.listen(PORT, () => console.log("backend demarre sur le port " + PORT));
}
start();
