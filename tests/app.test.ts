import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app";
import type { Task, TaskRepository } from "../src/task";

// Repositório em memória: testa as rotas sem precisar do MySQL.
function memoryRepository(): TaskRepository {
  const tasks: Task[] = [];
  const find = async (id: number) => tasks.find((t) => t.id === id);
  return {
    find,
    list: async (status) => tasks.filter((t) => !status || t.status === status),
    create: async (data) => {
      const task = { ...data, id: tasks.length + 1, created_at: new Date() };
      tasks.push(task);
      return task;
    },
    update: async (id, data) => {
      const task = await find(id);
      return task && Object.assign(task, data);
    },
    remove: async (id) => {
      const i = tasks.findIndex((t) => t.id === id);
      if (i >= 0) tasks.splice(i, 1);
      return i >= 0;
    },
  };
}

describe("API de tarefas", () => {
  it("cria, atualiza e remove", async () => {
    const app = createApp(memoryRepository());
    const created = await request(app).post("/tasks").send({ title: "Estudar" }).expect(201);
    expect(created.body.status).toBe("pending");
    const updated = await request(app).patch("/tasks/1").send({ status: "done" }).expect(200);
    expect(updated.body.status).toBe("done");
    await request(app).delete("/tasks/1").expect(204);
    await request(app).get("/tasks/1").expect(404);
  });

  it("rejeita dados inválidos", async () => {
    const app = createApp(memoryRepository());
    await request(app).post("/tasks").send({ title: "  " }).expect(400);
    await request(app).patch("/tasks/1").send({}).expect(400);
    await request(app).get("/tasks/abc").expect(400);
  });
});
