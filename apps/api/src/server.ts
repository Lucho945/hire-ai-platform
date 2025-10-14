import "dotenv/config";
import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, ts: new Date().toISOString() });
});

// Semilla rápida si no hay datos
async function ensureSeed() {
  const count = await prisma.job.count();
  if (count === 0) {
    await prisma.job.createMany({
      data: [
        { title: "Reach Truck Operator", location: "Miami, FL",  shift: "Noche", salary: 22 },
        { title: "Forklift Operator",    location: "Orlando, FL", shift: "Día",   salary: 20 },
        { title: "Warehouse Associate",  location: "Tampa, FL",   shift: "Día",   salary: 18 }
      ]
    });
  }
}

// Jobs API
app.get("/api/jobs", async (_req, res) => {
  const jobs = await prisma.job.findMany({ orderBy: { id: "asc" } });
  res.json(jobs);
});

const port = Number(process.env.PORT || 4000);

app.listen(port, async () => {
  await ensureSeed();
  console.log(`API on http://localhost:${port}`);
});
