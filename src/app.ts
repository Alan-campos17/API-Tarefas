import express, { type ErrorRequestHandler } from "express";
import { z } from "zod";
import { createSchema, idSchema, listSchema, updateSchema, type TaskRepository } from "./task";

export function createApp(repo: TaskRepository) {
  const app = express();
  app.use(express.json());
  const notFound = { error: "Tarefa não encontrada" };

  app.get("/tasks", async (req, res) => {
    res.json(await repo.list(listSchema.parse(req.query).status));
  });
  app.get("/tasks/:id", async (req, res) => {
    const task = await repo.find(idSchema.parse(req.params.id));
    if (!task) return void res.status(404).json(notFound);
    res.json(task);
  });
  app.post("/tasks", async (req, res) => {
    res.status(201).json(await repo.create(createSchema.parse(req.body)));
  });
  app.patch("/tasks/:id", async (req, res) => {
    const task = await repo.update(idSchema.parse(req.params.id), updateSchema.parse(req.body));
    if (!task) return void res.status(404).json(notFound);
    res.json(task);
  });
  app.delete("/tasks/:id", async (req, res) => {
    const removed = await repo.remove(idSchema.parse(req.params.id));
    if (!removed) return void res.status(404).json(notFound);
    res.status(204).end();
  });

  const onError: ErrorRequestHandler = (err, _req, res, _next) => {
    if (err instanceof z.ZodError) return void res.status(400).json({ error: "Dados inválidos", details: err.issues });
    if (err.type === "entity.parse.failed") return void res.status(400).json({ error: "JSON inválido" });
    console.error(err);
    res.status(500).json({ error: "Erro interno" });
  };
  app.use(onError);
  return app;
}
